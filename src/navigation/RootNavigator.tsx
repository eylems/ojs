import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import AllProductsScreen from "./AllProductsScreen";
import HomeScreen from "./HomeScreen";
import LoginScreen from "./LoginScreen";
import RegisterScreen from "./RegisterScreen";
import SearchScreen from "./SearchScreen";

const Stack = createNativeStackNavigator();
console.log("HomeScreen import:", HomeScreen);
console.log("HomeScreen type:", typeof HomeScreen);
export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen 
        name="Login" 
        component={LoginScreen} 
      />
      <Stack.Screen 
        name="Register" 
        component={RegisterScreen} 
      />
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
      />
      <Stack.Screen
        name="SearchScreen"
        component={SearchScreen}
      />
      <Stack.Screen
        name="AllProductsScreen"
        component={AllProductsScreen}
      />
    </Stack.Navigator>
  );
}
