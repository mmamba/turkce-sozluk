import React from 'react'
import { Animated, StatusBar, TextInput } from 'react-native'
import { act } from 'react-test-renderer'

import SearchView from '../../src/views/search'
import SearchHistoryList from '../../src/components/search-history-list'
import SuggestionCard from '../../src/components/suggestion-card'
import { renderScreen } from '../helpers/render'

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: effect => require('react').useEffect(effect, [effect])
}))

const homeData = {
  kelime: [{ madde: 'kelime', anlam: 'anlamı' }],
  atasoz: [{ madde: 'atasözü', anlam: 'atasözünün anlamı' }]
}

function mockHomeData(data = homeData) {
  global.fetch.mockImplementation(() =>
    Promise.resolve({ json: () => Promise.resolve(data) })
  )
}

async function renderView(navigation = { navigate: jest.fn() }) {
  const tree = renderScreen(<SearchView navigation={navigation} />)
  // let the fetch promise chain settle so the suggestions are rendered
  await act(async () => {})
  return tree
}

function focusSearch(tree) {
  act(() => {
    tree.root.findByType(TextInput).props.onFocus()
  })
}

describe('SearchView', () => {
  beforeEach(() => {
    global.fetch.mockClear()
    mockHomeData()
    jest
      .spyOn(Animated, 'timing')
      .mockImplementation(() => ({ start: jest.fn() }))
    jest.spyOn(StatusBar, 'setBarStyle').mockImplementation(() => {})
  })

  afterEach(() => {
    Animated.timing.mockRestore()
    StatusBar.setBarStyle.mockRestore()
  })

  it('loads the home content once on mount', async () => {
    await renderView()

    expect(global.fetch).toHaveBeenCalledTimes(1)
    expect(global.fetch).toHaveBeenCalledWith('https://sozluk.gov.tr/icerik')
  })

  it('renders both suggestion cards with the fetched data', async () => {
    const tree = await renderView()
    const cards = tree.root.findAllByType(SuggestionCard)

    expect(cards).toHaveLength(2)
    expect(cards[0].props.title).toBe('Bir Kelime')
    expect(cards[0].props.data).toEqual(homeData.kelime[0])
    expect(cards[1].props.title).toBe('Bir Deyim - Atasözü')
    expect(cards[1].props.data).toEqual(homeData.atasoz[0])
  })

  it('navigates to the detail of the suggested word', async () => {
    const navigate = jest.fn()
    const tree = await renderView({ navigate })
    const cards = tree.root.findAllByType(SuggestionCard)

    cards[0].props.onPress()
    cards[1].props.onPress()

    expect(navigate).toHaveBeenNthCalledWith(1, 'Detail', { keyword: 'kelime' })
    expect(navigate).toHaveBeenNthCalledWith(2, 'Detail', {
      keyword: 'atasözü'
    })
  })

  it('shows the search history instead of the suggestions while searching', async () => {
    const tree = await renderView()

    expect(tree.root.findAllByType(SearchHistoryList)).toHaveLength(0)

    focusSearch(tree)

    expect(tree.root.findAllByType(SuggestionCard)).toHaveLength(0)
    expect(tree.root.findAllByType(SearchHistoryList)).toHaveLength(1)
    expect(
      tree.root.findByType(SearchHistoryList).props.data.length
    ).toBeGreaterThan(0)
  })

  it('uses a light status bar on the hero and a dark one while searching', async () => {
    const tree = await renderView()

    expect(StatusBar.setBarStyle).toHaveBeenLastCalledWith('light-content')

    focusSearch(tree)

    expect(StatusBar.setBarStyle).toHaveBeenLastCalledWith('dark-content')
  })

  it('renders the suggestion cards in their loading state before data arrives', () => {
    global.fetch.mockImplementation(() => new Promise(() => {}))
    const tree = renderScreen(
      <SearchView navigation={{ navigate: jest.fn() }} />
    )

    tree.root
      .findAllByType(SuggestionCard)
      .forEach(card => expect(card.props.data).toBeUndefined())
  })
})
