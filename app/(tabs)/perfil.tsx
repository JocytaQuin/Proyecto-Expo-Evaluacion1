import { View, Text, StyleSheet, Pressable, Alert, Platform } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";


const showMessage = (title: string, message?: string) => {
  if (Platform.OS === "web") {
    window.alert(message ? `${title}\n${message}` : title);
  } else {
    Alert.alert(title, message);
  }
};

export default function Perfil() {
  const { email } = useLocalSearchParams<{ email?: string }>();

  const handleLogout = () => {
    // Mostrar mensaje
    showMessage("Hasta pronto 👋", "Tu sesión se ha cerrado correctamente.");
    
    setTimeout(() => router.replace("/"), 80);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👤 Perfil</Text>
      <Text style={styles.label}>Email ingresado:</Text>
      <Text style={styles.email}>{email ?? "—"}</Text>

      <Pressable style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={18} color="#fff" style={{ marginRight: 6 }} />
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 16, backgroundColor: "#F5F6FB" },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 12 },
  label: { color: "#6B7280" },
  email: { marginTop: 6, fontSize: 16, fontWeight: "600", marginBottom: 20 },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0A7EA4",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  logoutText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
