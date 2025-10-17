// AppNavigator.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../app/screen/LoginScreen';
import HomeScreen from '../app/screen/HomeScreen';
import UserListScreen from '../app/screen/UserListScreen';
import ProductListScreen from '../app/screen/ProductListScreen';

// 💡 Tambahkan ini:
export type RootStackParamList = {
  Login: undefined;
  Home: { token: string };
  UserList: { token: string };
  ProductList: { token: string };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="UserList" component={UserListScreen} />
        <Stack.Screen name="ProductList" component={ProductListScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
