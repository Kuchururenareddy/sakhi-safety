import { Magnetometer } from 'expo-sensors';
import { useEffect, useState } from 'react';

export const useSpyCameraDetector = () => {
  const [magnitude, setMagnitude] = useState(0);
  const [isThreat, setIsThreat] = useState(false);

  useEffect(() => {
    Magnetometer.setUpdateInterval(100); // Fast sampling
    const subscription = Magnetometer.addListener(data => {
      const { x, y, z } = data;
      // Calculate total magnetic field strength (resultant vector)
      const totalField = Math.sqrt(x**2 + y**2 + z**2);
      setMagnitude(totalField);

      // Threshold for hidden electronics is usually > 100 microTesla
      if (totalField > 100) {
        setIsThreat(true);
      } else {
        setIsThreat(false);
      }
    });

    return () => subscription.remove();
  }, []);

  return { magnitude, isThreat };
};