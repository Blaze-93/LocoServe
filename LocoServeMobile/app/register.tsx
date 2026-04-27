import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, Alert, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import Checkbox from 'expo-checkbox';

export default function RegisterScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Step 1: New state for the Role
  const [isHotelOwner, setIsHotelOwner] = useState(false); 
  const router = useRouter();

  const handleRegister = async () => {
    try {
      const response = await fetch('http://10.170.41.29:8000/api/register/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Step 2: Send the choice to Django
        body: JSON.stringify({ 
            username, 
            email, 
            password, 
            is_hotel_owner: isHotelOwner,
            is_customer: !isHotelOwner // If they aren't an owner, they're a customer
        }),
      });

      const data = await response.json();

      if (response.status === 201) {
        Alert.alert("Success", "Account created! Please login.");
        router.push('/'); 
      } else {
        Alert.alert("Error", data.error || "Registration failed");
      }
    } catch (error) {
      Alert.alert("Network Error", "Check if Django is running!");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      
      <TextInput placeholder="Username" style={styles.input} onChangeText={setUsername} />
      <TextInput placeholder="Email" style={styles.input} onChangeText={setEmail} keyboardType="email-address" />
      <TextInput placeholder="Password" style={styles.input} secureTextEntry onChangeText={setPassword} />

      {/* Step 3: The Toggle Switch UI */}
      <View style={styles.checkboxContainer}>
        <Checkbox
          style={styles.checkbox}
          value={isHotelOwner} // This stays the same
          onValueChange={setIsHotelOwner} // This stays the same
          color={isHotelOwner ? '#007AFF' : undefined}
        />
        <Text style={styles.label}>Register as a Hotel/Kitchen Owner?</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Register</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/')}>
        <Text style={styles.linkText}>Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 15, borderRadius: 8, marginBottom: 15 },
  button: { backgroundColor: '#007AFF', padding: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  linkText: { marginTop: 15, color: '#007AFF', textAlign: 'center' },

  // ADD THESE THREE BELOW TO FIX THE ERRORS:
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingLeft: 5,
  },
  checkbox: {
    marginRight: 10,
    borderRadius: 4,
  },
  label: {
    fontSize: 14,
    color: '#333',
  },
});