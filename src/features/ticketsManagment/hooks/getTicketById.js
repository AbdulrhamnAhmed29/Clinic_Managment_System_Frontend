import { useQuery } from "@tanstack/react-query";
import { TICKETS_KEYS } from "../../../Constants/constants";
import { ticketsServices } from "../ticketsServices/ticketsServices";

export const useGetTicketById = (id) => {
    const ticketData = useQuery({
        queryKey: [TICKETS_KEYS.TICKETS, "detail", id],
        queryFn: () => ticketsServices.getById(id),
        enabled: !!id,
    });

    return {
        ticket: ticketData.data,
        isLoading: ticketData.isLoading,
        isError: ticketData.isError,
        error: ticketData.error,
        refetch: ticketData.refetch,
    };
};