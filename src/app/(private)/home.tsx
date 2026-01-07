import { Text, View } from "react-native";
import { Button } from "../../components/Button";
import { useUserStore } from "../../shared/store/auth";

export default function Home() {
  const { userData, logout } = useUserStore();

  return (
    <View className="flex-1 items-center justify-center">
      <Text>Home Page Logado</Text>
      <Text>{userData.id}</Text>
      <Text>{userData.name}</Text>
      <Text>{userData.email}</Text>
      <Text>{userData.role}</Text>

      <Button onPress={logout} variant="primary">
        Sair
      </Button>
    </View>
  );
}
