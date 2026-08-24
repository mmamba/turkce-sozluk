import React from 'react'

import Button from './button'
import Text from './text'

import theme from '../utils/theme'
import shadow from '../utils/shadow'

function ActionButton({ children, ...props }) {
  return (
    <Button
      style={shadow({ opacity: 0.16, radius: 4, offsetY: 2 })}
      minWidth="actionButton"
      height="actionButton"
      borderRadius="full"
      bg="white"
      px={8}
      {...props}
    >
      {children}
    </Button>
  )
}

export function ActionButtonIcon({ icon: Icon, ...props }) {
  return (
    <Icon width={24} height={24} color={theme.colors.textLight} {...props} />
  )
}

export function ActionButtonTitle({ children, ...props }) {
  return (
    <Text color="textLight" fontWeight="bold" ml={8} mr={8} {...props}>
      {children}
    </Text>
  )
}

export default ActionButton
