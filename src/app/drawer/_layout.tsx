// Builds the side menu, including the user's order history.
import { Drawer } from "expo-router/drawer";
import { Pressable, Text } from "react-native";
import { useAuth } from "../../context/AuthContext";

// Shows the side menu and protects the admin-only screen.
export default function DrawerLayout() {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === "admin";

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
        name="commandes"
        options={{ title: "Mes commandes", drawerLabel: "Mes commandes" }}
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

      <Drawer.Protected guard={isAdmin}>
        <Drawer.Screen
          name="ca"
          options={{
            title: "Chiffre d'affaires",
            drawerLabel: "Chiffre d'affaires",
          }}
        />
      </Drawer.Protected>
    </Drawer>
  );
}
