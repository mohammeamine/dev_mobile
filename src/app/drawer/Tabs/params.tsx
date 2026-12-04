import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../../../context/AuthContext";

export default function Parametres() {
  const { user, logout } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Paramètres</Text>
      <Text style={styles.label}>Nom : {user?.nom}</Text>
      <Text style={styles.label}>Login : {user?.login}</Text>

      <Pressable style={styles.bouton} onPress={logout}>
        <Text style={styles.texteBouton}>Se déconnecter</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6FA",
    padding: 20,
  },
  titre: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
  },
  bouton: {
    backgroundColor: "#DC2626",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  texteBouton: {
    color: "white",
    fontWeight: "bold",
  },
});