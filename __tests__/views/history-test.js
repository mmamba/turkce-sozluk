import React from 'react'
import { StatusBar } from 'react-native'

import HistoryView from '../../src/views/history'
import { renderScreen, textsOf } from '../helpers/render'

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: effect => require('react').useEffect(effect, [effect])
}))

describe('HistoryView', () => {
  it('renders its placeholder title', () => {
    expect(textsOf(renderScreen(<HistoryView />))).toEqual(['Arama Geçmişi'])
  })

  it('switches the status bar to dark content while focused', () => {
    const setBarStyle = jest
      .spyOn(StatusBar, 'setBarStyle')
      .mockImplementation(() => {})

    renderScreen(<HistoryView />)

    expect(setBarStyle).toHaveBeenCalledWith('dark-content')

    setBarStyle.mockRestore()
  })
})
