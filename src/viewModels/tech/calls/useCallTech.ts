import { useGetCallTechMutation } from "../../../shared/queries/call/get-call-tech.mutation";
import { useUpdateCallMutation } from "../../../shared/queries/call/update-call.mutation";

export const useCallTech = () => {
  const { data, isLoading } = useGetCallTechMutation();
  const { error, mutation } = useUpdateCallMutation();

  const CallsInService = data
    ? data.calls?.filter((item) => item.status === "EM_ATENDIMENTO")
    : [];

  const CallsOpen = data
    ? data.calls?.filter((item) => item.status === `ABERTO`)
    : [];

  const CallsFinished = data
    ? data.calls?.filter((item) => item.status === "ENCERRADO")
    : [];

  const onSubmit = async (callData) => {
    let callRequest;

    if (callData.status === "ABERTO") {
      callRequest = {
        ...callData,
        status: "EM_ATENDIMENTO",
      };
    } else if (callData.status === "EM_ATENDIMENTO") {
      callRequest = {
        ...callData,
        status: "ENCERRADO",
      };
    }
    await mutation.mutateAsync(callRequest);
  };

  return {
    isLoading,
    CallsFinished,
    CallsInService,
    CallsOpen,
    error,
    onSubmit,
  };
};
