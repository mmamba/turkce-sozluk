import * as React from 'react'
import { StatusBar } from 'react-native'
import { useFocusEffect } from '@react-navigation/native'

export default function useStatusBarStyle(style) {
  useFocusEffect(
    React.useCallback(() => {
      StatusBar.setBarStyle(style)
    }, [style])
  )
}
