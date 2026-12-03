export const MODULE_TYPES = {
  goose: 'goose',
  handset: 'handset',
} as const

export type ModuleType = (typeof MODULE_TYPES)[keyof typeof MODULE_TYPES]

export type LayoutSlot = {
  id: string
  type: ModuleType
  positionLabel: string
}

export type LayoutSnapshot = {
  columnCount: number
  slots: LayoutSlot[]
}

export const MIN_COLUMN_COUNT = 1
export const MAX_COLUMN_COUNT = 6
export const DEFAULT_COLUMN_COUNT = 2
