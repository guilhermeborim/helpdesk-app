import { useQuery } from "@tanstack/react-query";
import { clients } from "../../services/users/users.service";

export const useGetClientsMutation = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["clients"],
    queryFn: () => clients(),
  });

  return {
    data,
    isLoading,
  };
};
