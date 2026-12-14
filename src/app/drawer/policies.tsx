import { StyleSheet, Text, View } from "react-native";

export default function PoliciesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Policies</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F3F6FA",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
});