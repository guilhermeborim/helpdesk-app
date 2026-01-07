import { helpDeskApiClient } from "../../api/helpdesk.api";
import { AuthResponse } from "../../interfaces/http/auth/auth-response";
import { LoginHttpProps } from "../../interfaces/http/auth/login";
import { RegisterHttpProps } from "../../interfaces/http/auth/register";

export const register = async (userData: RegisterHttpProps) => {
  const { data } = await helpDeskApiClient.post("/users", userData);

  return data;
};

export const login = async (userData: LoginHttpProps) => {
  const { data } = await helpDeskApiClient.post<AuthResponse>(
    "/sessions",
    userData
  );

  return data;
};
