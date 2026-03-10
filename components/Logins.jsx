import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ButtonLogin } from "./ButtonLogin";

import { DiscordIcon } from "../components/Icons/Discord";
import { Logo } from "../components/Icons/Logo";
import { GoogleIcon } from "./Icons/Google";
import { AppleIcon } from "./Icons/Apple";
import { EmailIcon } from "./Icons/Email";

import { Link } from "expo-router";
import { RegisterFooter } from "./RegisterFooter";
import { useAuth } from "../hooks/useUserContext";

export function Logins() {
  const insets = useSafeAreaInsets();

  const { loginWithGoogle } = useAuth();

  const handleGoogleSignin = async () => {
    try {
      await loginWithGoogle();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
      className="bg-black flex-1 justify-evenly items-center gap-3"
    >
      <View>
        <Logo />
      </View>
      <Text className="text-white text-3xl font-bold">Iniciar Sesión</Text>
      <View>
        <ButtonLogin
          Icon={<DiscordIcon width={32} height={32} />}
          text={"Discord"}
        />
        <ButtonLogin
          Icon={<GoogleIcon width={32} height={32} />}
          text={"Google"}
          onPress={handleGoogleSignin}
        />
        <ButtonLogin
          Icon={<AppleIcon width={32} height={32} />}
          text={"Apple"}
        />
        <Link asChild href="/login">
          <ButtonLogin
            Icon={<EmailIcon width={32} height={32} />}
            text={"Email"}
          />
        </Link>
      </View>
      <RegisterFooter />
    </View>
  );
}
