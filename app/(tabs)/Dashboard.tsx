import React from 'react';
import { View, Text, Button } from 'react-native';
import { Link } from 'expo-router';

export default function Dashboard() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Dashboard</Text>
      <Link href="/modal">
        <Text style={{ color: 'blue', marginTop: 10 }}>Abrir Modal</Text>
      </Link>
    </View>
  );
}
