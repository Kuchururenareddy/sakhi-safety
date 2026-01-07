import { Audio } from 'expo-av';
import * as SMS from 'expo-sms';
import * as TaskManager from 'expo-task-manager';
import { ref, set } from 'firebase/database';
import { auth, realDB } from '../firebaseConfig'; // Ensure realDB is exported in config

const LOCATION_TASK_NAME = 'background-location-task';

// Fix: Use async/await and correct type return
TaskManager.defineTask(LOCATION_TASK_NAME, async ({ data, error }: any) => {
  if (error) return;
  if (data) {
    const { locations } = data;
    const { latitude, longitude } = locations[0].coords;
    const user = auth.currentUser;

    if (user) {
      // Fix: Use realDB (Realtime DB), not Firestore
      await set(ref(realDB, `locations/${user.uid}`), {
        latitude,
        longitude,
        timestamp: Date.now(),
      });
    }
  }
});

export const triggerAutomatedSOS = async (lat: number, lng: number) => {
  // Fix: Standard Expo SMS (Direct SMS requires native modules not in Expo Go)
  await SMS.sendSMSAsync(
    ['99XXXXXXXX'], 
    `EMERGENCY! My location: https://www.google.com/maps?q=${lat},${lng}`
  );
  
  // Fix: Audio Recording Presets path
  await Audio.setAudioModeAsync({ allowsRecordingIOS: true, staysActiveInBackground: true });
  const { recording } = await Audio.Recording.createAsync(
      Audio.RecordingOptionsPresets.HIGH_QUALITY // Corrected Preset Path
  );
};