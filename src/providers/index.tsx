import React from 'react'

import { ConsentProvider } from '@/consent/ConsentProvider'
import { HeaderThemeProvider } from './HeaderTheme'

export const Providers: React.FC<{
  children: React.ReactNode
}> = ({ children }) => {
  return (
    <ConsentProvider>
      <HeaderThemeProvider>{children}</HeaderThemeProvider>
    </ConsentProvider>
  )
}
