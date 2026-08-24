import theme from '../../src/utils/theme'

describe('theme', () => {
  it('exposes the scales styled-system reads from', () => {
    expect(Object.keys(theme).sort()).toEqual([
      'colors',
      'radii',
      'sizes',
      'space'
    ])
  })

  it('defines every color as a hex value', () => {
    const values = Object.values(theme.colors)

    expect(values.length).toBeGreaterThan(0)
    values.forEach(value => expect(value).toMatch(/^#[0-9A-Fa-f]{6}$/))
  })

  it('keeps the brand and text colors stable', () => {
    expect(theme.colors.red).toBe('#E11E3C')
    expect(theme.colors.textDark).toBe('#0A151F')
    expect(theme.colors.textMedium).toBe('#48515B')
    expect(theme.colors.textLight).toBe('#758291')
  })

  it('provides a normal and a fully rounded radius', () => {
    expect(theme.radii.normal).toBe(8)
    expect(theme.radii.full).toBeGreaterThan(1000)
  })

  it('provides the action button size', () => {
    expect(theme.sizes.actionButton).toBe(48)
  })
})
