import { Stack } from "expo-router";
import "../../global.css"
import { colors } from "@/shared/theme/colors";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShadowVisible: false,
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text_primary,
        headerTitleStyle: { color: colors.text_primary },
        headerBackButtonDisplayMode: "minimal",
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="account-created" options={{ headerShown: false }} />
      <Stack.Screen name="signup" options={{ title: "Create your account" }} />
      <Stack.Screen name="login" options={{ title: "Log in" }} />
      <Stack.Screen name="reset-password" options={{ title: "Reset password" }} />
    </Stack>
  );
}
