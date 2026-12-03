import {
  DEFAULT_COLUMN_COUNT,
  MAX_COLUMN_COUNT,
  MIN_COLUMN_COUNT,
  MODULE_TYPES,
  type LayoutSlot,
  type LayoutSnapshot,
  type ModuleType,
} from './types.ts'

/** L/R labels for equal 1…6 columns (left-heavy then right). */
const POSITION_LABELS_BY_COUNT: Record<number, string[]> = {
  1: ['L1'],
  2: ['L1', 'R1'],
  3: ['L1', 'L2', 'R1'],
  4: ['L1', 'L2', 'R1', 'R2'],
  5: ['L1', 'L2', 'L3', 'R1', 'R2'],
  6: ['L1', 'L2', 'L3', 'R1', 'R2', 'R3'],
}

export const clampColumnCount = (value: number): number =>
  Math.min(MAX_COLUMN_COUNT, Math.max(MIN_COLUMN_COUNT, Math.round(value)))

export const getPositionLabels = (columnCount: number): string[] =>
  POSITION_LABELS_BY_COUNT[clampColumnCount(columnCount)] ?? POSITION_LABELS_BY_COUNT[DEFAULT_COLUMN_COUNT]

const defaultTypeForPosition = (positionLabel: string): ModuleType =>
  positionLabel.startsWith('R') ? MODULE_TYPES.handset : MODULE_TYPES.goose

const createSlot = (positionLabel: string, type?: ModuleType): LayoutSlot => ({
  id: crypto.randomUUID(),
  type: type ?? defaultTypeForPosition(positionLabel),
  positionLabel,
})

export const buildSlotsForColumnCount = (
  columnCount: number,
  previousSlots: LayoutSlot[] = [],
): LayoutSlot[] => {
  const labels = getPositionLabels(columnCount)

  return labels.map((positionLabel, index) => {
    const previous = previousSlots[index]
    if (previous)
      return { ...previous, positionLabel }

    return createSlot(positionLabel)
  })
}

export const createDefaultLayout = (columnCount = DEFAULT_COLUMN_COUNT): LayoutSnapshot => {
  const count = clampColumnCount(columnCount)
  return {
    columnCount: count,
    slots: buildSlotsForColumnCount(count),
  }
}

export const resizeLayout = (snapshot: LayoutSnapshot, nextColumnCount: number): LayoutSnapshot => {
  const columnCount = clampColumnCount(nextColumnCount)
  return {
    columnCount,
    slots: buildSlotsForColumnCount(columnCount, snapshot.slots),
  }
}

export const setSlotType = (
  snapshot: LayoutSnapshot,
  slotId: string,
  type: ModuleType,
): LayoutSnapshot => ({
  ...snapshot,
  slots: snapshot.slots.map((slot) => (slot.id === slotId ? { ...slot, type } : slot)),
})

/** Перестановка слотов с пересчётом L/R labels по индексу в сетке. */
export const reorderSlots = (
  snapshot: LayoutSnapshot,
  fromIndex: number,
  toIndex: number,
): LayoutSnapshot => {
  if (fromIndex === toIndex) return snapshot
  if (fromIndex < 0 || toIndex < 0) return snapshot
  if (fromIndex >= snapshot.slots.length || toIndex >= snapshot.slots.length) return snapshot

  const nextSlots = [...snapshot.slots]
  const [moved] = nextSlots.splice(fromIndex, 1)
  nextSlots.splice(toIndex, 0, moved)

  const labels = getPositionLabels(snapshot.columnCount)
  return {
    ...snapshot,
    slots: nextSlots.map((slot, index) => ({
      ...slot,
      positionLabel: labels[index] ?? slot.positionLabel,
    })),
  }
}

export const moduleSender = (slot: LayoutSlot): string => `${slot.type}_${slot.positionLabel}`
