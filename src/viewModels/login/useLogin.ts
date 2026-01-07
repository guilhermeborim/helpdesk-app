import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useLoginMutation } from "../../shared/queries/auth/login.mutation";
import { LoginFormData, loginScheme } from "./login.scheme";

export const useLogin = () => {
  const { mutation, error, clearError } = useLoginMutation();

  const { control, handleSubmit } = useForm<LoginFormData>({
    resolver: zodResolver(loginScheme),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = handleSubmit(async (userData) => {
    await mutation.mutateAsync(userData);
  });

  return {
    control,
    onSubmit,
    mutation,
    error,
    clearError,
  };
};
