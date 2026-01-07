import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useState } from "react";
import { CreateServiceHttpParams } from "../../interfaces/http/service/create";
import { createService } from "../../services/services/services.service";

export const useCreateServiceMutation = () => {
  const [error, setError] = useState(null);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (serviceData: CreateServiceHttpParams) =>
      createService(serviceData),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["services"],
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
