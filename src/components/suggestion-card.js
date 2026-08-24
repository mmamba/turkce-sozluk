import React from 'react'

import Text from './text'
import Box from './box'
import { CardContainer, CardSummary, CardTitle } from './card'
import LoaderLines from './loader-lines'

function SuggestionCard({ title, onPress, data, ...props }) {
  return (
    <Box {...props}>
      <Text color="textLight">{title}</Text>

      <CardContainer mt={10} onPress={onPress}>
        {data ? (
          <>
            <CardTitle>{data.madde}</CardTitle>
            <CardSummary>{data.anlam}</CardSummary>
          </>
        ) : (
          <LoaderLines />
        )}
      </CardContainer>
    </Box>
  )
}

export default SuggestionCard
