import { describe, expect, it } from 'vitest'

import {
  createDefaultLayout,
  getPositionLabels,
  moduleSender,
  reorderSlots,
  resizeLayout,
  setSlotType,
} from './positions.ts'

describe('layout-contract/positions', () => {
  it('should return fixed L/R labels for column counts 1..6', () => {
    // Arrange / Act / Assert
    expect(getPositionLabels(1)).toEqual(['L1'])
    expect(getPositionLabels(2)).toEqual(['L1', 'R1'])
    expect(getPositionLabels(4)).toEqual(['L1', 'L2', 'R1', 'R2'])
    expect(getPositionLabels(6)).toEqual(['L1', 'L2', 'L3', 'R1', 'R2', 'R3'])
  })

  it('should expand and shrink slots while keeping existing order where possible', () => {
    // Arrange
    const initial = createDefaultLayout(2)
    const firstId = initial.slots[0].id

    // Act
    const expanded = resizeLayout(initial, 4)
    const shrunk = resizeLayout(expanded, 2)

    // Assert
    expect(expanded.columnCount).toBe(4)
    expect(expanded.slots).toHaveLength(4)
    expect(expanded.slots[0].id).toBe(firstId)
    expect(expanded.slots.map((slot) => slot.positionLabel)).toEqual(['L1', 'L2', 'R1', 'R2'])
    expect(shrunk.slots).toHaveLength(2)
    expect(shrunk.slots[0].id).toBe(firstId)
  })

  it('should rebuild position labels and sender after reorder', () => {
    // Arrange
    let layout = createDefaultLayout(3)
    layout = setSlotType(layout, layout.slots[0].id, 'handset')
    const movedId = layout.slots[0].id

    // Act
    const reordered = reorderSlots(layout, 0, 2)

    // Assert
    expect(reordered.slots.map((slot) => slot.positionLabel)).toEqual(['L1', 'L2', 'R1'])
    expect(reordered.slots[2].id).toBe(movedId)
    expect(moduleSender(reordered.slots[2])).toBe('handset_R1')
  })

  it('should keep snapshot shape for persist (columnCount + slots fields)', () => {
    // Arrange
    const layout = createDefaultLayout(2)

    // Act
    const serialized = JSON.parse(JSON.stringify(layout)) as typeof layout

    // Assert
    expect(serialized).toMatchObject({
      columnCount: 2,
      slots: [
        { type: expect.any(String), positionLabel: 'L1', id: expect.any(String) },
        { type: expect.any(String), positionLabel: 'R1', id: expect.any(String) },
      ],
    })
  })
})
