import { helpDeskApiClient } from "../../api/helpdesk.api";
import { UserResponse } from "../../interfaces/http/auth/user";

export const techs = async () => {
  const { data } = await helpDeskApiClient.get<UserResponse>("/tech");
  return data;
};

export const clients = async () => {
  const { data } = await helpDeskApiClient.get<UserResponse>("/clients");
  return data;
};
