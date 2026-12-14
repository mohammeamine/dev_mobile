// Shows the signed-in user's orders and lets them remove orders.
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../../context/AuthContext";
import {
  supprimerCommande,
  viderHistorique,
} from "../../redux/commandesSlice";
import type { AppDispatch, RootState } from "../../redux/store";

// Shows this user's orders and lets them remove them.
export default function Commandes() {
  const toutes = useSelector((state: RootState) => state.commandes.liste);
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useAuth();
  const mesCommandes = toutes.filter(
    (commande) => commande.login === user?.login
  );

  if (mesCommandes.length === 0) {
    return (
      <View style={styles.vide}>
        <Text style={styles.titre}>Aucune commande pour le moment</Text>
        <Text style={styles.date}>Passez une commande depuis l’onglet Panier.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={mesCommandes}
        keyExtractor={(commande) => String(commande.id)}
        contentContainerStyle={styles.liste}
        renderItem={({ item }) => (
          <View style={styles.carte}>
            <Text style={styles.titre}>Commande du {item.date}</Text>
            {item.articles.map((article, index) => (
              <Text key={`${article.id}-${index}`}>
                {article.nom} × {article.quantite} ={" "}
                {article.prix * article.quantite} MAD
              </Text>
            ))}
            <Text style={styles.total}>Total : {item.total} MAD</Text>
            <Pressable
              onPress={() => dispatch(supprimerCommande(item.id))}
              accessibilityRole="button"
              accessibilityLabel={`Supprimer la commande du ${item.date}`}
              hitSlop={8}
            >
              <Text style={styles.supprimer}>Supprimer cette commande</Text>
            </Pressable>
          </View>
        )}
      />
      <Pressable
        style={styles.bouton}
        onPress={() => {
          if (user?.login) {
            dispatch(viderHistorique(user.login));
          }
        }}
        accessibilityRole="button"
      >
        <Text style={styles.texteBouton}>Vider mon historique</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#F3F6FA",
  },
  liste: {
    paddingBottom: 8,
  },
  vide: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
    backgroundColor: "#F3F6FA",
  },
  carte: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 8,
    marginBottom: 12,
    gap: 4,
  },
  titre: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#172B4D",
    marginBottom: 4,
    textAlign: "center",
  },
  date: {
    color: "#475569",
    marginTop: 6,
    textAlign: "center",
  },
  total: {
    fontWeight: "bold",
    color: "#1D4ED8",
    marginTop: 6,
  },
  supprimer: {
    color: "#DC2626",
    marginTop: 8,
  },
  bouton: {
    backgroundColor: "#DC2626",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 5,
  },
  texteBouton: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
