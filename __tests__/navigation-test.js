import React from 'react'
import { NavigationContainer } from '@react-navigation/native'

import Navigation from '../src/navigation'
import TabBar from '../src/components/tab-bar'
import SearchView from '../src/views/search'
import render, { flush } from './helpers/render'

describe('Navigation', () => {
  it('mounts the tab navigator with the custom tab bar and the search stack', async () => {
    const tree = render(<Navigation />)

    expect(tree.root.findAllByType(NavigationContainer)).toHaveLength(1)
    expect(tree.root.findAllByType(TabBar)).toHaveLength(1)
    expect(tree.root.findAllByType(SearchView)).toHaveLength(1)

    await flush()
  })

  it('renders the history, search and favorite tabs', async () => {
    const tree = render(<Navigation />)
    const { state } = tree.root.findByType(TabBar).props

    expect(state.routes.map(route => route.name)).toEqual([
      'History',
      'Search',
      'Favorite'
    ])

    await flush()
  })

  it('starts on the search tab', async () => {
    const tree = render(<Navigation />)
    const { state } = tree.root.findByType(TabBar).props

    expect(state.routes[state.index].name).toBe('Search')

    await flush()
  })
})
