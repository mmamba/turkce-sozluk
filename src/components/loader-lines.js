import React from 'react'

import Box from './box'
import LoaderText from './LoaderText'

export default function LoaderLines({ ...props }) {
  return (
    <Box {...props}>
      <LoaderText />
      <LoaderText width={200} mt={10} />
    </Box>
  )
}
