import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRegisterMutation } from "../../shared/queries/auth/register.mutation";
import { RegisterFormData, registerScheme } from "./register.scheme";

export const useRegister = () => {
  const { mutation, error, clearError } = useRegisterMutation();

  const { control, handleSubmit } = useForm<RegisterFormData>({
    resolver: zodResolver(registerScheme),
    defaultValues: {
      email: "",
      name: "",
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
