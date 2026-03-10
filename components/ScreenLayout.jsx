import { View } from "react-native";

export function ScreenLayout({ children }) {
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "start",
        backgroundColor: "#fff",
        padding: 20,
        gap: 10,
      }}
    >
      {children}
    </View>
  );
}
