import React from 'react'
import { ImageBackground, View } from 'react-native'

import Bg from '../../src/components/bg'
import render, { styleOf } from '../helpers/render'

describe('Bg', () => {
  it('renders the background image at full size', () => {
    const tree = render(<Bg />)
    const image = tree.root.findByType(ImageBackground)

    expect(image.props.source).toBeDefined()
    expect(styleOf(tree, ImageBackground)).toMatchObject({
      width: '100%',
      height: '100%'
    })
  })

  it('forwards style props and children', () => {
    const tree = render(
      <Bg pt={60} pb={26}>
        <View testID="content" />
      </Bg>
    )

    expect(styleOf(tree, ImageBackground)).toMatchObject({
      paddingTop: 60,
      paddingBottom: 26
    })
    expect(
      tree.root
        .findAllByType(View)
        .some(node => node.props.testID === 'content')
    ).toBe(true)
  })
})
