import React, { useState } from 'react'; // Added useState
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function HotelDashboard() {
  const router = useRouter();
  
  // For your demo: Change this to 'false' to show the "Pending" state
  // In the real app, this will come from your Django API
  const [isVerified, setIsVerified] = useState(false); 

  return (
    <View style={styles.container}>
      <Text style={styles.title}>LocoServe: Owner Panel</Text>
      
      {/* Dynamic Status Card */}
      <View style={[styles.card, { borderColor: isVerified ? '#4CAF50' : '#FFC107' }]}>
        <Text style={styles.cardTitle}>
          Kitchen Status: 
          <Text style={{ color: isVerified ? '#4CAF50' : '#FFC107' }}>
            {isVerified ? " Active" : " Pending Approval"}
          </Text>
        </Text>
        
        <Text style={styles.cardText}>
          {isVerified 
            ? "Your kitchen is live. Customers can now see your menu." 
            : "Your FSSAI details are under review by the LocoServe Admin."}
        </Text>
      </View>

      {/* Demo helper text */}
      {!isVerified && (
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Tip: Contact Admin to approve this kitchen.
          </Text>
        </View>
      )}

      {/* Action Buttons - Only show Menu if verified */}
      {isVerified && (
        <TouchableOpacity style={[styles.button, { backgroundColor: '#fff' }]}>
          <Text style={[styles.buttonText, { color: '#000' }]}>Manage Daily Menu</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity 
        style={styles.logoutButton}
        onPress={() => router.replace('/')} 
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 20, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 30, textAlign: 'center' },
  card: { width: '100%', backgroundColor: '#1a1a1a', padding: 20, borderRadius: 12, borderWidth: 1, marginBottom: 20 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
  cardText: { color: '#aaa', fontSize: 14, lineHeight: 20 },
  infoBox: { backgroundColor: '#333', padding: 10, borderRadius: 8, marginBottom: 20 },
  infoText: { color: '#FFC107', fontSize: 12, textAlign: 'center' },
  button: { padding: 15, borderRadius: 8, width: '100%', alignItems: 'center', marginBottom: 10 },
  logoutButton: { marginTop: 10, padding: 15, backgroundColor: '#ff4444', borderRadius: 8, width: '100%', alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});