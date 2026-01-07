import { helpDeskApiClient } from "../../api/helpdesk.api";
import { CallResponse } from "../../interfaces/http/call/call-response";
import { CreateCallHttpParams } from "../../interfaces/http/call/create";
import { UpdateCallHttpParams } from "../../interfaces/http/call/update";

export const getCall = async () => {
  const { data } = await helpDeskApiClient.get<CallResponse>("/calls");

  return data;
};

export const getCallClient = async (id: string) => {
  const { data } = await helpDeskApiClient.get<CallResponse>(`/calls/${id}`);

  return data;
};

export const getCallTech = async (id: string) => {
  const { data } = await helpDeskApiClient.get<CallResponse>(
    `/calls/tech/${id}`
  );
  return data;
};

export const createCall = async (callData: CreateCallHttpParams) => {
  const { status } = await helpDeskApiClient.post("/calls", callData);

  return status;
};

export const updateCall = async (callData: UpdateCallHttpParams) => {
  const { status } = await helpDeskApiClient.put(
    `/calls/${callData.id}`,
    callData
  );

  return status;
};
