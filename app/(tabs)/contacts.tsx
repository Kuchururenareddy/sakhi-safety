import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ContactsScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [contacts, setContacts] = useState<{ name: string; phone: string }[]>([]);

  // Load contacts when the screen opens
  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      const savedContacts = await AsyncStorage.getItem('emergency_contacts');
      if (savedContacts) {
        setContacts(JSON.parse(savedContacts));
      }
    } catch (error) {
      console.error("Failed to load contacts", error);
    }
  };

  const addContact = async () => {
    if (!name || !phone) {
      Alert.alert("Error", "Please enter both name and phone number");
      return;
    }

    const newContacts = [...contacts, { name, phone }];
    setContacts(newContacts);
    await AsyncStorage.setItem('emergency_contacts', JSON.stringify(newContacts));
    setName('');
    setPhone('');
    Alert.alert("Success", "Contact added successfully");
  };

  const deleteContact = async (index: number) => {
    const updatedContacts = contacts.filter((_, i) => i !== index);
    setContacts(updatedContacts);
    await AsyncStorage.setItem('emergency_contacts', JSON.stringify(updatedContacts));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Emergency Contacts</Text>
      
      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.input} 
          placeholder="Contact Name" 
          value={name} 
          onChangeText={setName} 
        />
        <TextInput 
          style={styles.input} 
          placeholder="Phone Number" 
          keyboardType="phone-pad"
          value={phone} 
          onChangeText={setPhone} 
        />
        <TouchableOpacity style={styles.addButton} onPress={addContact}>
          <Text style={styles.buttonText}>ADD CONTACT</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={contacts}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.contactItem}>
            <View>
              <Text style={styles.contactName}>{item.name}</Text>
              <Text style={styles.contactPhone}>{item.phone}</Text>
            </View>
            <TouchableOpacity onPress={() => deleteContact(index)}>
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: 'bold', color: '#D81B60', marginBottom: 20, marginTop: 40 },
  inputContainer: { marginBottom: 30 },
  input: { borderBottomWidth: 1, borderBottomColor: '#ccc', marginBottom: 15, padding: 8, fontSize: 16 },
  addButton: { backgroundColor: '#D81B60', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  contactItem: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee' 
  },
  contactName: { fontSize: 18, fontWeight: 'bold' },
  contactPhone: { fontSize: 16, color: '#666' },
  deleteText: { color: 'red', fontWeight: 'bold' }
});