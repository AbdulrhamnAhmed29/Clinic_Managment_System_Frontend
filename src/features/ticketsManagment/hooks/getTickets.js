import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { TICKETS_KEYS } from "../../../Constants/constants";
import { ticketsServices } from "../ticketsServices/ticketsServices";

export const useGetTickets = (cursor = null, limit, queueId = "", dateString = "", customerName = "", customerPhone = "") => {
    const ticketsData = useQuery({
        queryKey: [TICKETS_KEYS.TICKETS, "list", cursor, limit, queueId, dateString, customerName, customerPhone],
        queryFn: () => {
            const params = { limit };

            if (cursor != null) params.cursor = cursor;
            if (queueId) params.queueId = queueId;
            if (dateString) params.dateString = dateString;
            if (customerName) params.customerName = customerName;
            if (customerPhone) params.customerPhone = customerPhone;

            return ticketsServices.getAll({ params });
        },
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