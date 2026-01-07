import { Magnetometer } from 'expo-sensors'; //
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Detector() {
  const [magnitude, setMagnitude] = useState(0);

  useEffect(() => {
    const sub = Magnetometer.addListener(data => {
      const mag = Math.sqrt(data.x**2 + data.y**2 + data.z**2);
      setMagnitude(mag);
    });
    return () => sub.remove();
  }, []);

  const isSuspicious = magnitude > 85;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hidden Camera Detector</Text>
      <View style={[styles.gauge, isSuspicious && styles.gaugeAlert]}>
        <Text style={styles.magText}>{Math.round(magnitude)}</Text>
        <Text style={styles.unit}>µT</Text>
      </View>
      {isSuspicious && (
        <View style={styles.alertCard}>
          <Text style={styles.alertText}>🚨 SUSPICIOUS! Check this area</Text>
        </View>
      )}
      <Text style={styles.hint}>Move top edge near suspicious objects.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF0F5', justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#D81B60', marginBottom: 40 },
  gauge: { width: 200, height: 200, borderRadius: 100, backgroundColor: '#FF80AB', justifyContent: 'center', alignItems: 'center', borderWidth: 10, borderColor: 'white' },
  gaugeAlert: { backgroundColor: '#D81B60' },
  magText: { fontSize: 50, color: 'white', fontWeight: 'bold' },
  unit: { color: 'white' },
  alertCard: { backgroundColor: 'white', padding: 15, borderRadius: 30, marginTop: 30 },
  alertText: { color: 'red', fontWeight: 'bold' },
  hint: { marginTop: 20, color: '#D81B60', textAlign: 'center', paddingHorizontal: 40 }
});