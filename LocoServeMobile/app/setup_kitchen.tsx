import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import { useRouter } from 'expo-router';

export default function SetupKitchen() {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [fssai, setFssai] = useState('');
  const router = useRouter();

  const handleSave = async () => {
    // For the demo, we'll assume you have the user ID saved or passed here
    const response = await fetch('http://10.170.41.29:8000/api/setup-kitchen/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        hotel_name: name,
        address: address,
        fssai_number: fssai,
        user_id: 1, // TEMPORARY: Replace with actual logged-in user ID later
      }),
    });

    if (response.ok) {
      Alert.alert("Success", "Kitchen profile created! Awaiting Admin Approval.");
      router.replace('/hotel_dashboard');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Set Up Your Kitchen</Text>
      <TextInput placeholder="Kitchen Name" style={styles.input} onChangeText={setName} />
      <TextInput placeholder="Full Address" style={styles.input} onChangeText={setAddress} multiline />
      <TextInput placeholder="FSSAI License Number" style={styles.input} onChangeText={setFssai} keyboardType="numeric" />
      
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Finish Setup</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#000', justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 20 },
  input: { backgroundColor: '#1a1a1a', color: '#fff', padding: 15, borderRadius: 8, marginBottom: 15 },
  button: { backgroundColor: '#fff', padding: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { fontWeight: 'bold' }
});