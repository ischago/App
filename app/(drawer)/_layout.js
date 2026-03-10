import { Drawer } from "expo-router/drawer";
import { ApplicationProvider } from "@ui-kitten/components";
import * as eva from "@eva-design/eva";

import { StatusBar } from "expo-status-bar";

import { Header } from "../../components/Header";
import {
  CalendarIcon,
  EbookIcon,
  HomeIcon,
  NewsIcon,
  OutrosIcon,
  ProvaiderIcon,
} from "../../components/Icons/Icons";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { ProtectedRouter } from "../../components/ProtectedRouter";
import { DrawerComponent } from "../../components/DrawerComponent";

export default function RootLayout() {
  return (
    <ApplicationProvider {...eva} theme={eva.light}>
      <StatusBar style="dark" />

      <SafeAreaProvider>
        <ProtectedRouter>
          <Drawer
            drawerContent={(props) => <DrawerComponent {...props} />}
            screenOptions={{
              header: (props) => <Header props={props} />,
              drawerInactiveTintColor: "#000",
              drawerActiveBackgroundColor: "#fff",
              drawerActiveTintColor: "#000",
              drawerLabelStyle: {
                fontSize: 14,
              },
              drawerContentContainerStyle: {
                marginHorizontal: 16,
                marginTop: 20,
                padding: 0,
              },
              drawerItemStyle: {
                padding: 12,
                borderRadius: 0,
                borderBottomWidth: 1,
                borderBottomColor: "#ddd",
              },
              drawerContentStyle: {
                backgroundColor: "#fff",
                borderRadius: 0,
              },
            }}
          >
            <Drawer.Screen
              name="home"
              options={{
                title: "Inicio",
                drawerIcon: () => <HomeIcon size={20} />,
              }}
            />
            <Drawer.Screen
              name="events"
              options={{
                title: "Eventos",
                drawerIcon: () => <CalendarIcon size={20} />,
              }}
            />
            <Drawer.Screen
              name="ebooks"
              options={{
                title: "ebooks",
                drawerIcon: () => <EbookIcon size={20} />,
              }}
            />
            <Drawer.Screen
              name="provaiders"
              options={{
                title: "Proveedores",
                drawerIcon: () => <ProvaiderIcon size={20} />,
              }}
            />
            <Drawer.Screen
              name="news"
              options={{
                title: "Noticias",
                drawerIcon: () => <NewsIcon size={20} />,
              }}
            />
            <Drawer.Screen
              name="otros"
              options={{
                title: "Otros",
                drawerIcon: () => <OutrosIcon size={20} />,
              }}
            />
          </Drawer>
        </ProtectedRouter>
      </SafeAreaProvider>
    </ApplicationProvider>
  );
}
