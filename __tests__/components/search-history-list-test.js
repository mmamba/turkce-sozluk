import React from 'react'
import { FlatList, Text as RNText } from 'react-native'

import SearchHistoryList from '../../src/components/search-history-list'
import render from '../helpers/render'

const data = [{ id: '1', title: 'kelime' }, { id: '2', title: 'atasözü' }]

describe('SearchHistoryList', () => {
  it('passes the data through to the list', () => {
    const tree = render(<SearchHistoryList data={data} />)
    const list = tree.root.findByType(FlatList)

    expect(list.props.data).toBe(data)
    expect(list.props.keyExtractor(data[0])).toBe('1')
  })

  it('renders a "Son Aramalar" header', () => {
    const tree = render(<SearchHistoryList data={data} />)

    expect(
      tree.root.findAllByType(RNText).map(node => node.props.children)
    ).toContain('Son Aramalar')
  })

  it('renders every item title', () => {
    const tree = render(<SearchHistoryList data={data} />)
    const titles = tree.root
      .findAllByType(RNText)
      .map(node => node.props.children)

    expect(titles).toContain('kelime')
    expect(titles).toContain('atasözü')
  })

  it('renders nothing but the header for an empty history', () => {
    const tree = render(<SearchHistoryList data={[]} />)

    expect(
      tree.root.findAllByType(RNText).map(node => node.props.children)
    ).toEqual(['Son Aramalar'])
  })
})
