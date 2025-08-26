import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import AuthStack from './AuthStack'
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import KullaniciStack from './KullaniciStack'
const Stack = createNativeStackNavigator();

const RootNavigation = () => {
    isAuth= false
  return (
    <Stack.Navigator>
        {
            !isAuth
            ? <AuthStack/>
            : <KullaniciStack/>
            
        }
    </Stack.Navigator>


  )
}

export default RootNavigation

const styles = StyleSheet.create({})