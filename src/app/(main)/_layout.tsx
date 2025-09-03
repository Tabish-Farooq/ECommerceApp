import { Stack } from 'expo-router'
import React from 'react'

const MainStack = () => {
  return (
    <Stack screenOptions={{headerShown:false}}>
        <Stack.Screen name='getStarted'/>
    </Stack>
  )
}

export default MainStack