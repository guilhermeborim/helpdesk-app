import { useQuery } from "@tanstack/react-query";
import { getService } from "../../services/services/services.service";

export const useGetServiceMutation = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["services"],
    queryFn: () => getService(),
  });

  return {
    data,
    isLoading,
  };
};
