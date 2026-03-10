import { Image, View } from "react-native";

const logo = require("../../assets/logoLoading.gif");

export default function News() {
  return (
    <View
      style={{
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
        backgroundColor: "#fff",
      }}
    >
      <Image source={logo} className="w-12 h-12" />
    </View>
  );
}
