import {
  View,
  Text,
  Pressable,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { styled } from "nativewind";

import { TextInputStyled } from "../../components/TextInputStyled";
import { Link } from "expo-router";
import { RegisterFooter } from "../../components/RegisterFooter";
import { useAuth } from "../../hooks/useUserContext";
import { useEffect, useState } from "react";

import { getError } from "../../utils/getError";

import {
  resolveValue,
  toast,
  ToastPosition,
  Toasts,
} from "@backpackapp-io/react-native-toast";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import Feather from "@expo/vector-icons/Feather";

const PressableStyled = styled(Pressable);

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);
  const [sucesfull, setSucesfull] = useState(null);

  useEffect(() => {
    toast(
      "Se ha enviado el correo electrónico de recuperación de contraseña.",
      {
        duration: Infinity,
        position: ToastPosition.TOP,
        customToast: (toast) => (
          <View
            className="bg-[#b6d1b7cc] px-4 py-5 rounded"
            style={{ width: toast.width }}
          >
            <View className="flex-row items-center space-x-2">
              <Feather name="check" size={24} style={{ color: "#1a571f" }} />
              <Text className="text-[#1a571f] font-medium">
                {resolveValue(toast.message, toast)}
              </Text>
            </View>
          </View>
        ),
        animationType: "timing",
      }
    );
  }, []);

  const { passwordReset } = useAuth();

  const handleSubmit = async () => {
    setError(null);
    setSucesfull(null);
    if (!email) {
      setError("Por favor ingresa un correo electrónico.");
      return;
    }
    try {
      await passwordReset(email);
      setSucesfull(true);
    } catch (error) {
      const result = getError(error.code);
      setError(result);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <GestureHandlerRootView>
        {sucesfull && <Toasts defaultPosition={ToastPosition.TOP} />}
        <View className="flex-1 items-center justify-center bg-black">
          <Text className="text-white text-3xl font-bold">
            ¿Olvidaste tu contraseña?
          </Text>
          <View className="w-64 mt-3">
            <Text className="text-white text-center text-xs font-semibold">
              ¡No te preocupes! Te enviaremos las instrucciones para
              recuperarla.
            </Text>
          </View>
          <View className="w-full px-6 mt-6 mb-10">
            <TextInputStyled
              placeholder={"Correo Electrónico"}
              onChangeText={setEmail}
              value={email}
              keyboardType="email-address"
              error={error}
            />
            {error && <Text className="text-red-600 mt-1 mb-1">{error}</Text>}
            <PressableStyled
              className="bg-white rounded justify-center items-center p-5 active:opacity-80 mt-3 mb-3"
              onPress={handleSubmit}
            >
              <Text className="font-medium">Recuperar Contraseña</Text>
            </PressableStyled>
            <Link asChild href="/login">
              <PressableStyled className="border border-white rounded justify-center items-center p-5 active:border-blue-500">
                <Text className="font-medium text-white">Volver</Text>
              </PressableStyled>
            </Link>
          </View>
          <RegisterFooter className="flex-row mt-5" ml={"ml-1"} />
        </View>
      </GestureHandlerRootView>
    </TouchableWithoutFeedback>
  );
}
