import { Link, useRouter } from "expo-router";

import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";

import { Logo } from "../../components/Icons/Logo";

import { TextInputStyled } from "../../components/TextInputStyled";
import { RegisterFooter } from "../../components/RegisterFooter";

import { styled } from "nativewind";
import { useState } from "react";
import { useAuth } from "../../hooks/useUserContext";

import { getError } from "../../utils/getError";
import { useFormik } from "formik";

const PressableStyled = styled(Pressable);

export default function Login() {
  const router = useRouter();
  const { login } = useAuth();

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const {
    values,
    errors,
    touched,
    isSubmitting,
    setFieldValue,
    handleSubmit,
    handleBlur,
  } = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    onSubmit: async (values) => {
      setError(null);
      setLoading(true);
      try {
        await login(values.email, values.password);
        router.replace("/home");
      } catch (error) {
        setLoading(false);
        const result = getError(error.code);
        console.log(error.code);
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
      return errors;
    },
  });

  const getOpacityButton = (isSubmitting) => {
    if (isSubmitting) return "opacity-50";
    return;
  };

  const opacityButton = getOpacityButton(isSubmitting);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="flex-1 flex-col items-center justify-center px-6 bg-black">
        <View className="mb-12">
          <Logo />
        </View>
        <Text className="text-white text-3xl font-bold mb-2">
          Iniciar Sesión
        </Text>
        <View className="w-64 mb-5">
          <Text className="text-gray-400 text-center">
            Ingresa tu e-mail y contraseña para iniciar sesión
          </Text>
        </View>
        <View className="w-full justify-center gap-3">
          <TextInputStyled
            id="email"
            onChangeText={(value) => setFieldValue("email", value)}
            onBlur={handleBlur("email")}
            value={values.email}
            placeholder="Correo Electrónico"
            keyboardType="email-address"
            error={errors.email && touched.email}
          />
          {touched.email && errors.email ? (
            <Text className="text-red-600 mt-1 mb-1">{errors.email}</Text>
          ) : null}
          <TextInputStyled
            id="password"
            onChangeText={(value) => setFieldValue("password", value)}
            onBlur={handleBlur("password")}
            value={values.password}
            placeholder="Contraseña"
            secureTextEntry
            error={errors.password && touched.password}
          />
          {touched.password && errors.password ? (
            <Text className="text-red-600 mt-1 mb-1">{errors.password}</Text>
          ) : null}
          {error && <Text className="text-red-600 mt-1 mb-1">{error}</Text>}
          <PressableStyled
            className={`flex-row bg-white rounded justify-center items-center p-3 active:opacity-80 ${opacityButton}`}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            {loading && <ActivityIndicator color={"#000000"} />}
            <Text className="ml-2 font-medium">Iniciar Sesión</Text>
          </PressableStyled>
        </View>
        <Link
          href={"/resetpassword"}
          className="text-center text-gray-400 font-medium mb-12 mt-3"
        >
          ¿Olvidaste tu contraseña?
        </Link>
        <RegisterFooter
          className="flex-row justify-center items-center"
          ml="ml-2"
        />
      </View>
    </TouchableWithoutFeedback>
  );
}
