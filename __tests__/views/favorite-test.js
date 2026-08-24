import React from 'react'

import FavoriteView from '../../src/views/favorite'
import render, { textsOf } from '../helpers/render'

describe('FavoriteView', () => {
  it('renders its placeholder title', () => {
    expect(textsOf(render(<FavoriteView />))).toEqual(['Favoriler'])
  })
})
