import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import React from "react";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { NavigationContainer } from "@react-navigation/native";

import AppNavigator from "./navigation/AppNavigator"
import { Provider } from "react-redux";
import { store } from "./redux/store";


import Cart from "./screens/CardScreen";

const Stack = createNativeStackNavigator();
const App = () => {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </Provider>
  );

  //<RootNavigation />;
};

export default App;

const styles = StyleSheet.create({});
