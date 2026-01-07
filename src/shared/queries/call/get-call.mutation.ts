import { useQuery } from "@tanstack/react-query";
import { getCall } from "../../services/call/call.service";

export const useGetCallMutation = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["calls"],
    queryFn: () => getCall(),
  });

  return {
    data,
    isLoading,
  };
};
