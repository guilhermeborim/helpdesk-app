import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useState } from "react";
import { UpdateCallHttpParams } from "../../interfaces/http/call/update";
import { updateCall } from "../../services/call/call.service";

export const useUpdateCallMutation = () => {
  const [error, setError] = useState(null);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (callData: UpdateCallHttpParams) => updateCall(callData),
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
