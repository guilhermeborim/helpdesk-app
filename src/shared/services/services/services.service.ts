import { helpDeskApiClient } from "../../api/helpdesk.api";
import { CreateServiceHttpParams } from "../../interfaces/http/service/create";
import { ServiceResponse } from "../../interfaces/http/service/service-response";

export const getService = async () => {
  const { data } = await helpDeskApiClient.get<ServiceResponse>("/services");
  return data;
};

export const createService = async (serviceData: CreateServiceHttpParams) => {
  const { status } = await helpDeskApiClient.post("/services", serviceData);

  return status;
};
