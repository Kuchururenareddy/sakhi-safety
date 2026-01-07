import { Ionicons } from '@expo/vector-icons';
import { updateProfile } from 'firebase/auth'; //
import { doc, updateDoc } from 'firebase/firestore'; //
import React, { useState } from 'react';
import { Alert, Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../firebaseConfig'; //

export default function Profile() {
  const user = auth.currentUser;
  const [name, setName] = useState(user?.displayName || '');
  const [mobile, setMobile] = useState(''); 
  const [dob, setDob] = useState('29-05-2006');

  const handleUpdate = async () => {
    try {
      if (user) {
        await updateProfile(user, { displayName: name }); //
        const userRef = doc(db, "users", user.uid);
        await updateDoc(userRef, { 
          fullName: name,
          mobileNumber: mobile,
          dateOfBirth: dob 
        });
        Alert.alert("Success", "Profile details updated!");
      }
    } catch (error) {
      Alert.alert("Error", "Could not update profile.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerBar}>
        <Ionicons name="menu" size={28} color="white" />
        <Text style={styles.headerTitle}>Welcome Back</Text>
        <Ionicons name="notifications" size={24} color="white" />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Image source={require('../assets/images/logo.png')} style={styles.logo} resizeMode="contain" />

        <View style={styles.form}>
          <Text style={styles.label}>NAME</Text>
          <TextInput style={styles.input} value={name} onChangeText={setName} />

          <Text style={styles.label}>Email</Text>
          <TextInput style={[styles.input, styles.disabled]} value={user?.email || ''} editable={false} />

          <Text style={styles.label}>Mobile No</Text>
          <TextInput style={styles.input} value={mobile} onChangeText={setMobile} keyboardType="phone-pad" placeholder="+91..." />

          <Text style={styles.label}>DOB</Text>
          <TextInput style={styles.input} value={dob} onChangeText={setDob} placeholder="DD-MM-YYYY" />
        </View>

        <TouchableOpacity style={styles.updateBtn} onPress={handleUpdate}>
          <Text style={styles.btnText}>UPDATE</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelBtn}>
          <Text style={styles.btnText}>CANCEL</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Incase of emergency, Dial 100.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  headerBar: { backgroundColor: '#2C3E50', height: 60, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15 },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  scroll: { padding: 25, alignItems: 'center' },
  logo: { width: 140, height: 70, marginBottom: 20 },
  form: { width: '100%' },
  label: { fontWeight: 'bold', fontSize: 13, marginBottom: 5, color: '#444' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 18, fontSize: 16 },
  disabled: { backgroundColor: '#f5f5f5', color: '#999' },
  updateBtn: { backgroundColor: '#2C3E50', width: '100%', padding: 16, borderRadius: 10, alignItems: 'center', marginBottom: 15 },
  cancelBtn: { backgroundColor: '#E74C3C', width: '100%', padding: 16, borderRadius: 10, alignItems: 'center' },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  footer: { marginTop: 40, backgroundColor: '#2C3E50', width: '120%', padding: 12, alignItems: 'center' },
  footerText: { color: 'white', fontSize: 13 }
});