import { Stack } from 'expo-router'
import React from 'react'

const AuthStack = () => {
  return (
    <Stack screenOptions={{headerShown:false}}>
     <Stack.Screen name="onboardOne"/>
     <Stack.Screen name='onboardSecond'/>
     <Stack.Screen name='onboardThird'/>
     <Stack.Screen name='signIn'/>
     <Stack.Screen name='signUp'/>
     <Stack.Screen name='forgetPassword'/>
    </Stack>
  )
}

export default AuthStack