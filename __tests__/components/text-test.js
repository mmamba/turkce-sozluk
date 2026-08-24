import React from 'react'
import { Text as RNText } from 'react-native'

import Text from '../../src/components/text'
import theme from '../../src/utils/theme'
import render, { styleOf } from '../helpers/render'

describe('Text', () => {
  it('applies typography, space and theme colors', () => {
    const tree = render(
      <Text fontSize={18} fontWeight="bold" mt={8} color="textLight">
        merhaba
      </Text>
    )

    expect(styleOf(tree, RNText)).toMatchObject({
      fontSize: 18,
      fontWeight: 'bold',
      marginTop: 8,
      color: theme.colors.textLight
    })
  })

  it('keeps raw color values that are not in the theme', () => {
    const tree = render(<Text color="#123456">merhaba</Text>)

    expect(styleOf(tree, RNText)).toMatchObject({ color: '#123456' })
  })

  it('renders its content', () => {
    const tree = render(<Text>merhaba</Text>)

    expect(tree.root.findByType(RNText).props.children).toBe('merhaba')
  })
})
