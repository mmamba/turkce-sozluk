/**
 * @format
 */

import 'react-native'
import React from 'react'
import { act } from 'react-test-renderer'

// Note: test renderer must be required after react-native.
import renderer from 'react-test-renderer'

import App from '../src/app'

it('renders correctly', async () => {
  act(() => {
    renderer.create(<App />)
  })

  await act(async () => {})
})
