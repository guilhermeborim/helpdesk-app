import { zodResolver } from "@hookform/resolvers/zod";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { ActionProps } from "../../../components/Swipeable/actions";
import { ServiceInterface } from "../../../shared/interfaces/service";
import { useCreateCallMutation } from "../../../shared/queries/call/create-call.mutation";
import { useGetCallClientMutation } from "../../../shared/queries/call/get-call-client.mutation";
import { useGetServiceMutation } from "../../../shared/queries/services/get-service.mutation";
import { useUserStore } from "../../../shared/store/auth";
import { CallFormData, callScheme } from "./Call.scheme";

export const useCall = () => {
  const { data, isLoading } = useGetCallClientMutation();
  const { data: dataService } = useGetServiceMutation();
  const { mutation, clearError, error } = useCreateCallMutation();
  const { userData } = useUserStore();
  const [selectedCategory, setSelectedCategory] = useState("");
  const [filterCategory, setFilterCategory] = useState<ServiceInterface | null>(
    null
  );

  useFocusEffect(
    useCallback(() => {
      reset({
        clientId: userData.id,
        description: "",
        name: "",
        serviceId: "",
      });

      setSelectedCategory("");
      setFilterCategory(null);
    }, [])
  );

  useEffect(() => {
    if (selectedCategory !== "") {
      const category = dataService.services.filter(
        (item) => item.id === selectedCategory
      );
      setFilterCategory(category[0]);
    } else {
      setFilterCategory(null);
    }
  }, [selectedCategory]);

  const { control, handleSubmit, reset } = useForm<CallFormData>({
    resolver: zodResolver(callScheme),
    defaultValues: {
      clientId: userData.id,
      description: "",
      name: "",
      serviceId: "",
    },
  });

  const onSubmit = handleSubmit(async (callData) => {
    const response = await mutation.mutateAsync(callData);
    if (response === 201) {
      router.push("/(private)/(client)/calls");
    }
    setSelectedCategory("");
    setFilterCategory(null);
  });

  const ACTIONS: [ActionProps, ...ActionProps[]] = [
    {
      icon: "trash-outline",
      colorIcon: "red",
      onPress: (id) => console.log("Excluir", id),
    },
    {
      icon: "pencil-outline",
      colorIcon: "gray",
      onPress: () => console.log("Editar"),
    },
  ];

  return {
    data,
    dataService,
    control,
    onSubmit,
    setSelectedCategory,
    filterCategory,
    error,
    clearError,
    isLoading,
    ACTIONS,
  };
};
