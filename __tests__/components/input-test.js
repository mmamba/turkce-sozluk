import React from 'react'
import { TextInput } from 'react-native'

import Input from '../../src/components/input'
import theme from '../../src/utils/theme'
import render, { styleOf } from '../helpers/render'

describe('Input', () => {
  it('resolves placeholderTextColor from the theme', () => {
    const tree = render(<Input placeholderTextColor="textMedium" />)

    expect(tree.root.findByType(TextInput).props.placeholderTextColor).toBe(
      theme.colors.textMedium
    )
  })

  it('falls back to a default placeholder color for unknown keys', () => {
    const tree = render(<Input placeholderTextColor="notAThemeColor" />)

    expect(tree.root.findByType(TextInput).props.placeholderTextColor).toBe(
      '#999'
    )
  })

  it('applies typography, space, size and radius props', () => {
    const tree = render(
      <Input
        fontSize={16}
        pl={52}
        size={52}
        color="textDark"
        borderRadius="normal"
      />
    )

    expect(styleOf(tree, TextInput)).toMatchObject({
      fontSize: 16,
      paddingLeft: 52,
      width: 52,
      height: 52,
      color: theme.colors.textDark,
      borderRadius: theme.radii.normal
    })
  })
})
