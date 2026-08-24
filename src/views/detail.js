import * as React from 'react'
import { ScrollView } from 'react-native'
import SafeAreaView from 'react-native-safe-area-view'

import Box from '../components/box'
import Text from '../components/text'
import { Sound, Hand, Favorite } from '../components/icons'
import ActionButton, {
  ActionButtonIcon,
  ActionButtonTitle
} from '../components/action-button'
import DetailSummaryItem from '../components/detail-summary-item'

import { searchKeyword } from '../utils/api'
import useAsyncData from '../hooks/use-async-data'
import useStatusBarStyle from '../hooks/use-status-bar-style'
import LoaderLines from '../components/loader-lines'

function DetailView({ route }) {
  const keyword = route.params?.keyword

  useStatusBarStyle('dark-content')

  const data = useAsyncData(() => searchKeyword(keyword))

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
            <ActionButtonIcon icon={Sound} />
          </ActionButton>
          <ActionButton disabled={!data} ml={12}>
            <ActionButtonIcon icon={Favorite} />
          </ActionButton>
          <ActionButton disabled={!data} ml="auto">
            <ActionButtonIcon icon={Hand} />
            <ActionButtonTitle>Türk İşaret Dili</ActionButtonTitle>
          </ActionButton>
        </Box>
        <Box mt={32}>
          {data
            ? data.anlamlarListe.map(item => (
                <DetailSummaryItem
                  key={item.anlam_sira}
                  data={item}
                  border={item.anlam_sira !== '1'}
                />
              ))
            : [1, 2, 3].map(index => (
                <DetailSummaryItem key={index} border={index !== 1}>
                  <LoaderLines />
                </DetailSummaryItem>
              ))}
        </Box>
      </Box>
    </Box>
  )
}

export default DetailView
