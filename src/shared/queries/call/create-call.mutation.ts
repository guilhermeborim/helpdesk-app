import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useState } from "react";
import { CreateCallHttpParams } from "../../interfaces/http/call/create";
import { createCall } from "../../services/call/call.service";

export const useCreateCallMutation = () => {
  const [error, setError] = useState(null);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (callData: CreateCallHttpParams) => createCall(callData),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["calls"],
      });
    },
    onError: (error: AxiosError) => {
      setError(error.response.data);
    },
  });

  const clearError = () => setError(null);

  return {
    error,
    mutation,
    clearError,
  };
};
