import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Kategories from '../screens/Kategories'
import KategoriesSec from '../screens/KategoriesSec'
import ProductDetailScreen from '../screens/ProductDetail'
import ProductLists from '../screens/ProductLists'
import Product from '../components/Product'

const Stack=  createNativeStackNavigator()

const ProductStack = () => {
  
  return (
    <Stack.Navigator>
        <Stack.Screen name='Kategories' component={Kategories}/>
        <Stack.Screen name='KategoriesSec' component={KategoriesSec}/>
        <Stack.Screen name='ProductDetailScreen' component={ProductDetailScreen}/>
        <Stack.Screen name='ProductLists' component={ProductLists}/>
        
        
    </Stack.Navigator>
  )
}

export default ProductStack

const styles = StyleSheet.create({})