import { Divider } from "@ui-kitten/components";

import { Search } from "../../components/Search";
import { CardEbook } from "../../components/CardEbook";
import { ScreenLayout } from "../../components/ScreenLayout";

import { ScrollView, Text } from "react-native";

import useSearch from "../../hooks/useSearch";
import { ebooksData } from "../../mocks/ebook-resource";

export default function Ebook() {
  const { filteredResources, setSearchQuery } = useSearch({ data: ebooksData });

  return (
    <ScrollView style={{ backgroundColor: "#fff" }}>
      <ScreenLayout>
        <Search title="Biblioteca de E-Books" onSearch={setSearchQuery} />
        <Divider
          style={{
            marginVertical: 10,
            backgroundColor: "#ddd",
            alignSelf: "stretch",
          }}
        />
        {filteredResources.map((ebook, index) => (
          <CardEbook
            key={index}
            title={ebook.title}
            text={ebook.text}
            image={ebook.image}
            link={ebook.link}
          />
        ))}
        {filteredResources.length === 0 && (
          <Text className="text-center text-gray-400 font-bold">
            !Proximamente recursos disponibles!
          </Text>
        )}
      </ScreenLayout>
    </ScrollView>
  );
}
