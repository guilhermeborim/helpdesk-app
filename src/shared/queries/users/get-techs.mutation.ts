import { useQuery } from "@tanstack/react-query";
import { techs } from "../../services/users/users.service";

export const useGetTechsMutation = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["techs"],
    queryFn: () => techs(),
  });

  return {
    data,
    isLoading,
  };
};
