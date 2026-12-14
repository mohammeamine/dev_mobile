// Shows account details and the signed-in user's order count.
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";
import { useAuth } from "../../../context/AuthContext";
import type { RootState } from "../../../redux/store";

// Shows the user's account details and order count.
export default function Parametres() {
  const { user, logout } = useAuth();
  const nbCommandes = useSelector((state: RootState) =>
    state.commandes.liste.filter((commande) => commande.login === user?.login)
      .length
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Paramètres</Text>
      <Text style={styles.label}>Nom : {user?.nom}</Text>
      <Text style={styles.label}>Login : {user?.login}</Text>
      <Text style={styles.label}>Commandes passées : {nbCommandes}</Text>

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