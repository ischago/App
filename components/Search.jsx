import { useRef, useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { SearchIcon } from "./Icons/Icons";
import { Select, SelectItem } from "@ui-kitten/components";
import { useFormik } from "formik";

import CountryPicker from "react-native-country-picker-modal";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function Search({ title, onSearch, countryPicker = false }) {
  const data = ["Todos", "Destacados"];

  const [selected, setSelected] = useState(0);
  const [country, setCountry] = useState(null);

  const isFirstInputUse = useRef(true);

  const { values, setFieldValue, handleSubmit } = useFormik({
    initialValues: {
      search: "",
    },
    onSubmit: (values) => {
      console.log(values);
    },
  });

  const insets = useSafeAreaInsets();

  const displayValue = data[selected.row];
  return (
    <View style={{ rowGap: 9 }}>
      <Text className="font-bold text-lg">{title}</Text>

      {countryPicker && (
        <CountryPicker
          withModal={true}
          countryCode={country?.cca2}
          withAlphaFilter={false}
          withFlagButton={false}
          withEmoji={true}
          withFilter={true}
          onSelect={(country) => setCountry(country)}
          withFlag={false}
          filterProps={{
            placeholder: "Buscar país",
            style: {
              marginTop: insets.top,
            },
          }}
          withCloseButton={true}
          withCountryNameButton={true}
          closeButtonStyle={{
            marginTop: insets.top,
          }}
          containerButtonStyle={{
            borderWidth: 1,
            borderColor: "#e5e7eb",
            borderRadius: 4,
            paddingHorizontal: 16,
            paddingVertical: 8,
          }}
          placeholder="Seleccione un país"
        />
      )}

      {/* Picker Select */}
      <Select
        placeholder="Seleccione la categoría"
        value={isFirstInputUse.current ? undefined : displayValue}
        selectedIndex={selected}
        onSelect={(index) => {
          if (isFirstInputUse.current) {
            isFirstInputUse.current = false;
          }
          setSelected(index);
        }}
        style={{
          backgroundColor: "white",
        }}
        selectedStyle={{
          backgroundColor: "white",
        }}
      >
        {data.map((item) => (
          <SelectItem key={item} title={item} />
        ))}
      </Select>

      {/* Search Input Group */}
      <View className="flex-row items-center h-10 w-full">
        <TextInput
          className="w-[85%] h-full bg-white rounded-l px-4 border border-r-0 border-gray-200"
          value={values.search}
          onChangeText={(value) => {
            setFieldValue("search", value);
            if (onSearch) onSearch(value);
          }}
          placeholder="Buscar..."
        />
        <TouchableOpacity
          onPress={handleSubmit}
          className="w-[15%] h-full bg-black rounded-r justify-center items-center"
        >
          <SearchIcon size={20} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
