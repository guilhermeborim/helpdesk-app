import { Redirect, Stack } from "expo-router";
import { useUserStore } from "../../shared/store/auth";

export default function PrivateLayout() {
  const { userData, token } = useUserStore();

  if (!userData || !token) {
    return <Redirect href={"(public)/login"} />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
