import React from 'react'
import { Text as RNText, TouchableOpacity, View } from 'react-native'

import {
  CardContainer,
  CardSummary,
  CardTitle
} from '../../src/components/card'
import theme from '../../src/utils/theme'
import render, { styleOf } from '../helpers/render'

describe('CardContainer', () => {
  it('renders a white rounded pressable with an inner accent border', () => {
    const tree = render(
      <CardContainer>
        <CardTitle>kelime</CardTitle>
      </CardContainer>
    )

    expect(styleOf(tree, TouchableOpacity)).toMatchObject({
      backgroundColor: 'white',
      borderRadius: theme.radii.normal,
      paddingTop: 16,
      paddingLeft: 12
    })
    expect(styleOf(tree, View, 1)).toMatchObject({
      borderLeftWidth: 3,
      borderLeftColor: theme.colors.light,
      paddingLeft: 12
    })
  })

  it('forwards extra props and onPress', () => {
    const onPress = jest.fn()
    const tree = render(<CardContainer mt={10} onPress={onPress} />)
    const button = tree.root.findByType(TouchableOpacity)

    expect(styleOf(tree, TouchableOpacity)).toMatchObject({ marginTop: 10 })
    button.props.onPress()
    expect(onPress).toHaveBeenCalledTimes(1)
  })
})

describe('CardTitle', () => {
  it('renders the title in bold', () => {
    const tree = render(<CardTitle>kelime</CardTitle>)

    expect(tree.root.findByType(RNText).props.children).toBe('kelime')
    expect(styleOf(tree, RNText)).toMatchObject({
      fontSize: 18,
      fontWeight: 'bold'
    })
  })
})

describe('CardSummary', () => {
  it('renders the summary in muted text', () => {
    const tree = render(<CardSummary>anlam</CardSummary>)

    expect(tree.root.findByType(RNText).props.children).toBe('anlam')
    expect(styleOf(tree, RNText)).toMatchObject({
      fontSize: 14,
      marginTop: 8,
      color: theme.colors.textMedium
    })
  })
})
