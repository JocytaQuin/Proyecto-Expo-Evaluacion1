import { View, Text, StyleSheet } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Home</Text>
      <Text>Bienvenido/a. a mi App! Disfruta de la experiencia.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 16, backgroundColor: "#F5F6FB" },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 8 },
});
