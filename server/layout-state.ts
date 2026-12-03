import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import {
  createDefaultLayout,
  layoutToModulesinfo,
  resizeLayout,
  type LayoutSnapshot,
} from '../src/shared/layout-contract/index.ts'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.resolve(__dirname, '../data')
const LAYOUT_FILE = path.join(DATA_DIR, 'layout.json')

const isLayoutSnapshot = (value: unknown): value is LayoutSnapshot => {
  if (!value || typeof value !== 'object') return false
  const candidate = value as LayoutSnapshot
  return typeof candidate.columnCount === 'number' && Array.isArray(candidate.slots)
}

const readLayoutFromDisk = (): LayoutSnapshot | null => {
  try {
    const raw = readFileSync(LAYOUT_FILE, 'utf8')
    const parsed = JSON.parse(raw) as unknown
    if (!isLayoutSnapshot(parsed)) return null
    return resizeLayout(parsed, parsed.columnCount)
  } catch {
    return null
  }
}

let currentLayout: LayoutSnapshot = readLayoutFromDisk() ?? createDefaultLayout()

export const getLayoutSnapshot = (): LayoutSnapshot => currentLayout

export const getModulesinfoFromLayout = () => layoutToModulesinfo(currentLayout)

export const setLayoutSnapshot = (snapshot: LayoutSnapshot): LayoutSnapshot => {
  currentLayout = resizeLayout(snapshot, snapshot.columnCount)

  try {
    mkdirSync(DATA_DIR, { recursive: true })
    writeFileSync(LAYOUT_FILE, `${JSON.stringify(currentLayout, null, 2)}\n`, 'utf8')
  } catch (error) {
    console.warn('[mock-controller] failed to persist layout.json', error)
  }

  console.info(
    `[mock-controller] layout updated: columns=${currentLayout.columnCount}, slots=${currentLayout.slots.length}`,
  )

  return currentLayout
}
