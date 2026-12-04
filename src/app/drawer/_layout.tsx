import { Drawer } from "expo-router/drawer";
import { Pressable, Text } from "react-native";
import { useAuth } from "../../context/AuthContext";

// Drawer : menu latéral contenant les Tabs, Paramètres et À propos.
export default function DrawerLayout() {
  const { user, logout } = useAuth();

  return (
    <Drawer
      screenOptions={{
        drawerActiveTintColor: "#1D4ED8",
        headerRight: () => (
          <Pressable onPress={logout} style={{ marginRight: 15 }}>
            <Text style={{ color: "#DC2626", fontWeight: "bold" }}>
              Déconnexion
            </Text>
          </Pressable>
        ),
      }}
    >
      <Drawer.Screen
        name="Tabs"
        options={{
          title: "Bonjour " + (user?.nom ?? ""),
          drawerLabel: "Accueil",
        }}
      />
      <Drawer.Screen
        name="option"
        options={{ title: "Options", drawerLabel: "Options" }}
      />
      <Drawer.Screen
        name="about"
        options={{ title: "About", drawerLabel: "About" }}
      />

      <Drawer.Screen
        name="policies"
        options={{ title: "Policies", drawerLabel: "Policies" }}
      />

    </Drawer>
  );
}
