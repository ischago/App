import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import { AuthProvider } from "../context/authContext";

import { ApplicationProvider } from "@ui-kitten/components";
import * as eva from "@eva-design/eva";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function Layout() {
  return (
    <AuthProvider>
      <View style={layout.screen}>
        <StatusBar style="light" />
        <SafeAreaProvider>
          <ApplicationProvider {...eva} theme={eva.light}>
            <Slot />
          </ApplicationProvider>
        </SafeAreaProvider>
      </View>
    </AuthProvider>
  );
}

const layout = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
