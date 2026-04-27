// import { Image } from 'expo-image';
// import { Platform, StyleSheet } from 'react-native';
//
// import { HelloWave } from '@/components/hello-wave';
// import ParallaxScrollView from '@/components/parallax-scroll-view';
// import { ThemedText } from '@/components/themed-text';
// import { ThemedView } from '@/components/themed-view';
// import { Link } from 'expo-router';
//
// export default function HomeScreen() {
//   return (
//     <ParallaxScrollView
//       headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
//       headerImage={
//         <Image
//           source={require('@/assets/images/partial-react-logo.png')}
//           style={styles.reactLogo}
//         />
//       }>
//       <ThemedView style={styles.titleContainer}>
//         <ThemedText type="title">Welcome!</ThemedText>
//         <HelloWave />
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <ThemedText type="subtitle">Step 1: Try it</ThemedText>
//         <ThemedText>
//           Edit <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> to see changes.
//           Press{' '}
//           <ThemedText type="defaultSemiBold">
//             {Platform.select({
//               ios: 'cmd + d',
//               android: 'cmd + m',
//               web: 'F12',
//             })}
//           </ThemedText>{' '}
//           to open developer tools.
//         </ThemedText>
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <Link href="/modal">
//           <Link.Trigger>
//             <ThemedText type="subtitle">Step 2: Explore</ThemedText>
//           </Link.Trigger>
//           <Link.Preview />
//           <Link.Menu>
//             <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
//             <Link.MenuAction
//               title="Share"
//               icon="square.and.arrow.up"
//               onPress={() => alert('Share pressed')}
//             />
//             <Link.Menu title="More" icon="ellipsis">
//               <Link.MenuAction
//                 title="Delete"
//                 icon="trash"
//                 destructive
//                 onPress={() => alert('Delete pressed')}
//               />
//             </Link.Menu>
//           </Link.Menu>
//         </Link>
//
//         <ThemedText>
//           {`Tap the Explore tab to learn more about what's included in this starter app.`}
//         </ThemedText>
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
//         <ThemedText>
//           {`When you're ready, run `}
//           <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> to get a fresh{' '}
//           <ThemedText type="defaultSemiBold">app</ThemedText> directory. This will move the current{' '}
//           <ThemedText type="defaultSemiBold">app</ThemedText> to{' '}
//           <ThemedText type="defaultSemiBold">app-example</ThemedText>.
//         </ThemedText>
//       </ThemedView>
//     </ParallaxScrollView>
//   );
// }
//
// const styles = StyleSheet.create({
//   titleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   stepContainer: {
//     gap: 8,
//     marginBottom: 8,
//   },
//   reactLogo: {
//     height: 178,
//     width: 290,
//     bottom: 0,
//     left: 0,
//     position: 'absolute',
//   },
// });


// import { useRouter } from 'expo-router';
// import React, { useState } from 'react';
// import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';

// export default function LoginScreen() {
//   const router = useRouter();
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');

//   // Function to handle backend authentication
// const handleLogin = async () => {
//     if (!username || !password) {
//       Alert.alert("Error", "Please fill in all fields");
//       return;
//     }

//     try {
//       const response = await fetch('http://10.170.41.29:8000/api/login/', {
//         method: 'POST',
//         headers: {
//           'Accept': 'application/json',
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           username: username,
//           password: password,
//         }),
//       });

//       const data = await response.json();


      
//       if (response.ok) {
//         // Option A: Keep the alert, then navigate when user clicks "OK"
//         Alert.alert("Success", "Welcome to LocoServe", [
//           { text: "OK", onPress: () => router.replace('/(tabs)') }
//         ]);

//         // Option B: Skip the alert and go straight to the Dashboard
//         // router.replace('/(tabs)'); 
//       } else {
//         Alert.alert("Login Failed", data.message || "Invalid credentials");
//       }
//     } catch (error) {
//       // If it fails, we want to see the EXACT text in the console
//       console.log("FETCH ERROR:", error);
//       Alert.alert("Connection Error", "The app cannot reach the server.");
//     }
//   };

//   export default function Dashboard() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>LocoServe Dashboard</Text>
//       <View style={styles.separator} />
//       <Text style={styles.subtitle}>Welcome, User! Kitchens near Nigdi, Pune will appear here.</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
//   title: { fontSize: 24, fontWeight: 'bold' },
//   separator: { marginVertical: 20, height: 1, width: '80%', backgroundColor: '#eee' },
//   subtitle: { fontSize: 16, color: '#666', textAlign: 'center', paddingHorizontal: 20 },
// });

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>LocoServe</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Username"
//         placeholderTextColor="#888"
//         value={username}
//         onChangeText={setUsername}
//         autoCapitalize="none"
//       />

//       <TextInput
//         style={styles.input}
//         placeholder="Password"
//         placeholderTextColor="#888"
//         secureTextEntry={true}
//         value={password}
//         onChangeText={setPassword}
//       />

//       <TouchableOpacity style={styles.button} onPress={handleLogin}>
//         <Text style={styles.buttonText}>LOGIN</Text>
//       </TouchableOpacity>
//       <TouchableOpacity onPress={() => router.push('/register')}>
//         <Text style={{ marginTop: 15, color: '#007AFF', textAlign: 'center' }}>Don't have an account? Register</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#000',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 20,
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: '#fff',
//     marginBottom: 40,
//   },
//   input: {
//     width: '100%',
//     height: 50,
//     backgroundColor: '#1a1a1a',
//     borderRadius: 8,
//     paddingHorizontal: 15,
//     color: '#fff',
//     marginBottom: 20,
//     borderWidth: 1,
//     borderColor: '#333',
//   },
//   button: {
//     width: '100%',
//     height: 50,
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: 10,
//   },
//   buttonText: {
//     color: '#000',
//     fontWeight: 'bold',
//     fontSize: 16,
//   },
// });

import { StyleSheet, Text, View } from 'react-native';

export default function Dashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>LocoServe Dashboard</Text>
      <View style={styles.separator} />
      <Text style={styles.subtitle}>Welcome! Kitchens will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#000' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  separator: { marginVertical: 20, height: 1, width: '80%', backgroundColor: '#333' },
  subtitle: { fontSize: 16, color: '#888', textAlign: 'center' },
});