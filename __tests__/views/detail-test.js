import React from 'react'
import { StatusBar } from 'react-native'
import { act } from 'react-test-renderer'

import DetailView from '../../src/views/detail'
import DetailSummaryItem from '../../src/components/detail-summary-item'
import LoaderText from '../../src/components/LoaderText'
import ActionButton from '../../src/components/action-button'
import { renderScreen, textsOf } from '../helpers/render'

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: effect => require('react').useEffect(effect, [effect])
}))

const word = {
  madde: 'kelime',
  telaffuz: 'keli:me',
  lisan: 'Arapça',
  anlamlarListe: [
    { anlam_sira: '1', anlam: 'Birinci anlam' },
    { anlam_sira: '2', anlam: 'İkinci anlam' }
  ]
}

function mockDetail(payload) {
  global.fetch.mockImplementation(() =>
    Promise.resolve({ json: () => Promise.resolve(payload) })
  )
}

async function renderView(params = { keyword: 'kelime' }) {
  const tree = renderScreen(<DetailView route={{ params }} />)
  await act(async () => {})
  return tree
}

describe('DetailView', () => {
  beforeEach(() => {
    global.fetch.mockClear()
    mockDetail([word])
    jest.spyOn(StatusBar, 'setBarStyle').mockImplementation(() => {})
  })

  afterEach(() => {
    StatusBar.setBarStyle.mockRestore()
  })

  it('queries the dictionary for the routed keyword', async () => {
    await renderView({ keyword: 'atasözü' })

    expect(global.fetch).toHaveBeenCalledWith(
      'https://sozluk.gov.tr/gts?ara=atasözü'
    )
  })

  it('renders the keyword, pronunciation and language', async () => {
    const texts = textsOf(await renderView())

    expect(texts).toContain('kelime')
    expect(texts).toContain('keli:me')
    expect(texts).toContain('Arapça')
  })

  it('renders one summary item per meaning', async () => {
    const tree = await renderView()
    const items = tree.root.findAllByType(DetailSummaryItem)

    expect(items).toHaveLength(2)
    expect(items[0].props.data).toEqual(word.anlamlarListe[0])
    expect(items[0].props.border).toBe(false)
    expect(items[1].props.border).toBe(true)
  })

  it('renders placeholders and disabled actions while loading', () => {
    global.fetch.mockImplementation(() => new Promise(() => {}))
    const tree = renderScreen(
      <DetailView route={{ params: { keyword: 'x' } }} />
    )

    expect(tree.root.findAllByType(DetailSummaryItem)).toHaveLength(3)
    expect(tree.root.findAllByType(LoaderText)).toHaveLength(6)
    tree.root
      .findAllByType(ActionButton)
      .forEach(button => expect(button.props.disabled).toBe(true))
  })

  it('enables the action buttons once the word is loaded', async () => {
    const tree = await renderView()

    expect(tree.root.findAllByType(LoaderText)).toHaveLength(0)
    tree.root
      .findAllByType(ActionButton)
      .forEach(button => expect(button.props.disabled).toBe(false))
  })

  it('omits the pronunciation line when the word has neither', async () => {
    mockDetail([{ ...word, telaffuz: undefined, lisan: undefined }])
    const texts = textsOf(await renderView())

    expect(texts).not.toContain('keli:me')
    expect(texts).not.toContain('Arapça')
  })

  it('switches the status bar to dark content while focused', async () => {
    await renderView()

    expect(StatusBar.setBarStyle).toHaveBeenCalledWith('dark-content')
  })
})
