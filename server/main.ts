import { WebSocketServer, type WebSocket } from 'ws'

import { handleIncomingMessage } from './message-handler.ts'

const HOST = '127.0.0.1'
const PORT = 8765

const clients = new Set<WebSocket>()

const sendJson = (socket: WebSocket, payload: Record<string, unknown>) => {
  if (socket.readyState !== socket.OPEN) return
  socket.send(JSON.stringify(payload))
}

const wss = new WebSocketServer({ host: HOST, port: PORT })

wss.on('listening', () => {
  console.info(`[mock-controller] WS server listening on ws://${HOST}:${PORT}`)
  console.info('[mock-controller] Stop any ssh -L 8765:... forward before using this mock.')
})

wss.on('connection', (socket, request) => {
  const remote = request.socket.remoteAddress ?? 'unknown'
  clients.add(socket)
  console.info(`[mock-controller] client connected (${remote}), total=${clients.size}`)

  socket.on('message', (data) => {
    const raw = typeof data === 'string' ? data : data.toString('utf8')
    const replies = handleIncomingMessage(raw)
    for (const reply of replies) sendJson(socket, reply)
  })

  socket.on('close', () => {
    clients.delete(socket)
    console.info(`[mock-controller] client disconnected, total=${clients.size}`)
  })

  socket.on('error', (error) => {
    console.warn('[mock-controller] client socket error', error.message)
  })
})

wss.on('error', (error) => {
  console.error('[mock-controller] server error', error)
  process.exitCode = 1
})

const shutdown = () => {
  console.info('[mock-controller] shutting down')
  for (const client of clients) client.close()
  wss.close(() => process.exit(0))
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)

/** Broadcast helper for later button events (step 4). */
export const broadcast = (payload: Record<string, unknown>) => {
  for (const client of clients) sendJson(client, payload)
}
