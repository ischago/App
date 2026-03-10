import { Text } from "react-native";
import { Search } from "../../components/Search";
import { Divider } from "@ui-kitten/components";
import { ScreenLayout } from "../../components/ScreenLayout";

export default function Provaiders() {
  return (
    <ScreenLayout>
      <Search title={"Lista de Proveedores"} countryPicker={true} />
      <Divider
        style={{
          marginVertical: 10,
          backgroundColor: "#ddd",
          alignSelf: "stretch",
        }}
      />
      <Text className="text-center text-gray-400 font-bold">
        ¡Proximamente recursos disponibles!
      </Text>
    </ScreenLayout>
  );
}
