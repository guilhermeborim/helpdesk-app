import { Ionicons } from "@expo/vector-icons";
import { Redirect } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useUserStore } from "../../../shared/store/auth";

export default function ClientLayout() {
  const { userData } = useUserStore();

  if (userData?.role !== "CLIENTE") {
    return <Redirect href="/(private)/home" />;
  }

  return (
    <GestureHandlerRootView>
      <Drawer
        screenOptions={{
          headerShown: false,
          drawerStyle: {
            backgroundColor: "black",
          },
          drawerItemStyle: {
            borderRadius: 5,
          },
          drawerActiveTintColor: "#fff",
          drawerActiveBackgroundColor: "#2e3da3",
          drawerInactiveTintColor: "#858b99",
        }}
      >
        <Drawer.Screen
          name="calls"
          options={{
            title: "Meus chamados",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="list-outline" size={size} color={color} />
            ),
          }}
        />

        <Drawer.Screen
          name="create-calls"
          options={{
            title: "Criar chamado",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="add-outline" size={size} color={color} />
            ),
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}
