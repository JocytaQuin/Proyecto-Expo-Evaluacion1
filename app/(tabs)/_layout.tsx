import { Tabs, Stack } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const palette = {
  primary: "#0A7EA4",
  inactive: "#9CA3AF",
  barBg: "#FFFFFF",
  border: "#E9EAF2",
};

export default function TabsLayout() {
  return (
    <>
      
      <Stack.Screen options={{ headerShown: false }} />

      <Tabs
        screenOptions={{
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: palette.primary },
          headerTintColor: "#fff",
          tabBarActiveTintColor: palette.primary,
          tabBarInactiveTintColor: palette.inactive,
          tabBarStyle: {
            backgroundColor: palette.barBg,
            borderTopColor: palette.border,
            height: 58,
          },
          tabBarLabelStyle: { fontSize: 12, marginBottom: 6 },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            tabBarLabel: "home",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home-outline" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="perfil"
          options={{
            title: "Perfil",
            tabBarLabel: "perfil",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person-outline" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="explore"
          options={{
            title: "Explore",
            tabBarLabel: "explore",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="compass-outline" color={color} size={size} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}
