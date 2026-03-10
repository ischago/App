import { SafeAreaProvider } from "react-native-safe-area-context";
import { Logins } from "./components/Logins";
import { StatusBar } from "expo-status-bar";

import Layout from "./app/_layout";

export function App() {
  return (
    <SafeAreaProvider>
      <Layout />
      <StatusBar style="light" />
      <Logins />
    </SafeAreaProvider>
  );
}
