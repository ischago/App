import { Pressable, Text } from "react-native";
import { styled } from "nativewind";

const PressableStyled = styled(Pressable);

export function ButtonLogin({ Icon, text, mb = "mb-4", onPress }) {
  return (
    <PressableStyled
      className={`flex-row justify-center items-center bg-white rounded-lg px-9 py-1 ${mb} active:opacity-70`}
      onPress={onPress}
    >
      {Icon}
      {text ? (
        <Text className="text-[#5e5d64] font-bold text-base text-center ml-2">
          Continuar con {text}
        </Text>
      ) : undefined}
    </PressableStyled>
  );
}
