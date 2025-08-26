import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


import LoginPage from '../screens/LoginPage';
import SignIn from '../screens/SignIn';


import Kategories from '../screens/Kategories';
import KategoriesSec from '../screens/KategoriesSec';
import ProductDetailScreen from '../screens/ProductDetail';
import ProductLists from '../screens/ProductLists';
import HomePage from '../screens/HomePage';


const Stack = createNativeStackNavigator();


export default function AppNavigator() {
  const isAuth = false; 

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuth ? (
        <>
        <Stack.Screen name='Home' component={HomePage}/>
          <Stack.Screen name="Kategories" component={Kategories} />
          <Stack.Screen name="KategoriesSec" component={KategoriesSec} />
          <Stack.Screen name="ProductDetailScreen" component={ProductDetailScreen} />
          <Stack.Screen name="ProductLists" component={ProductLists} />
        </>
      ) : (
        <>
          <Stack.Screen name="LoginPage" component={LoginPage} />
          <Stack.Screen name="SignIn" component={SignIn} />
        </>
      )}
    </Stack.Navigator>
  );
}