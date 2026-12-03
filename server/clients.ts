import type { WebSocket } from 'ws'

const clients = new Set<WebSocket>()

export const addClient = (socket: WebSocket) => {
  clients.add(socket)
  return clients.size
}

export const removeClient = (socket: WebSocket) => {
  clients.delete(socket)
  return clients.size
}

export const broadcast = (payload: Record<string, unknown>) => {
  const data = JSON.stringify(payload)
  for (const socket of clients) {
    if (socket.readyState === socket.OPEN)
      socket.send(data)
  }
}

export const getClientCount = () => clients.size
