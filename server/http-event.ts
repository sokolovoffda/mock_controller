import type { IncomingMessage, ServerResponse } from 'node:http'

import {
  buildClickEvents,
  buildControllerEvent,
  type ControllerEventName,
} from '../src/shared/controller-events/index.ts'

import { broadcast, getClientCount } from './clients.ts'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

const sendJson = (res: ServerResponse, status: number, body: unknown) => {
  const payload = JSON.stringify(body)
  res.writeHead(status, {
    ...CORS_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
  })
  res.end(payload)
}

const readBody = async (req: IncomingMessage): Promise<string> => {
  const chunks: Buffer[] = []
  for await (const chunk of req)
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk)

  return Buffer.concat(chunks).toString('utf8')
}

type EventBody =
  | { kind: 'click', sender: string, target: string }
  | { kind: 'named', name: Extract<ControllerEventName, 'pickup' | 'hangup'>, sender: string, target: string }

const isEventBody = (value: unknown): value is EventBody => {
  if (!value || typeof value !== 'object') return false
  const body = value as Record<string, unknown>
  if (typeof body.sender !== 'string' || typeof body.target !== 'string') return false
  if (body.kind === 'click') return true
  if (body.kind === 'named' && (body.name === 'pickup' || body.name === 'hangup')) return true
  return false
}

export const handleEventHttp = async (
  req: IncomingMessage,
  res: ServerResponse,
): Promise<boolean> => {
  const url = req.url?.split('?')[0] ?? ''
  if (url !== '/event') return false

  if (req.method === 'OPTIONS') {
    res.writeHead(204, CORS_HEADERS)
    res.end()
    return true
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'method not allowed' })
    return true
  }

  try {
    const parsed = JSON.parse(await readBody(req)) as unknown
    if (!isEventBody(parsed)) {
      sendJson(res, 400, { error: 'invalid event payload' })
      return true
    }

    const events = parsed.kind === 'click'
      ? buildClickEvents(parsed.sender, parsed.target)
      : [buildControllerEvent(parsed.name, parsed.sender, parsed.target)]

    for (const event of events) {
      broadcast(event)
      console.info(
        `[mock-controller] event ${event.name} ${event.sender} → ${event.target} (clients=${getClientCount()})`,
      )
    }

    sendJson(res, 200, events)
  } catch {
    sendJson(res, 400, { error: 'invalid JSON body' })
  }

  return true
}
