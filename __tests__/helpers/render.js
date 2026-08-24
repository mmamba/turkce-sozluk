import React from 'react'
import { StyleSheet } from 'react-native'
import renderer, { act } from 'react-test-renderer'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { ThemeProvider } from 'styled-components'

import theme from '../../src/utils/theme'

export function render(element) {
  let tree
  act(() => {
    tree = renderer.create(
      <ThemeProvider theme={theme}>{element}</ThemeProvider>
    )
  })
  return tree
}

// Screens render inside a SafeAreaView, which needs insets from a provider.
export function renderScreen(element) {
  return render(
    <SafeAreaProvider
      initialSafeAreaInsets={{ top: 20, right: 0, bottom: 0, left: 0 }}
    >
      {element}
    </SafeAreaProvider>
  )
}

// Lets the mocked fetch of a mounted screen settle before the test ends.
export async function flush() {
  await act(async () => {})
}

export function stylesOf(tree, type) {
  return tree.root
    .findAllByType(type)
    .map(node => StyleSheet.flatten(node.props.style))
}

// `index` is needed because touchables render an inner host View of their own,
// so the n-th View in the tree is not necessarily the n-th `Box`.
export function styleOf(tree, type, index = 0) {
  return stylesOf(tree, type)[index]
}

// All rendered strings, in tree order.
export function textsOf(tree) {
  const collected = []

  const walk = node => {
    if (typeof node === 'string') {
      collected.push(node)
      return
    }
    if (Array.isArray(node)) {
      node.forEach(walk)
      return
    }
    if (node && node.children) {
      node.children.forEach(walk)
    }
  }

  walk(tree.toJSON())

  return collected
}

export default render
