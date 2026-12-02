import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { TICKETS_KEYS } from "../../../Constants/constants";
import { ticketsServices } from "../ticketsServices/ticketsServices";

export const useGetTickets = ( cursor = null, limit) => {
    const ticketsData = useQuery({
        queryKey: [TICKETS_KEYS.TICKETS, "list", cursor, limit],
        queryFn: () => ticketsServices.getAll(
            cursor == null ? { params: {  limit } } : { params: {  cursor, limit } }
        ),
        placeholderData: keepPreviousData,
    });

    return {
        tickets: ticketsData.data?.tickets ?? [],
        nextCursor: ticketsData.data?.nextCursor ?? null,
        hasMore: ticketsData.data?.hasNextPage ?? ticketsData.data?.hasMore ?? false,
        isLoading: ticketsData.isLoading,
        isFetching: ticketsData.isFetching,
        isSuccess: ticketsData.isSuccess,
        isError: ticketsData.isError,
        error: ticketsData.error,
        refetch: ticketsData.refetch,
    };
};