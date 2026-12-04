import { Stack } from "expo-router";
import { AuthProvider, useAuth } from "../context/AuthContext";

function RootNavigator() {
  const { user } = useAuth();
  const estConnecte = user !== null;

  return (
    <Stack>
      <Stack.Protected guard={estConnecte}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="drawer" options={{ headerShown: false }} />
        <Stack.Screen name="details" options={{ title: "Détails article" }} />
      </Stack.Protected>

      <Stack.Protected guard={!estConnecte}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}
