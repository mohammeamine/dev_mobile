import { StyleSheet, Text, View } from "react-native";

export default function OptionsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Options</Text>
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