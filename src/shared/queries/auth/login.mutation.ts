import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { LoginHttpProps } from "../../interfaces/http/auth/login";
import { login } from "../../services/auth/auth.service";
import { useUserStore } from "../../store/auth";

export const useLoginMutation = () => {
  const [error, setError] = useState(null);
  const { setSession } = useUserStore();

  const mutation = useMutation({
    mutationFn: (userData: LoginHttpProps) => login(userData),
    onSuccess: (response) => {
      setSession(response);
    },
    onError: (error) => {
      setError(error);
    },
  });

  const clearError = () => setError(null);

  return {
    error,
    mutation,
    clearError,
  };
};
