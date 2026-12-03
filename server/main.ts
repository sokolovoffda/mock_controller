import { createServer } from 'node:http'

import { WebSocketServer, type WebSocket } from 'ws'

import { handleLayoutHttp } from './http-layout.ts'
import { handleIncomingMessage } from './message-handler.ts'

const HOST = '127.0.0.1'
const PORT = 8765

const clients = new Set<WebSocket>()

const sendJson = (socket: WebSocket, payload: Record<string, unknown>) => {
  if (socket.readyState !== socket.OPEN) return
  socket.send(JSON.stringify(payload))
}

const server = createServer(async (req, res) => {
  const handled = await handleLayoutHttp(req, res)
  if (handled) return

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
  res.end('mock-controller: use WebSocket on this port or GET/PUT /layout')
})

const wss = new WebSocketServer({ server })

server.listen(PORT, HOST, () => {
  console.info(`[mock-controller] HTTP+WS listening on http://${HOST}:${PORT}`)
  console.info(`[mock-controller] WebSocket: ws://${HOST}:${PORT}`)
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

server.on('error', (error) => {
  console.error('[mock-controller] server error', error)
  process.exitCode = 1
})

const shutdown = () => {
  console.info('[mock-controller] shutting down')
  for (const client of clients) client.close()
  wss.close()
  server.close(() => process.exit(0))
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)

/** Broadcast helper for later button events (step 4). */
export const broadcast = (payload: Record<string, unknown>) => {
  for (const client of clients) sendJson(client, payload)
}
