import React from 'react'
import {
  Keyboard,
  Text as RNText,
  TextInput,
  TouchableOpacity
} from 'react-native'
import { act } from 'react-test-renderer'

import SearchBox from '../../src/components/search'
import { Close } from '../../src/components/icons'
import theme from '../../src/utils/theme'
import render from '../helpers/render'

function buttonContaining(tree, componentType) {
  return tree.root.find(
    node =>
      node.type === TouchableOpacity &&
      node.findAllByType(componentType).length > 0
  )
}

function type(tree, text) {
  act(() => {
    tree.root.findByType(TextInput).props.onChangeText(text)
  })
}

function focus(tree) {
  act(() => {
    tree.root.findByType(TextInput).props.onFocus()
  })
}

function buttonTexts(tree) {
  return tree.root.findAllByType(RNText).map(node => node.props.children)
}

describe('SearchBox', () => {
  it('reports the initial focus state to its parent', () => {
    const onChangeFocus = jest.fn()
    render(<SearchBox onChangeFocus={onChangeFocus} />)

    expect(onChangeFocus).toHaveBeenCalledWith(false)
  })

  it('notifies the parent and highlights the border when focused', () => {
    const onChangeFocus = jest.fn()
    const tree = render(<SearchBox onChangeFocus={onChangeFocus} />)

    expect(tree.root.findByType(TextInput).props.borderColor).toBe(
      'transparent'
    )

    focus(tree)

    expect(onChangeFocus).toHaveBeenLastCalledWith(true)
    expect(tree.root.findByType(TextInput).props.borderColor).toBe('#D1D1D1')
  })

  it('shows a "Vazgeç" button only while focused', () => {
    const tree = render(<SearchBox onChangeFocus={jest.fn()} />)

    expect(buttonTexts(tree)).not.toContain('Vazgeç')

    focus(tree)

    expect(buttonTexts(tree)).toContain('Vazgeç')
  })

  it('blurs and dismisses the keyboard on cancel', () => {
    const dismiss = jest.spyOn(Keyboard, 'dismiss').mockImplementation(() => {})
    const onChangeFocus = jest.fn()
    const tree = render(<SearchBox onChangeFocus={onChangeFocus} />)

    focus(tree)
    const cancel = buttonContaining(tree, RNText)
    act(() => {
      cancel.props.onPress()
    })

    expect(dismiss).toHaveBeenCalledTimes(1)
    expect(onChangeFocus).toHaveBeenLastCalledWith(false)
    expect(buttonTexts(tree)).not.toContain('Vazgeç')

    dismiss.mockRestore()
  })

  it('keeps the typed value in the input', () => {
    const tree = render(<SearchBox onChangeFocus={jest.fn()} />)

    type(tree, 'kelime')

    expect(tree.root.findByType(TextInput).props.value).toBe('kelime')
  })

  it('shows the clear button only when there is a value and clears it', () => {
    const tree = render(<SearchBox onChangeFocus={jest.fn()} />)

    expect(tree.root.findAllByType(Close)).toHaveLength(0)

    type(tree, 'kelime')
    expect(tree.root.findAllByType(Close)).toHaveLength(1)

    const clear = buttonContaining(tree, Close)
    act(() => {
      clear.props.onPress()
    })

    expect(tree.root.findByType(TextInput).props.value).toBe('')
    expect(tree.root.findAllByType(Close)).toHaveLength(0)
  })

  it('uses the theme color for the placeholder', () => {
    const tree = render(<SearchBox onChangeFocus={jest.fn()} />)

    expect(tree.root.findByType(TextInput).props.placeholderTextColor).toBe(
      theme.colors.textMedium
    )
  })
})
