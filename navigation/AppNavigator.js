import React from "react";
import { useSelector } from "react-redux";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

// Ekranlar
import HomePage from "../screens/HomePage";
import Kategories from "../screens/Kategories";
import Account from "../screens/Account";
import CartScreen from "../screens/CardScreen";
import KategoriesSec from "../screens/KategoriesSec";
import ProductDetail from "../screens/ProductDetail";
import ProductList from "../screens/ProductLists";
import Favoriler from "../screens/Favoriler";
import Login from "../screens/LoginPage";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomePage" component={HomePage} />
      <Stack.Screen name="ProductDetail" component={ProductDetail} />
    </Stack.Navigator>
  );
}

function KategoriesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Kategories" component={Kategories} />
      <Stack.Screen name="KategoriesSec" component={KategoriesSec} />
      <Stack.Screen name="ProductList" component={ProductList} />
      <Stack.Screen name="ProductDetail" component={ProductDetail} />
    </Stack.Navigator>
  );
}

function CartStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CartScreen" component={CartScreen} />
    </Stack.Navigator>
  );
}

function AccountStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Account" component={Account} />
    </Stack.Navigator>
  );
}

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === "HomeTab") iconName = focused ? "home" : "home-outline";
          else if (route.name === "KategorilerTab") iconName = focused ? "list" : "list-outline";
          else if (route.name === "AccountTab") iconName = focused ? "person" : "person-outline";
          else if (route.name === "Favoriler") iconName = focused ? "heart" : "heart-outline";
          else if (route.name === "CartTab") iconName = focused ? "basket" : "basket-outline";
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "red",
        tabBarInactiveTintColor: "grey",
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: "Home" }} />
      <Tab.Screen name="KategorilerTab" component={KategoriesStack} options={{ title: "Kategoriler" }} />
      <Tab.Screen name="CartTab" component={CartStack} options={{ title: "Sepetim" }} />
      <Tab.Screen name="AccountTab" component={AccountStack} options={{ title: "Account" }} />
      <Tab.Screen name="Favoriler" component={Favoriler} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { token } = useSelector((state) => state.authentication || {});

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!token ? (
        <Stack.Screen name="Login" component={Login} />  
      ) : (
        <Stack.Screen name="MainTabs" component={TabNavigator} />
      )}
    </Stack.Navigator>
  );
}