import { Text, View, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CloseIcon, OptionsIcon } from "./Icons/Icons";
import { useAuth } from "../hooks/useUserContext";

import { useState } from "react";
import { Popover } from "@ui-kitten/components";

export function DrawerComponent(props) {
  const { state, descriptors, navigation } = props;
  const insets = useSafeAreaInsets();

  const [showOptions, setShowOptions] = useState(false);

  const { user } = useAuth();

  return (
    <View
      className="flex-1 bg-white "
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <View className="flex-row justify-end p-3 mx-2 mb-1">
        <CloseIcon onPress={() => navigation.closeDrawer()} />
      </View>
      <View className="flex-1 pt-4 px-2">
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.drawerLabel !== undefined
              ? options.drawerLabel
              : options.title !== undefined
                ? options.title
                : route.name;

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: "drawerItemPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              className={`flex-row items-center p-3 mx-2 mb-1 border-b-[0.5px] border-[#ccc]`}
            >
              {options.drawerIcon &&
                options.drawerIcon({
                  color: isFocused ? "#000" : "#666",
                  size: 22,
                  focused: isFocused,
                })}
              <Text className={`ml-4 text-sm text-black`}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
      <View className="flex-row items-center p-3 mx-2 mb-1 gap-2">
        {user?.displayName ? (
          <View className="w-8 h-8 rounded-full bg-gray-300">
            <Text className="text-center text-sm text-gray-600">
              {user?.displayName?.charAt(0).toUpperCase()}
            </Text>
          </View>
        ) : (
          <View className="w-12 h-12 rounded-full items-center justify-center bg-[#eeeeee] border border-black">
            <Text className="text-center text-lg font-bold text-gray-600">
              {user?.email?.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}
        <View className="flex-col">
          {user?.displayName ? (
            <Text className="text-base text-black">{user?.displayName}</Text>
          ) : (
            <Text className="text-base text-black">
              {user?.email[0].toUpperCase().concat(
                user?.email
                  .substring(1, user.email.length)
                  .split("@")[0]
                  .replace(/[^a-zA-Z]/g, ""),
              )}
            </Text>
          )}
          <Text className="text-base font-bold text-gray-400">Niembro</Text>
        </View>

        <Popover
          placement="top"
          visible={showOptions}
          onBackdropPress={() => setShowOptions(false)}
          anchor={() => (
            <Pressable className="left-20" onPress={() => setShowOptions(true)}>
              <OptionsIcon />
            </Pressable>
          )}
          style={{ boxShadow: "0 0px 4px #0002" }}
        >
          <View className="items-start justify-center">
            <Text className="text-lg text-black p-3">Actualizar perfil</Text>
            <Text className="text-lg text-black p-3 pt-0">Cerrar sesión</Text>
          </View>
        </Popover>
      </View>
    </View>
  );
}
