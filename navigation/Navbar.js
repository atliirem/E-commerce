// navigation/Navbar.js
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomePage from "../screens/HomePage";
import Kategories from "../screens/Kategories";
import Account from "../screens/Account";
import CartScreen from "../screens/CardScreen";
import Favoriler from "../screens/Favoriler";

const Tab = createBottomTabNavigator();

export default function Navbar() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Kategoriler") {
            iconName = focused ? "list" : "list-outline";
          } else if (route.name === "Account") {
            iconName = focused ? "person" : "person-outline";
          } else if (route.name === "Sepetim") {
            iconName = focused ? "basket" : "basket-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "red",
        tabBarInactiveTintColor: "grey",
      })}
    >
      <Tab.Screen name="Home" component={HomePage} />
      <Tab.Screen name="Kategoriler" component={Kategories} />
      <Tab.Screen name="Account" component={Account} />
      <Tab.Screen name="Sepetim" component={CartScreen} />
      <Tab.Screen name="Favorilerim" component={Favoriler}/>
    </Tab.Navigator>
  );
}
