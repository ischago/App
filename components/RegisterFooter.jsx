import { Link } from "expo-router";
import { View, Text } from "react-native";

export function RegisterFooter({ ml, ...style }) {
  return (
    <View {...style}>
      <Text className="font-semibold text-[#adacb8]">
        ¿Aún no tienes cuenta?
      </Text>
      <Link
        href={"/register"}
        className={`${ml} text-white font-bold text-sm text-center`}
      >
        Regístrate
      </Link>
    </View>
  );
}
