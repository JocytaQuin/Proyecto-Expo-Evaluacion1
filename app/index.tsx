import { useState } from "react";
import { Alert, Platform, View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { router, Stack } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const palette = {
  bg: "#F5F6FB",
  card: "#FFFFFF",
  border: "#E9EAF2",
  text: "#1F2937",
  muted: "#9CA3AF",
  primary: "#0A7EA4",
  primarySoft: "#E5F4F8",
};

const showMessage = (title: string, message?: string) => {
  if (Platform.OS === "web") {
    window.alert(message ? `${title}\n${message}` : title);
  } else {
    Alert.alert(title, message);
  }
};

export default function WelcomeLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onLogin = () => {
    if (password !== "1234") {
      showMessage("Contraseña incorrecta", "Intenta nuevamente.");
      return;
    }
    router.replace({ pathname: "/(tabs)/perfil", params: { email } });
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: "Bienvenido a mi App",
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: palette.primary },
          headerTintColor: "#fff",
        }}
      />

      <View style={[styles.container, { backgroundColor: palette.bg }]}>
        <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.border }]}>
          <View style={[styles.logoCircle, { backgroundColor: palette.primarySoft, borderColor: palette.border }]}>
            <Ionicons name="person-circle" size={56} color={palette.primary} />
          </View>

          <Text style={[styles.title, { color: palette.text }]}>Inicia sesión</Text>

          <TextInput
            placeholder="Email"
            placeholderTextColor={palette.muted}
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            style={[styles.input, { borderColor: palette.border }]}
          />

          <TextInput
            placeholder="Password"
            placeholderTextColor={palette.muted}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={[styles.input, { borderColor: palette.border, marginTop: 10 }]}
          />

          <Pressable onPress={onLogin} style={[styles.button, { backgroundColor: palette.primary }]}>
            <Ionicons name="log-in-outline" size={18} color="#fff" style={{ marginRight: 6 }} />
            <Text style={styles.buttonText}>Ingresar</Text>
          </Pressable>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", paddingHorizontal: 24 },
  card: {
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  logoCircle: {
    width: 78,
    height: 78,
    borderRadius: 999,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    marginBottom: 8,
  },
  title: { textAlign: "center", fontSize: 20, fontWeight: "700", marginBottom: 14 },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: "#FFF",
  },
  button: {
    marginTop: 14,
    height: 46,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
