import { View, Text, StyleSheet } from "react-native";

export default function Explore() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧭 Explore</Text>
      <Text>Explora contenido aquí.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 16, backgroundColor: "#F5F6FB" },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 8 },
});
