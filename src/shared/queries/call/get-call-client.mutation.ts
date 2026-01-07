import { useQuery } from "@tanstack/react-query";
import { getCallClient } from "../../services/call/call.service";
import { useUserStore } from "../../store/auth";

export const useGetCallClientMutation = () => {
  const { userData } = useUserStore();

  const { data, isLoading } = useQuery({
    queryKey: ["calls", "client"],
    queryFn: () => getCallClient(userData.id),
  });

  return {
    data,
    isLoading,
  };
};
