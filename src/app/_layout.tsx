// Sets up app navigation, login state, and shared Redux data.
import { Stack } from "expo-router";
import { Provider } from "react-redux";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { store } from "../redux/store";

// Chooses which screens are available based on the login state.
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

// Makes Redux and login data available to all app screens.
export default function RootLayout() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </Provider>
  );
}
