import { Ionicons } from '@expo/vector-icons';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { auth } from '../firebaseConfig';

export default function CustomDrawer(props: any) {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace('/login');
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <DrawerContentScrollView {...props}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <Ionicons name="person-circle" size={80} color="#D81B60" />
          <Text style={styles.userName}>{auth.currentUser?.displayName || 'User'}</Text>
        </View>

        {/* This renders the 'Home' (tabs) group automatically */}
        <DrawerItemList {...props} />

        {/* Your requested additional pages */}
        <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/profile')}>
          <Ionicons name="person-outline" size={22} color="#D81B60" />
          <Text style={styles.menuText}>Profile Update</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/monitoring')}>
          <Ionicons name="shield-checkmark-outline" size={22} color="#D81B60" />
          <Text style={styles.menuText}>Monitoring Services</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => router.push('/about')}>
          <Ionicons name="information-circle-outline" size={22} color="#D81B60" />
          <Text style={styles.menuText}>About Us</Text>
        </TouchableOpacity>
      </DrawerContentScrollView>

      {/* Fixed Logout at the bottom */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color="white" />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  profileHeader: { padding: 30, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#f4f4f4' },
  userName: { fontSize: 20, fontWeight: 'bold', color: '#D81B60', marginTop: 10 },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 15, paddingLeft: 20 },
  menuText: { fontSize: 16, marginLeft: 15, color: '#333' },
  logoutBtn: { backgroundColor: '#D81B60', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 15, margin: 20, borderRadius: 10 },
  logoutText: { color: 'white', fontWeight: 'bold', marginLeft: 10 }
});