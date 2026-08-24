/* eslint-env jest */
require('react-native-gesture-handler/jestSetup')

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock')

  Reanimated.default.call = () => {}

  return Reanimated
})

// Views fetch from sozluk.gov.tr on mount; tests that care override this.
global.fetch = jest.fn(() =>
  Promise.resolve({ json: () => Promise.resolve([]) })
)

// react-native-screens needs its native views, which jest cannot provide.
jest.mock('react-native-screens', () => {
  const { View } = require('react-native')

  return {
    enableScreens: () => {},
    screensEnabled: () => false,
    Screen: View,
    ScreenContainer: View,
    NativeScreen: View,
    NativeScreenContainer: View,
    ScreenStack: View,
    ScreenStackHeaderConfig: View
  }
})
