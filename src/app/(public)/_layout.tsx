import { Redirect, Stack } from "expo-router";
import { useUserStore } from "../../shared/store/auth";

export default function PublicLayout() {
  const { userData, token } = useUserStore();

  if (userData && token) {
    return <Redirect href={"/"} />;
  }
  return <Stack screenOptions={{ headerShown: false }} />;
}
