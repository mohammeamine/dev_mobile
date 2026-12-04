import { Tabs } from "expo-router";
import { useAuth } from "../../../context/AuthContext";

export default function TabsLayout() {
  const { user } = useAuth();

  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Articles" }} />

      <Tabs.Screen
        name="clients"
        options={{ title: "Clients", href: user?.role === "admin" ? "/drawer/Tabs/clients" : null }}
      />

      <Tabs.Screen name="params" options={{ title: "Paramètres" }} />
    </Tabs>
  );
}
