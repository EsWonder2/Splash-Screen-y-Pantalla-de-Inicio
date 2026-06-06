import { useState } from 'react';
import HomeScreen from '../screens/HomeScreen';
import SplashScreen from '../screens/SplashScreen';

export default function Index() {
  const [showHome, setShowHome] = useState(false);

  if (!showHome) {
    return <SplashScreen onFinish={() => setShowHome(true)} />;
  }

  return <HomeScreen />;
}