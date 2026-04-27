import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';

export default function LoginScreen() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
    try {
      const response = await fetch('http://10.170.41.29:8000/api/login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert("Success", "Welcome to LocoServe", [
          { 
            text: "OK", 
            onPress: () => {
              // Redirect logic based on the role Django sends back
              if (data.is_hotel_owner) {
                router.replace('/hotel_dashboard'); 
              } else {
                router.replace('/(tabs)'); 
              }
            } 
          }
        ]);
      } else {
        Alert.alert("Login Failed", data.message || "Invalid credentials");
      }
    } catch (error) {
      Alert.alert("Connection Error", "Check your IP and Django server.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>LocoServe</Text>
      
      <TextInput 
        style={styles.input} 
        placeholder="Username" 
        value={username} 
        onChangeText={setUsername} 
        autoCapitalize="none" 
        placeholderTextColor="#888" 
      />
      
      <TextInput 
        style={styles.input} 
        placeholder="Password" 
        value={password} 
        onChangeText={setPassword} 
        secureTextEntry 
        placeholderTextColor="#888" 
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>LOGIN</Text>
      </TouchableOpacity>

      {/* THIS IS THE MISSING PART: */}
      <TouchableOpacity onPress={() => router.push('/register')}>
        <Text style={{ marginTop: 20, color: '#007AFF', textAlign: 'center' }}>
          Don't have an account? Register
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 40 },
  input: { width: '100%', height: 50, backgroundColor: '#1a1a1a', borderRadius: 8, paddingHorizontal: 15, color: '#fff', marginBottom: 20, borderWidth: 1, borderColor: '#333' },
  button: { width: '100%', height: 50, backgroundColor: '#fff', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  linkText: { marginTop: 20, color: '#007AFF', textAlign: 'center' }
});