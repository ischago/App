import { View } from "react-native";
import { Logo } from "./Icons/Logo";
import { MenuIcon } from "./Icons/Icons";

export function Header({ props }) {
  return (
    <View className="px-6 py-6 pt-8 bg-white border border-b-gray-300 border-x-0 flex-row justify-between items-center">
      <Logo fill="#000" />
      <MenuIcon color="#777" onPress={() => props.navigation.openDrawer()} />
    </View>
  );
}
