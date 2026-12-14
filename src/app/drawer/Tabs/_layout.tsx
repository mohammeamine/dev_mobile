import { Tabs } from "expo-router";
import { useAuth } from "../../../context/AuthContext";
import { usePanier } from "../../../store/panierStore";

export default function TabsLayout() {
  const { user } = useAuth();
  const nombre = usePanier(
    (state: { articles: { quantite: number }[] }) =>
      state.articles.reduce(
        (somme, article) => somme + article.quantite,
        0
      )
  );

  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Articles" }} />

      <Tabs.Screen
        name="panier"
        options={{
          title: "Panier",
          tabBarBadge: nombre > 0 ? nombre : undefined,
        }}
      />

      <Tabs.Screen
        name="clients"
        options={{ title: "Clients", href: user?.role === "admin" ? "/drawer/Tabs/clients" : null }}
      />

      <Tabs.Screen name="params" options={{ title: "Paramètres" }} />
    </Tabs>
  );
}
