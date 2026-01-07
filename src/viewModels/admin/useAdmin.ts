import {zodResolver} from "@hookform/resolvers/zod";
import {useEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {useRegisterMutation} from "../../shared/queries/auth/register.mutation";
import {useGetCallMutation} from "../../shared/queries/call/get-call.mutation";
import {useCreateServiceMutation} from "../../shared/queries/services/create-service.mutation";
import {useGetServiceMutation} from "../../shared/queries/services/get-service.mutation";
import {useGetClientsMutation} from "../../shared/queries/users/get-clients.mutation";
import {useGetTechsMutation} from "../../shared/queries/users/get-techs.mutation";
import {ServiceFormData, serviceScheme} from "./services/Service.scheme";
import {TechFormData, techScheme} from "./techs/tech.scheme";

export const useAdmin = () => {
  const { data, isLoading } = useGetCallMutation();
  const { data: dataTechs, isLoading: isLoadingTechs } = useGetTechsMutation();
  const { data: dataClients, isLoading: isLoadingClients } =
    useGetClientsMutation();
  const { data: dataServices, isLoading: isLoadingServices } =
    useGetServiceMutation();
  const { mutation, error } = useCreateServiceMutation();
  const { mutation: mutationTech, error: errorTech } = useRegisterMutation();

  const [modalCreateService, setModalCreateService] = useState(false);
  const [modalCreateTech, setModalCreateTech] = useState(false);

  useEffect(() => {
    if (!modalCreateService) {
      reset();
    }
    if (!modalCreateTech) {
      resetTech();
    }
  }, [modalCreateService, modalCreateTech]);

  const { control, handleSubmit, reset } = useForm<ServiceFormData>({
    resolver: zodResolver(serviceScheme),
    defaultValues: {
      name: "",
      price: "",
    },
  });

  const {
    control: controlTech,
    handleSubmit: handleSubmitTech,
    reset: resetTech,
  } = useForm<TechFormData>({
    resolver: zodResolver(techScheme),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "TECNICO",
    },
  });

  const onSubmit = handleSubmit(async (serviceData) => {
    const NumberPrice = Number(serviceData.price);
    const requestData = {
      name: serviceData.name,
      price: NumberPrice,
    };
    const response = await mutation.mutateAsync(requestData);
    if (response === 201) {
      setModalCreateService(false);
    }
  });

  const onSubmitTech = handleSubmitTech(async (techData) => {
    const response = await mutationTech.mutateAsync(techData);
    console.log(response);
    if (response === 201) {
      setModalCreateTech(false);
    }
  });

  return {
    data,
    isLoading,
    dataTechs,
    isLoadingTechs,
    dataClients,
    isLoadingClients,
    dataServices,
    isLoadingServices,
    setModalCreateService,
    modalCreateService,
    error,
    onSubmit,
    control,
    onSubmitTech,
    controlTech,
    errorTech,
    setModalCreateTech,
    modalCreateTech,
  };
};
