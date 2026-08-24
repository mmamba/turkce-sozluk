import React from 'react'
import { Animated } from 'react-native'

import HomeSearch from '../../src/components/home-search'
import SearchBox from '../../src/components/search'
import { Logo } from '../../src/components/icons'
import render from '../helpers/render'

describe('HomeSearch', () => {
  beforeEach(() => {
    // stub out the driver so no real animation keeps running after the test
    jest
      .spyOn(Animated, 'timing')
      .mockImplementation(() => ({ start: jest.fn() }))
  })

  afterEach(() => {
    Animated.timing.mockRestore()
  })

  it('renders the hero logo and the search box', () => {
    const tree = render(
      <HomeSearch isSearchFocus={false} onSearchFocus={jest.fn()} />
    )

    expect(tree.root.findAllByType(Logo)).toHaveLength(1)
    expect(tree.root.findAllByType(SearchBox)).toHaveLength(1)
  })

  it('animates the hero to its full height while unfocused', () => {
    render(<HomeSearch isSearchFocus={false} onSearchFocus={jest.fn()} />)

    const targets = Animated.timing.mock.calls.map(call => call[1].toValue)
    expect(targets).toEqual([1, 230])
  })

  it('collapses the hero and hides the background when focused', () => {
    render(<HomeSearch isSearchFocus onSearchFocus={jest.fn()} />)

    const targets = Animated.timing.mock.calls.map(call => call[1].toValue)
    expect(targets).toEqual([0, 84])
  })

  it('lifts the search box when focused', () => {
    const unfocused = render(
      <HomeSearch isSearchFocus={false} onSearchFocus={jest.fn()} />
    )
    const focused = render(
      <HomeSearch isSearchFocus onSearchFocus={jest.fn()} />
    )

    expect(unfocused.root.findByType(SearchBox).parent.props.bottom).toBe(-42)
    expect(focused.root.findByType(SearchBox).parent.props.bottom).toBe(0)
  })

  it('bubbles the search focus changes up', () => {
    const onSearchFocus = jest.fn()
    const tree = render(
      <HomeSearch isSearchFocus={false} onSearchFocus={onSearchFocus} />
    )

    tree.root.findByType(SearchBox).props.onChangeFocus(true)

    expect(onSearchFocus).toHaveBeenCalledWith(true)
  })
})
