import React from 'react'
import { View } from 'react-native'

import LoaderText from '../../src/components/LoaderText'
import theme from '../../src/utils/theme'
import render, { styleOf } from '../helpers/render'

describe('LoaderText', () => {
  it('renders a single placeholder bar tinted with the light color', () => {
    const tree = render(<LoaderText />)

    expect(tree.root.findAllByType(View)).toHaveLength(1)
    expect(styleOf(tree, View)).toMatchObject({
      backgroundColor: theme.colors.light
    })
  })

  it('forwards layout props to the underlying box', () => {
    const tree = render(<LoaderText mt={10} borderRadius="normal" />)

    expect(styleOf(tree, View)).toMatchObject({
      marginTop: 10,
      borderRadius: theme.radii.normal
    })
  })

  it('lets callers override the background', () => {
    const tree = render(<LoaderText bg="red" />)

    expect(styleOf(tree, View)).toMatchObject({
      backgroundColor: theme.colors.red
    })
  })
})
