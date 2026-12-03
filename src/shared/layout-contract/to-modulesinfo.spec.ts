import { describe, expect, it } from 'vitest'

import { createDefaultLayout, setSlotType } from './positions.ts'
import { layoutToModulesinfo } from './to-modulesinfo.ts'

describe('layout-contract/to-modulesinfo', () => {
  it('should map layout slots to modulesinfo with hub and current audiolabels', () => {
    // Arrange
    let layout = createDefaultLayout(2)
    layout = setSlotType(layout, layout.slots[0].id, 'goose')
    layout = setSlotType(layout, layout.slots[1].id, 'handset')

    // Act
    const modulesinfo = layoutToModulesinfo(layout)
    const ids = modulesinfo.modules.map((module) => module.id)

    // Assert
    expect(ids[0]).toBe('hub')
    expect(ids).toContain('goose_L1')
    expect(ids).toContain('handset_R1')
    expect(modulesinfo.modules.find((module) => module.id === 'goose_L1')).toMatchObject({
      audiolabel: 'L1_Goose',
      available: true,
      position: 'L1',
    })
    expect(modulesinfo.modules.find((module) => module.id === 'handset_R1')).toMatchObject({
      audiolabel: 'R1_Handset',
      available: true,
      position: 'R1',
    })
  })
})
