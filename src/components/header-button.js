import React from 'react'

import Button from './button'

import theme from '../utils/theme'

export default function HeaderButton({ icon: Icon, ...props }) {
  return (
    <Button px={20} height="100%" {...props}>
      <Icon color={theme.colors.textDark} />
    </Button>
  )
}
