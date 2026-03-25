'use client'
import React from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

// add other global things for state managment, like context providers, or if you're using something else as well
// (zustand, redux). For simplicity i RECOMMEND you use react's inbuilt context functionality. You can worry about these
 //other ones later. 


const queryClient = new QueryClient()
const AppProvider = ({children}: {children: React.ReactNode}) => {

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
    
  )
}

export default AppProvider