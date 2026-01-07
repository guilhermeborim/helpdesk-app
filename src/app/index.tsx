import { Redirect } from "expo-router";
import "../../global.css";
import { useUserStore } from "../shared/store/auth";

export default function App() {
  const { userData, token } = useUserStore();
  if (userData && token && userData.role === "CLIENTE") {
    return <Redirect href={"(private)/(client)/calls"} />;
  }

  if (userData && token && userData.role === "TECNICO") {
    return <Redirect href={"(private)/(tech)/calls"} />;
  }

  if (userData && token && userData.role === "ADMIN") {
    return <Redirect href={"(private)/(admin)/calls"} />;
  }

  return <Redirect href={"(public)/login"} />;
}
