import { Ionicons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'
import { Colors } from '../../constants/Colors';

export default function Tablayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor:Colors.PRIMARY,
     tabBarInactiveTintColor:Colors.dark.text,
     tabBarStyle:{backgroundColor: Colors.SECONDARY
     },
     tabBarLabelStyle: {fontSize: 12 , fontWeight: "bold"}
     }}>
      <Tabs.Screen
        name='home'
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name='history'
        options={{
          title: 'History',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="time" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name='profile'
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
