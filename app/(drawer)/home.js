import {
  Button,
  Calendar,
  Layout,
  NativeDateService,
  Text,
} from "@ui-kitten/components";

import { ProtectedRouter } from "../../components/ProtectedRouter";

import { useAuth } from "../../hooks/useUserContext";
import { useRouter } from "expo-router";

import { i18n } from "../../utils/i18n";

import { DiscordIcon } from "../../components/Icons/Discord";
import { Image, ScrollView } from "react-native";
import { ScreenLayout } from "../../components/ScreenLayout";

const logo = require("../../assets/logoLoading.gif");

export default function Home() {
  const { logout } = useAuth();

  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      router.replace("/");
    } catch (error) {
      console.log(error);
    }
  };

  const localizer = new NativeDateService("es", { i18n, startDayOfWeek: 1 });

  return (
    <ProtectedRouter>
      <ScrollView>
        <ScreenLayout>
          <Layout
            style={{
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Button
              style={{
                backgroundColor: "#101112",
                borderWidth: 0,
                paddingVertical: 2,
              }}
              size="large"
              accessoryLeft={<DiscordIcon width={40} height={40} fill="#fff" />}
            >
              Abrir Discord
            </Button>
            <Layout style={{ marginTop: 20 }}>
              <Text
                style={{ fontWeight: 900, fontSize: 19, textAlign: "center" }}
              >
                Notificaciones
              </Text>
              <Text style={{ fontWeight: 400, fontSize: 17 }}>
                No hay notificaciones disponibles
              </Text>
            </Layout>
          </Layout>
          <Layout
            style={{
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Calendar
              dateService={localizer}
              style={{ boxShadow: "1px 1px 7px #0002" }}
            />
          </Layout>
          <Layout
            style={{
              alignItems: "center",
              justifyContent: "center",
              height: 500,
            }}
          >
            <Layout>
              <Image source={logo} className="w-12 h-12" />
            </Layout>
          </Layout>
        </ScreenLayout>
      </ScrollView>
    </ProtectedRouter>
  );
}
