import { Text } from 'react-native'
import * as React from 'react'
import SafeAreaView from 'react-native-safe-area-view'

import Box from '../components/box'

import useStatusBarStyle from '../hooks/use-status-bar-style'

function HistoryView() {
  useStatusBarStyle('dark-content')

  return (
    <Box as={SafeAreaView} flex={1}>
      <Text>Arama Geçmişi</Text>
    </Box>
  )
}

export default HistoryView
