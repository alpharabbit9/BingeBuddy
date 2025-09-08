import { Stack } from "expo-router";
import { StatusBar } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider } from "../Context/AuthContext";
import "../global.css";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <>
          <StatusBar hidden={true} />
          <Stack>
            <Stack.Screen
              name="(tabs)"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="movies/[id]"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="SignIn"
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="SignUp"
              options={{ headerShown: false }}
            />
          </Stack>
        </>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
