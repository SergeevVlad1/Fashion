import { useQuery } from "@tanstack/react-query";
import { EMethod, ResponseHandler } from "../shared/shared.functions";

export const useFetchCatalog = () => {
  return useQuery({
    queryKey: ["catalog"],
    queryFn: async () => {
      const response = await ResponseHandler({
        url: "https://684fed86e7c42cfd17969bbb.mockapi.io/eco",
        method: EMethod.GET,
      });
      return response;
    },
  });
};
