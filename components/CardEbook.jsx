import { Layout, Text } from "@ui-kitten/components";
import { useState } from "react";
import { Image, Pressable } from "react-native";

import * as Linking from "expo-linking";

export function CardEbook({ title, text, image, link }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Layout
      style={{
        padding: 16,
        borderRadius: 4,
        boxShadow: "1px 1px 7px #0002",
        borderWidth: 0.5,
        borderColor: "#ddd",
      }}
    >
      <Layout>
        <Pressable onPress={() => Linking.openURL(link)}>
          <Image
            source={image}
            style={{ width: "100%", height: 200 }}
            resizeMode="contain"
          />
        </Pressable>
        <Text
          category="h1"
          style={{
            fontWeight: "bold",
            fontSize: 20,
            color: "#000",
            marginBottom: 10,
          }}
          onPress={() => Linking.openURL(link)}
          selectionColor={"#f00"}
        >
          {title}
        </Text>
        <Text style={{ color: "#000" }}>
          {text.slice(0, expanded ? text.length : 200) +
            (expanded ? "" : "...")}
        </Text>
        <Pressable onPress={() => setExpanded(!expanded)}>
          <Text
            style={{
              color: "#000",
              textDecorationLine: "underline",
              fontWeight: 600,
              marginTop: 10,
            }}
          >
            {expanded ? "Leer menos" : "Leer más"}
          </Text>
        </Pressable>
      </Layout>
    </Layout>
  );
}
