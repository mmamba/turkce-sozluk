import React from 'react'
import { TouchableOpacity } from 'react-native'

import TabBar from '../../src/components/tab-bar'
import { Bookmark, RotateCcw, Search } from '../../src/components/icons'
import theme from '../../src/utils/theme'
import render from '../helpers/render'

const routes = [
  { key: 'history-1', name: 'History' },
  { key: 'search-1', name: 'Search' },
  { key: 'favorite-1', name: 'Favorite' }
]

function setup({ index = 1, descriptors, navigation } = {}) {
  const emit = jest.fn(() => ({ defaultPrevented: false }))
  const navigate = jest.fn()
  const tree = render(
    <TabBar
      state={{ index, routes }}
      descriptors={
        descriptors || {
          'history-1': { options: {} },
          'search-1': { options: {} },
          'favorite-1': { options: {} }
        }
      }
      navigation={navigation || { emit, navigate }}
    />
  )

  return { tree, emit, navigate }
}

describe('TabBar', () => {
  it('renders one button per route with the matching icon', () => {
    const { tree } = setup()

    expect(tree.root.findAllByType(TouchableOpacity)).toHaveLength(3)
    expect(tree.root.findAllByType(RotateCcw)).toHaveLength(1)
    expect(tree.root.findAllByType(Bookmark)).toHaveLength(1)
    expect(tree.root.findAllByType(Search)).toHaveLength(1)
  })

  it('highlights the icon of the focused tab', () => {
    const { tree } = setup({ index: 0 })

    expect(tree.root.findByType(RotateCcw).props.color).toBe(theme.colors.red)
    expect(tree.root.findByType(Bookmark).props.color).toBe(
      theme.colors.textLight
    )
  })

  it('emits a tabPress event and navigates to the pressed route', () => {
    const { tree, emit, navigate } = setup({ index: 1 })

    tree.root.findAllByType(TouchableOpacity)[0].props.onPress()

    expect(emit).toHaveBeenCalledWith({
      type: 'tabPress',
      target: 'history-1'
    })
    expect(navigate).toHaveBeenCalledWith('History')
  })

  it('does not navigate when the pressed tab is already focused', () => {
    const { tree, navigate } = setup({ index: 0 })

    tree.root.findAllByType(TouchableOpacity)[0].props.onPress()

    expect(navigate).not.toHaveBeenCalled()
  })

  it('does not navigate when the tabPress event is prevented', () => {
    const navigate = jest.fn()
    const { tree } = setup({
      index: 1,
      navigation: {
        emit: () => ({ defaultPrevented: true }),
        navigate
      }
    })

    tree.root.findAllByType(TouchableOpacity)[0].props.onPress()

    expect(navigate).not.toHaveBeenCalled()
  })

  it('prefers tabBarLabel, then title, then the route name', () => {
    const { tree } = setup({
      descriptors: {
        'history-1': { options: { tabBarLabel: 'Search', title: 'History' } },
        'search-1': { options: { title: 'History' } },
        'favorite-1': { options: {} }
      }
    })
    const buttons = tree.root.findAllByType(TouchableOpacity)

    // labelled 'Search', the History route becomes the centered search button
    expect(buttons[0].findAllByType(Search)).toHaveLength(1)
    // the Search route falls back to its title, 'History'
    expect(buttons[1].findAllByType(RotateCcw)).toHaveLength(1)
    // the Favorite route has no options and falls back to its name
    expect(buttons[2].findAllByType(Bookmark)).toHaveLength(1)
  })
})
