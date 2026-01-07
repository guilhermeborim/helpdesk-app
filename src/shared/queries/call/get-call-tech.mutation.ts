import { useQuery } from "@tanstack/react-query";
import { getCallTech } from "../../services/call/call.service";
import { useUserStore } from "../../store/auth";

export const useGetCallTechMutation = () => {
  const { userData } = useUserStore();

  const { data, isLoading } = useQuery({
    queryKey: ["calls", "tech"],
    queryFn: () => getCallTech(userData.id),
  });

  return {
    data,
    isLoading,
  };
};
