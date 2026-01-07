import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import CustomDrawer from '../components/CustomDrawer'; // Ensure this file exists

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer 
        drawerContent={(props) => <CustomDrawer {...props} />}
        screenOptions={{
          headerShown: true,
          headerTitle: "Sakhi",
          headerTintColor: '#D81B60',
        }}
      >
        {/* We keep (tabs) but change its label to 'Home' for the user */}
        <Drawer.Screen 
          name="(tabs)" 
          options={{ drawerLabel: 'Home', title: 'Home' }} 
        />
        {/* Hide these technical screens from the sidebar */}
        <Drawer.Screen name="login" options={{ drawerItemStyle: { display: 'none' } }} />
        <Drawer.Screen name="signup" options={{ drawerItemStyle: { display: 'none' } }} />
        <Drawer.Screen name="profile" options={{ drawerItemStyle: { display: 'none' } }} />
        <Drawer.Screen name="monitoring" options={{ drawerItemStyle: { display: 'none' } }} />
        <Drawer.Screen name="about" options={{ drawerItemStyle: { display: 'none' } }} />
      </Drawer>
    </GestureHandlerRootView>
  );
}