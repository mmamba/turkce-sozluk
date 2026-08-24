import React from 'react'
import { Text as RNText, TouchableOpacity } from 'react-native'

import {
  SimpleCardContainer,
  SimpleCardTitle
} from '../../src/components/simple-card'
import theme from '../../src/utils/theme'
import render, { styleOf } from '../helpers/render'

describe('SimpleCardContainer', () => {
  it('renders a left aligned white card', () => {
    const tree = render(<SimpleCardContainer />)

    expect(styleOf(tree, TouchableOpacity)).toMatchObject({
      justifyContent: 'flex-start',
      backgroundColor: 'white',
      borderRadius: theme.radii.normal,
      paddingTop: 16
    })
  })

  it('allows overriding its defaults', () => {
    const tree = render(<SimpleCardContainer justifyContent="center" p={8} />)

    expect(styleOf(tree, TouchableOpacity)).toMatchObject({
      justifyContent: 'center',
      paddingTop: 8
    })
  })
})

describe('SimpleCardTitle', () => {
  it('renders bold title text', () => {
    const tree = render(<SimpleCardTitle>kelime</SimpleCardTitle>)

    expect(tree.root.findByType(RNText).props.children).toBe('kelime')
    expect(styleOf(tree, RNText)).toMatchObject({
      fontSize: 16,
      fontWeight: 'bold'
    })
  })
})
