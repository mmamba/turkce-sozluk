import React from 'react'
import { Text as RNText, TouchableOpacity } from 'react-native'

import SuggestionCard from '../../src/components/suggestion-card'
import LoaderText from '../../src/components/LoaderText'
import render from '../helpers/render'

const data = { madde: 'kelime', anlam: 'anlamı' }

describe('SuggestionCard', () => {
  it('shows loading placeholders while there is no data', () => {
    const tree = render(<SuggestionCard title="Bir Kelime" />)

    expect(tree.root.findAllByType(LoaderText)).toHaveLength(2)
    expect(
      tree.root.findAllByType(RNText).map(node => node.props.children)
    ).toEqual(['Bir Kelime'])
  })

  it('renders the title, word and meaning when data arrives', () => {
    const tree = render(<SuggestionCard title="Bir Kelime" data={data} />)

    expect(tree.root.findAllByType(LoaderText)).toHaveLength(0)
    expect(
      tree.root.findAllByType(RNText).map(node => node.props.children)
    ).toEqual(['Bir Kelime', 'kelime', 'anlamı'])
  })

  it('calls onPress when the card is pressed', () => {
    const onPress = jest.fn()
    const tree = render(
      <SuggestionCard title="Bir Kelime" data={data} onPress={onPress} />
    )

    tree.root.findByType(TouchableOpacity).props.onPress()

    expect(onPress).toHaveBeenCalledTimes(1)
  })
})
