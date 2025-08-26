import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import HomePage from '../screens/HomePage'
import Account from '../screens/Account'

const KullaniciStack = () => {
    const Stack=  createNativeStackNavigator()
  return (
   <Stack.Navigator>
    <Stack.Screen name='Home' component={HomePage}/>
    <Stack.Screen name='Account' component={Account}/>
   </Stack.Navigator>
  )
}

export default KullaniciStack

const styles = StyleSheet.create({})