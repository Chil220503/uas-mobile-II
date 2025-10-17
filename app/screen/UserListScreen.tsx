import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, Image, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';

export default function UserListScreen() {
  const route = useRoute();
  const { token } = route.params as { token: string };
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3000/users', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(err => console.error('Error:', err));
  }, []);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" />;

  if (!user) return <Text>Data pengguna tidak ditemukan.</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profil Pengguna</Text>
      <Image source={{ uri: user.photo }} style={styles.photo} />
      <Text style={styles.label}>Nama: {user.name}</Text>
      <Text style={styles.label}>Email: {user.email}</Text>
      <Text style={styles.label}>No. HP: {user.mobile_phone}</Text>
      <Text style={styles.label}>Jenis Kelamin: {user.gender}</Text>
      <Text style={styles.label}>Tempat Lahir: {user.birthplace}</Text>
      <Text style={styles.label}>Tanggal Lahir: {user.birthdate}</Text>
      <Text style={styles.label}>Alamat: {user.address}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  photo: { width: 150, height: 150, borderRadius: 75, marginBottom: 20 },
  label: { fontSize: 16, marginBottom: 8 },
});
