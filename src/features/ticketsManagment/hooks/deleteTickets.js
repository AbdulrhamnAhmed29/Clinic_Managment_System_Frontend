import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { TICKETS_KEYS } from "../../../Constants/constants";
import { ticketsServices } from "../ticketsServices/ticketsServices";

export const useDeleteTicket = () => {
    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: (ticketId) => ticketsServices.delete(ticketId),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: [TICKETS_KEYS.TICKETS],
            });
            toast.success("تم حذف التذكرة بنجاح");
        },
    });

    return {
        deleteTicket: mutation.mutate,
        deleteTicketAsync: mutation.mutateAsync,
        isDeleting: mutation.isPending,
        isSuccess: mutation.isSuccess,
        isError: mutation.isError,
        error: mutation.error,
    };
};