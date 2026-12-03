import type { IncomingMessage, ServerResponse } from 'node:http'

import { getLayoutSnapshot, setLayoutSnapshot } from './layout-state.ts'
import type { LayoutSnapshot } from '../src/shared/layout-contract/types.ts'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,PUT,OPTIONS',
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

const isLayoutSnapshot = (value: unknown): value is LayoutSnapshot => {
  if (!value || typeof value !== 'object') return false
  const candidate = value as LayoutSnapshot
  return typeof candidate.columnCount === 'number' && Array.isArray(candidate.slots)
}

export const handleLayoutHttp = async (
  req: IncomingMessage,
  res: ServerResponse,
): Promise<boolean> => {
  const url = req.url?.split('?')[0] ?? ''
  if (url !== '/layout') return false

  if (req.method === 'OPTIONS') {
    res.writeHead(204, CORS_HEADERS)
    res.end()
    return true
  }

  if (req.method === 'GET') {
    sendJson(res, 200, getLayoutSnapshot())
    return true
  }

  if (req.method === 'PUT') {
    try {
      const raw = await readBody(req)
      const parsed = JSON.parse(raw) as unknown
      if (!isLayoutSnapshot(parsed)) {
        sendJson(res, 400, { error: 'invalid layout snapshot' })
        return true
      }
      sendJson(res, 200, setLayoutSnapshot(parsed))
    } catch {
      sendJson(res, 400, { error: 'invalid JSON body' })
    }
    return true
  }

  sendJson(res, 405, { error: 'method not allowed' })
  return true
}
