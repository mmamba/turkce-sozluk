import React from 'react'
import { TouchableOpacity } from 'react-native'

import Button from '../../src/components/button'
import theme from '../../src/utils/theme'
import render, { styleOf } from '../helpers/render'

describe('Button', () => {
  it('is a centered row by default', () => {
    const tree = render(<Button />)

    expect(styleOf(tree, TouchableOpacity)).toMatchObject({
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
    })
  })

  it('maps position, size and theme props to styles', () => {
    const tree = render(
      <Button position="absolute" left={16} size={56} bg="red" px={8} />
    )

    expect(styleOf(tree, TouchableOpacity)).toMatchObject({
      position: 'absolute',
      left: 16,
      width: 56,
      height: 56,
      backgroundColor: theme.colors.red,
      paddingLeft: 8,
      paddingRight: 8
    })
  })

  it('resolves sizes from the theme', () => {
    const tree = render(<Button height="actionButton" borderRadius="full" />)

    expect(styleOf(tree, TouchableOpacity)).toMatchObject({
      height: theme.sizes.actionButton,
      borderRadius: theme.radii.full
    })
  })

  it('forwards onPress', () => {
    const onPress = jest.fn()
    const tree = render(<Button onPress={onPress} />)

    tree.root.findByType(TouchableOpacity).props.onPress()

    expect(onPress).toHaveBeenCalledTimes(1)
  })
})
