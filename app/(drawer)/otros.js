import { ScrollView, Text } from "react-native";

import { ScreenLayout } from "../../components/ScreenLayout";
import { Search } from "../../components/Search";
import { Divider } from "@ui-kitten/components";
import { CardEbook } from "../../components/CardEbook";

import useSearch from "../../hooks/useSearch";
import { rosourceData } from "../../mocks/ebook-resource";

export default function Otros() {
  const { filteredResources, setSearchQuery } = useSearch({
    data: rosourceData,
  });

  return (
    <ScrollView style={{ backgroundColor: "#fff" }}>
      <ScreenLayout>
        <Search title="Biblioteca de Recursos" onSearch={setSearchQuery} />
        <Divider
          style={{
            marginVertical: 10,
            backgroundColor: "#ddd",
            alignSelf: "stretch",
          }}
        />
        {filteredResources.map((resource, index) => (
          <CardEbook
            key={index}
            title={resource.title}
            text={resource.text}
            image={resource.image}
            link={resource.link}
          />
        ))}
        {filteredResources.length === 0 && (
          <Text className="text-center text-gray-400 font-bold">
            ¡Proximamente recursos disponibles!
          </Text>
        )}
      </ScreenLayout>
    </ScrollView>
  );
}
