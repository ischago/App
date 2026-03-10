import { Image, View } from "react-native";
import { useAuth } from "../hooks/useUserContext";
import { useRouter } from "expo-router";

const logo = require("../assets/logoLoading.gif");

export function ProtectedRouter({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  if (loading)
    return (
      <View className="flex-1 items-center justify-center">
        <Image source={logo} style={{ width: 100, height: 100 }} />
      </View>
    );

  if (!user) {
    return router.replace("/");
  }

  return <>{children}</>;
}
