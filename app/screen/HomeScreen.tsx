import React from 'react';
import { View, Button, StyleSheet, Text } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/AppNavigator'; // ✅ sesuaikan path

// ✅ Definisikan tipe navigasi dan route
type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;
type HomeScreenRouteProp = RouteProp<RootStackParamList, 'Home'>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const route = useRoute<HomeScreenRouteProp>();
  const { token } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Button title="User List" onPress={() => navigation.navigate('UserList', { token })} />
      <View style={{ marginTop: 15 }} />
      <Button title="Product List" onPress={() => navigation.navigate('ProductList', { token })} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, marginBottom: 20 },
});

export default HomeScreen;
