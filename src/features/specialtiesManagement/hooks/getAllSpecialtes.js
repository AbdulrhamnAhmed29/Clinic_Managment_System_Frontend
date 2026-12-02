import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { SPEIALTES_KEYS } from "../../../Constants/constants";
import { Specialtes } from "../services/specialtesServices";

export const useGetSpecialtes = () => {
    const query = useQuery({
        queryKey: [SPEIALTES_KEYS.SPECIALTES],
        queryFn: () => Specialtes.getAll(),
        placeholderData: keepPreviousData,
    });
    return {
        specialtes: query.data ?? [],
        isLoading: query.isLoading,
        isError: query.isError,
        error: query.error,
        isSuccess: query.isSuccess,
        isPlaceholderData: query.isPlaceholderData,
        refetch: query.refetch,
    };
};