import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import { TextInputStyled } from "../../components/TextInputStyled";
import { Checkbox } from "expo-checkbox";
import { useState } from "react";
import { styled } from "nativewind";

import { ButtonLogin } from "../../components/ButtonLogin";
import { GoogleIcon } from "../../components/Icons/Google";
import { DiscordIcon } from "../../components/Icons/Discord";
import { AppleIcon } from "../../components/Icons/Apple";
import { Link, useRouter } from "expo-router";

import Feather from "@expo/vector-icons/Feather";

import { useAuth } from "../../hooks/useUserContext";
import { getError } from "../../utils/getError";
import { useFormik } from "formik";

// const loadingGif = require("../assets/logoLoading.gif")

const PressableStyled = styled(Pressable);

export default function Register() {
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const { values, errors, isSubmitting, setFieldValue, handleSubmit } =
    useFormik({
      initialValues: {
        email: "",
        password: "",
        repitchPassword: "",
      },
      onSubmit: async (values) => {
        setError(null);
        setLoading(true);
        try {
          await signup(values.email, values.repitchPassword);
          router.replace("/home");
        } catch (error) {
          setLoading(false);
          console.log(error.code);
          const result = getError(error.code);
          setError(result);
        }
      },
      validate: (values) => {
        const errors = {};
        if (!values.email) {
          errors.email = "Requerido";
        } else if (
          !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
        ) {
          errors.email = "Correo electrónico inválido";
        }
        if (!values.password) {
          errors.password = "Requerido";
        } else if (values.password.length < 6) {
          errors.password = "La contraseña debe tener al menos 6 caracteres";
        }
        if (!values.repitchPassword) {
          errors.repitchPassword = "Requerido";
        } else if (values.repitchPassword !== values.password) {
          errors.repitchPassword = "Las contraseñas no coinciden";
        }
        return errors;
      },
    });

  const { signup, loginWithGoogle } = useAuth();

  const getOpacityButton = (checked) => {
    if (!checked) return "opacity-20";
    return;
  };

  const opacityButton = getOpacityButton(checked);

  const handleGoogleSignin = async () => {
    try {
      await loginWithGoogle();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="flex-1 justify-center gap-3 items-center px-6 bg-black">
        <Link href={"/logins"} asChild>
          <PressableStyled className="self-start flex-row-reverse justify-center items-center">
            <Text className="text-white ml-2">Volver</Text>
            <Feather name="arrow-left-circle" size={25} color="white" />
          </PressableStyled>
        </Link>
        <Text className="text-white font-bold text-3xl">Regístrate</Text>
        <Text className="text-gray-400 text-xs">
          Ingresa tu e-mail y contraseña para crear una cuenta
        </Text>
        <View className="w-full gap-3 justify-center">
          <TextInputStyled
            id={"email"}
            onChangeText={(value) => setFieldValue("email", value)}
            value={values.email}
            placeholder={"Correo Electrónico"}
            keyboardType="email-address"
            error={errors.email}
          />
          {errors.email ? (
            <Text className="text-red-600 mt-1 mb-1">{errors.email}</Text>
          ) : null}
          <TextInputStyled
            id={"password"}
            onChangeText={(value) => setFieldValue("password", value)}
            value={values.password}
            placeholder={"Contraseña"}
            secureTextEntry
            error={errors.password}
          />
          {errors.password ? (
            <Text className="text-red-600 mt-1 mb-1">{errors.password}</Text>
          ) : null}
          <TextInputStyled
            id={"repitchPassword"}
            onChangeText={(value) => setFieldValue("repitchPassword", value)}
            value={values.repitchPassword}
            placeholder={"Repetir contraseña"}
            secureTextEntry
            error={errors.repitchPassword}
          />
          {errors.repitchPassword && (
            <Text className="text-red-600 mt-1 mb-1">
              {errors.repitchPassword}
            </Text>
          )}
          {error && <Text className="text-red-600 mt-1 mb-1">{error}</Text>}
          <View className="flex-row justify-start items-center">
            <Checkbox
              value={checked}
              onValueChange={setChecked}
              color={checked ? "transparent" : "#ccc"}
            />
            <Text className="text-gray-400 text-xs ml-2">
              Acepto los términos de uso y políticas de privacidad
            </Text>
          </View>
          <PressableStyled
            className={`bg-white rounded justify-center items-center p-3 active:opacity-80 ${opacityButton}`}
            onPress={handleSubmit}
            disabled={checked ? false : true}
          >
            {loading && <ActivityIndicator color={"#000000"} />}
            <Text className="font-semibold">Unirme al Club</Text>
          </PressableStyled>
          <Text className="text-gray-400 text-center text-sm">
            o regístrate usando:
          </Text>
          <View className="flex-row justify-center items-center">
            <ButtonLogin
              mb="mr-2"
              Icon={<GoogleIcon width={30} height={30} />}
              onPress={handleGoogleSignin}
            />
            <ButtonLogin
              mb="mr-2"
              Icon={<DiscordIcon width={30} height={30} />}
            />
            <ButtonLogin
              mb="mr-2"
              Icon={<AppleIcon width={30} height={30} />}
            />
          </View>
          <Text className="text-gray-400 text-center text-xs mb-5">
            Al registrarte estás aceptando nuestros Términos de Uso y Política
            de Privacidad.
          </Text>
          <View>
            <Text className="font-semibold text-[#adacb8] text-center">
              ¿Ya tienes una cuenta?
            </Text>
            <Link
              href={"/"}
              className={`text-white font-bold text-sm text-center`}
            >
              Iniciar Sesión
            </Link>
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}
