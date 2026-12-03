import { createServer } from 'node:http'

import { WebSocketServer } from 'ws'

import { addClient, removeClient, broadcast } from './clients.ts'
import { handleEventHttp } from './http-event.ts'
import { handleLayoutHttp } from './http-layout.ts'
import { handleIncomingMessage } from './message-handler.ts'

const HOST = '127.0.0.1'
const PORT = 8765

const sendJson = (socket: { readyState: number, OPEN: number, send: (data: string) => void }, payload: Record<string, unknown>) => {
  if (socket.readyState !== socket.OPEN) return
  socket.send(JSON.stringify(payload))
}

const server = createServer(async (req, res) => {
  if (await handleLayoutHttp(req, res)) return
  if (await handleEventHttp(req, res)) return

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
  res.end('mock-controller: WebSocket, GET/PUT /layout, POST /event')
})

const wss = new WebSocketServer({ server })

server.listen(PORT, HOST, () => {
  console.info(`[mock-controller] HTTP+WS listening on http://${HOST}:${PORT}`)
  console.info(`[mock-controller] WebSocket: ws://${HOST}:${PORT}`)
  console.info('[mock-controller] Stop any ssh -L 8765:... forward before using this mock.')
})

wss.on('connection', (socket, request) => {
  const remote = request.socket.remoteAddress ?? 'unknown'
  const total = addClient(socket)
  console.info(`[mock-controller] client connected (${remote}), total=${total}`)

  socket.on('message', (data) => {
    const raw = typeof data === 'string' ? data : data.toString('utf8')
    const replies = handleIncomingMessage(raw)
    for (const reply of replies) sendJson(socket, reply)
  })

  socket.on('close', () => {
    const remaining = removeClient(socket)
    console.info(`[mock-controller] client disconnected, total=${remaining}`)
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
  wss.close()
  server.close(() => process.exit(0))
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)

export { broadcast }
