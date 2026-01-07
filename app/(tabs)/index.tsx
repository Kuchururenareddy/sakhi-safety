import * as Location from 'expo-location';
import { onValue, ref } from 'firebase/database';
import React, { useEffect, useRef, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { realDB } from '../../firebaseConfig';
import { triggerAutomatedSOS } from '../../services/EmergencyService';
import { useSpyCameraDetector } from '../../services/MagnetometerService';

const LOCATION_TASK_NAME = 'background-location-task';

export default function Home() {
  const [isInvisibleMode, setIsInvisibleMode] = useState(false);
  const [isCounting, setIsCounting] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [contacts, setContacts] = useState<any[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const { magnitude, isThreat } = useSpyCameraDetector();

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestBackgroundPermissionsAsync();
      if (status === 'granted') {
        await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
          accuracy: Location.Accuracy.High,
          timeInterval: 10000,
          foregroundService: {
            notificationTitle: "Sakhi Safety Active",
            notificationBody: "Protecting you in the background",
          }
        });
      }

      onValue(ref(realDB, 'locations/'), (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const list = Object.keys(data).map(key => ({ id: key, ...data[key] }));
          setContacts(list);
        }
      });
    })();
  }, []);

  useEffect(() => {
    if (isCounting && countdown > 0) {
      timerRef.current = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0) {
      handleFinalSOS();
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current!); };
  }, [isCounting, countdown]);

  const handleFinalSOS = async () => {
    setIsCounting(false);
    const loc = await Location.getCurrentPositionAsync({});
    await triggerAutomatedSOS(loc.coords.latitude, loc.coords.longitude);
  };

  // Feature 8: Invisible Mode UI
  if (isInvisibleMode) {
    return (
      <SafeAreaView style={styles.wellnessContainer}>
        <Text style={styles.wellnessTitle}>Daily Wellness Tracker</Text>
        <View style={styles.dummyCard}><Text>Steps today: 4,120</Text></View>
        <TouchableOpacity style={styles.secretButton} onLongPress={() => setIsInvisibleMode(false)}>
          <Text style={{color: '#ddd'}}>App Version 1.0.4</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <MapView style={styles.map}>
        {contacts.map((c) => (
          <Marker key={c.id} coordinate={{latitude: c.latitude, longitude: c.longitude}} title="Contact" />
        ))}
      </MapView>
      
      {isThreat && (
        <View style={styles.spyAlert}><Text style={styles.spyText}>SUSPICIOUS LENS: {magnitude.toFixed(1)}μT</Text></View>
      )}

      <View style={styles.overlay}>
        {!isCounting ? (
          <>
            <TouchableOpacity style={styles.sosButton} onPress={() => setIsCounting(true)}>
              <Text style={styles.sosText}>SOS</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.ghostButton} onPress={() => setIsInvisibleMode(true)}>
              <Text style={styles.ghostText}>Stealth Mode</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.countdownBox}><Text style={styles.timer}>{countdown}</Text></View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width: '100%', height: '100%' },
  overlay: { position: 'absolute', bottom: 50, width: '100%', alignItems: 'center' },
  sosButton: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#D81B60', justifyContent: 'center', alignItems: 'center', elevation: 5 },
  sosText: { color: 'white', fontWeight: 'bold' },
  countdownBox: { backgroundColor: 'white', padding: 40, borderRadius: 20 },
  timer: { fontSize: 60, color: '#D81B60', fontWeight: 'bold' },
  spyAlert: { position: 'absolute', top: 50, alignSelf: 'center', backgroundColor: 'red', padding: 10, borderRadius: 10 },
  spyText: { color: 'white', fontWeight: 'bold' },
  wellnessContainer: { flex: 1, backgroundColor: '#f9f9f9', padding: 20 },
  wellnessTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  dummyCard: { backgroundColor: 'white', padding: 20, borderRadius: 10, marginBottom: 15 },
  secretButton: { position: 'absolute', bottom: 20, alignSelf: 'center' },
  ghostButton: { marginTop: 20, padding: 10 },
  ghostText: { color: '#888', fontSize: 12 }
});