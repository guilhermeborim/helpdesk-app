import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { router } from "expo-router";
import { useState } from "react";
import { RegisterHttpProps } from "../../interfaces/http/auth/register";
import { register } from "../../services/auth/auth.service";

export const useRegisterMutation = () => {
  const [error, setError] = useState(null);

  const mutation = useMutation({
    mutationFn: (userData: RegisterHttpProps) => register(userData),
    onSuccess: () => {
      router.push("(public)/login");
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
