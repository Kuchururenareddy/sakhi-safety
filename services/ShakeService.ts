import { Accelerometer } from 'expo-sensors';

export const startShakeDetection = (onShake: () => void) => {
  Accelerometer.setUpdateInterval(100);
  const THRESHOLD = 2.5;
  return Accelerometer.addListener(data => {
    const acceleration = Math.sqrt(data.x ** 2 + data.y ** 2 + data.z ** 2);
    if (acceleration > THRESHOLD) onShake();
  });
};