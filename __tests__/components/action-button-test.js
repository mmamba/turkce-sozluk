import React from 'react'
import { Text as RNText, TouchableOpacity } from 'react-native'

import ActionButton, {
  ActionButtonTitle
} from '../../src/components/action-button'
import theme from '../../src/utils/theme'
import render, { styleOf } from '../helpers/render'

describe('ActionButton', () => {
  it('renders a pill shaped button sized from the theme', () => {
    const tree = render(<ActionButton />)

    expect(styleOf(tree, TouchableOpacity)).toMatchObject({
      minWidth: theme.sizes.actionButton,
      height: theme.sizes.actionButton,
      borderRadius: theme.radii.full,
      backgroundColor: 'white'
    })
  })

  it('keeps the drop shadow when extra props are passed', () => {
    const tree = render(<ActionButton ml={12} />)
    const style = styleOf(tree, TouchableOpacity)

    expect(style).toMatchObject({ marginLeft: 12, shadowOpacity: 0.16 })
  })

  it('forwards disabled and onPress to the underlying button', () => {
    const onPress = jest.fn()
    const tree = render(<ActionButton disabled onPress={onPress} />)
    const button = tree.root.findByType(TouchableOpacity)

    expect(button.props.disabled).toBe(true)
    button.props.onPress()
    expect(onPress).toHaveBeenCalledTimes(1)
  })

  it('renders children', () => {
    const tree = render(
      <ActionButton>
        <ActionButtonTitle>Türk İşaret Dili</ActionButtonTitle>
      </ActionButton>
    )

    expect(tree.root.findByType(RNText).props.children).toBe('Türk İşaret Dili')
  })
})

describe('ActionButtonTitle', () => {
  it('renders bold light text with horizontal margins', () => {
    const tree = render(<ActionButtonTitle>Ses</ActionButtonTitle>)

    expect(styleOf(tree, RNText)).toMatchObject({
      color: theme.colors.textLight,
      fontWeight: 'bold',
      marginLeft: 8,
      marginRight: 8
    })
  })
})
