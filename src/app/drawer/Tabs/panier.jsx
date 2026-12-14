// Shows the cart and saves a copy of it as an order at checkout.
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useDispatch } from "react-redux";
import { useAuth } from "../../../context/AuthContext";
import { ajouterCommande } from "../../../redux/commandesSlice";
import { usePanier } from "../../../store/panierStore";

// Shows the cart and its checkout controls.
export default function Panier() {
  const dispatch = useDispatch();
  const articles = usePanier((state) => state.articles);
  const ajouter = usePanier((state) => state.ajouter);
  const diminuer = usePanier((state) => state.diminuer);
  const retirer = usePanier((state) => state.retirer);
  const vider = usePanier((state) => state.vider);
  const { user } = useAuth();
  const [message, setMessage] = useState("");

  const total = articles.reduce(
    (somme, article) => somme + article.prix * article.quantite,
    0
  );

  // Saves the cart as an order, then empties the cart.
  function commander() {
    if (!user?.login) {
      setMessage("Connectez-vous pour enregistrer votre commande.");
      return;
    }

    const commande = {
      id: Date.now(),
      date: new Date().toLocaleString("fr-FR"),
      login: user.login,
      articles: articles.map((article) => ({ ...article })),
      total,
    };

    dispatch(ajouterCommande(commande));
    setMessage(`Commande validée pour ${user?.nom ?? "l’utilisateur"} : ${total} MAD`);
    vider();
  }

  if (articles.length === 0) {
    return (
      <View style={styles.vide}>
        <Text style={styles.titre}>Votre panier est vide</Text>
        {message !== "" && <Text style={styles.succes}>{message}</Text>}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={articles}
        keyExtractor={(article) => String(article.id)}
        contentContainerStyle={styles.liste}
        renderItem={({ item }) => (
          <View style={styles.ligne}>
            <View style={styles.details}>
              <Text style={styles.nom}>{item.nom}</Text>
              <Text>
                {item.prix} MAD × {item.quantite} ={" "}
                {item.prix * item.quantite} MAD
              </Text>
              <Pressable onPress={() => retirer(item.id)} hitSlop={8}>
                <Text style={styles.supprimer}>Supprimer</Text>
              </Pressable>
            </View>
            <Pressable
              style={styles.petitBouton}
              onPress={() => diminuer(item.id)}
              accessibilityLabel={`Diminuer la quantité de ${item.nom}`}
            >
              <Text style={styles.texteBouton}>−</Text>
            </Pressable>
            <Text style={styles.quantite}>{item.quantite}</Text>
            <Pressable
              style={styles.petitBouton}
              onPress={() => ajouter(item)}
              accessibilityLabel={`Augmenter la quantité de ${item.nom}`}
            >
              <Text style={styles.texteBouton}>+</Text>
            </Pressable>
          </View>
        )}
      />

      <View style={styles.pied}>
        <Text style={styles.total}>Total : {total} MAD</Text>
        <Pressable style={styles.bouton} onPress={commander}>
          <Text style={styles.texteBouton}>Commander</Text>
        </Pressable>
        <Pressable
          style={[styles.bouton, styles.boutonVider]}
          onPress={vider}
        >
          <Text style={styles.texteBouton}>Vider le panier</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6FA",
  },
  liste: {
    padding: 15,
    paddingBottom: 8,
  },
  vide: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
    backgroundColor: "#F3F6FA",
  },
  titre: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#172B4D",
    textAlign: "center",
  },
  succes: {
    color: "#16A34A",
    marginTop: 15,
    textAlign: "center",
  },
  ligne: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    gap: 8,
  },
  details: {
    flex: 1,
  },
  nom: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#172B4D",
    marginBottom: 4,
  },
  petitBouton: {
    backgroundColor: "#1D4ED8",
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  quantite: {
    fontSize: 16,
    fontWeight: "bold",
    minWidth: 20,
    textAlign: "center",
  },
  supprimer: {
    color: "#DC2626",
    marginTop: 8,
  },
  pied: {
    padding: 15,
    paddingTop: 8,
    backgroundColor: "#F3F6FA",
  },
  total: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "right",
    marginBottom: 12,
    color: "#172B4D",
  },
  bouton: {
    backgroundColor: "#1D4ED8",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  boutonVider: {
    backgroundColor: "#DC2626",
    marginTop: 10,
  },
  texteBouton: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
