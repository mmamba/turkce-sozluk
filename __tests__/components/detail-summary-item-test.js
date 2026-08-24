import React from 'react'
import { Text as RNText, View } from 'react-native'

import DetailSummaryItem from '../../src/components/detail-summary-item'
import LoaderText from '../../src/components/LoaderText'
import theme from '../../src/utils/theme'
import render, { styleOf, textsOf } from '../helpers/render'

const data = {
  anlam_sira: '1',
  anlam: 'Bir şeyin anlamı',
  ozelliklerListe: [{ tam_adi: 'isim' }, { tam_adi: 'mecaz' }],
  orneklerListe: [
    { ornek_id: '1', ornek: 'Bir örnek cümle.', yazar_id: '0', yazar: [] },
    {
      ornek_id: '2',
      ornek: 'Yazarı olan örnek.',
      yazar_id: '12',
      yazar: [{ tam_adi: 'Yaşar Kemal' }]
    }
  ]
}

describe('DetailSummaryItem', () => {
  it('renders the meaning order, word types, meaning and examples', () => {
    const texts = textsOf(render(<DetailSummaryItem data={data} />))

    expect(texts).toContain('1')
    expect(texts).toContain('isim, mecaz')
    expect(texts).toContain('Bir şeyin anlamı')
    expect(texts).toContain('Bir örnek cümle.')
    expect(texts).toContain('Yazarı olan örnek.')
  })

  it('falls back to "isim" when the word has no type list', () => {
    const texts = textsOf(
      render(
        <DetailSummaryItem data={{ ...data, ozelliklerListe: undefined }} />
      )
    )

    expect(texts).toContain('isim')
  })

  it('shows the author only for examples that have one', () => {
    const texts = textsOf(render(<DetailSummaryItem data={data} />))

    expect(texts).toContain('- Yaşar Kemal')
    expect(texts.filter(text => text.startsWith('- '))).toHaveLength(1)
  })

  it('handles a meaning without examples', () => {
    const texts = textsOf(
      render(<DetailSummaryItem data={{ ...data, orneklerListe: undefined }} />)
    )

    expect(texts).toContain('Bir şeyin anlamı')
    expect(texts).not.toContain('Bir örnek cümle.')
  })

  it('renders children instead of the body when there is no data', () => {
    const tree = render(
      <DetailSummaryItem>
        <LoaderText />
      </DetailSummaryItem>
    )

    expect(tree.root.findAllByType(LoaderText)).toHaveLength(1)
    expect(tree.root.findAllByType(RNText)).toHaveLength(0)
  })

  it('draws a top separator only when border is set', () => {
    const withBorder = render(<DetailSummaryItem border data={data} />)
    const withoutBorder = render(<DetailSummaryItem data={data} />)

    expect(withBorder.root.findAllByType(View)).toHaveLength(
      withoutBorder.root.findAllByType(View).length + 1
    )
    expect(styleOf(withBorder, View, 1)).toMatchObject({
      backgroundColor: theme.colors.light
    })
  })

  it('does not leak the border flag into the container styles', () => {
    const tree = render(<DetailSummaryItem border data={data} />)

    expect(styleOf(tree, View)).toMatchObject({
      backgroundColor: 'white',
      paddingTop: 20,
      paddingLeft: 28
    })
  })
})
