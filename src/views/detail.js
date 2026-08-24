import * as React from 'react'
import { StatusBar, ScrollView } from 'react-native'
import SafeAreaView from 'react-native-safe-area-view'
import { useFocusEffect } from '@react-navigation/native'

import Box from '../components/box'
import Text from '../components/text'
import Button from '../components/button'
import { Sound, Hand, Favorite, RotateCcw } from '../components/icons'
import ActionButton, { ActionButtonTitle } from '../components/action-button'
import DetailSummaryItem from '../components/detail-summary-item'

import theme from '../utils/theme'
import LoaderText from '../components/LoaderText'

function DetailView({ route }) {
  const keyword = route.params?.keyword
  // const keyword = 'milliyet'

  const [data, setData] = React.useState(null)
  const [error, setError] = React.useState(null)

  useFocusEffect(
    React.useCallback(() => {
      StatusBar.setBarStyle('dark-content')
    }, [])
  )

  const getDetailData = React.useCallback(async () => {
    setError(null)
    try {
      const response = await fetch(
        `https://sozluk.gov.tr/gts?ara=${encodeURIComponent(keyword)}`
      )
      if (!response.ok) {
        throw new Error(`Sunucu hatası: ${response.status}`)
      }
      const json = await response.json()
      if (!Array.isArray(json) || json.length === 0) {
        throw new Error(json?.error || 'Sonuç bulunamadı')
      }
      setData(json[0])
    } catch (e) {
      setError(e.message || 'Bir hata oluştu')
    }
  }, [keyword])

  React.useEffect(() => {
    getDetailData()
  }, [getDetailData])

  return (
    <Box as={SafeAreaView} bg="softRed" flex={1}>
      <Box as={ScrollView} p={16}>
        <Box>
          <Text fontSize={32} fontWeight="bold">
            {keyword}
          </Text>
          {data?.telaffuz || data?.lisan ? (
            <Text color="textLight" mt={6}>
              {data?.telaffuz && data?.telaffuz} {data?.lisan}
            </Text>
          ) : null}
        </Box>
        <Box flexDirection="row" mt={24}>
          <ActionButton disabled={!data}>
            <Sound width={24} height={24} color={theme.colors.textLight} />
          </ActionButton>
          <ActionButton disabled={!data} ml={12}>
            <Favorite width={24} height={24} color={theme.colors.textLight} />
          </ActionButton>
          <ActionButton disabled={!data} ml="auto">
            <Hand width={24} height={24} color={theme.colors.textLight} />
            <ActionButtonTitle>Türk İşaret Dili</ActionButtonTitle>
          </ActionButton>
        </Box>
        <Box mt={32}>
          {error ? (
            <Box alignItems="center" py={24}>
              <Text color="textLight">{error}</Text>
              <Button mt={16} onPress={getDetailData}>
                <RotateCcw width={16} height={16} color={theme.colors.red} />
                <Text ml={8} color="red" fontWeight="600">
                  Tekrar dene
                </Text>
              </Button>
            </Box>
          ) : data ? (
            (data.anlamlarListe || []).map(item => (
              <DetailSummaryItem
                key={item.anlam_sira}
                data={item}
                border={item.anlam_sira !== '1'}
              />
            ))
          ) : (
            [1, 2, 3].map(index => (
              <DetailSummaryItem key={index} border={index !== 1}>
                <LoaderText />
                <LoaderText width={200} mt={10} />
              </DetailSummaryItem>
            ))
          )}
        </Box>
      </Box>
    </Box>
  )
}

export default DetailView
