import React from 'react'
import { View } from 'react-native'

import Box from '../../src/components/box'
import BoxCenter from '../../src/components/box-center'
import theme from '../../src/utils/theme'
import render, { styleOf } from '../helpers/render'

describe('Box', () => {
  it('maps space, flexbox and size props to styles', () => {
    const tree = render(<Box mt={8} flexDirection="row" size={24} />)

    expect(styleOf(tree, View)).toMatchObject({
      marginTop: 8,
      flexDirection: 'row',
      width: 24,
      height: 24
    })
  })

  it('resolves color props through the theme', () => {
    const tree = render(<Box bg="light" borderRadius="normal" />)

    expect(styleOf(tree, View)).toMatchObject({
      backgroundColor: theme.colors.light,
      borderRadius: theme.radii.normal
    })
  })

  it('renders children', () => {
    const tree = render(
      <Box>
        <View testID="child" />
      </Box>
    )

    expect(
      tree.root.findAllByProps({ testID: 'child' }).length
    ).toBeGreaterThan(0)
  })
})

describe('BoxCenter', () => {
  it('centers its content by default', () => {
    const tree = render(<BoxCenter />)

    // styled-system's `flex` shorthand is expanded by the css-to-RN transform
    expect(styleOf(tree, View)).toMatchObject({
      flexGrow: 1,
      flexShrink: 1,
      flexBasis: 0,
      justifyContent: 'center',
      alignItems: 'center'
    })
  })

  it('allows overriding the defaults', () => {
    const tree = render(<BoxCenter flex={2} alignItems="flex-start" />)

    expect(styleOf(tree, View)).toMatchObject({
      flexGrow: 2,
      alignItems: 'flex-start',
      justifyContent: 'center'
    })
  })
})
