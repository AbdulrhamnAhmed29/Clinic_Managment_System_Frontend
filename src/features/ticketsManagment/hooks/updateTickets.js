import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { TICKETS_KEYS } from "../../../Constants/constants";
import { ticketsServices } from "../ticketsServices/ticketsServices";

export const useUpdateTicket = () => {
    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: ({ id, data }) => ticketsServices.update(id, data),
        onSuccess: async (updatedTicket, variables) => {
            await queryClient.invalidateQueries({
                queryKey: [TICKETS_KEYS.TICKETS, variables.id],
            });
            queryClient.setQueryData(
                [TICKETS_KEYS.TICKETS, "detail", variables.id],
                updatedTicket
            );
            toast.success("تم تحديث التذكرة بنجاح");
        },
    });

    return {
        updateTicket: mutation.mutate,
        updateTicketAsync: mutation.mutateAsync,
        isUpdating: mutation.isPending,
        isSuccess: mutation.isSuccess,
        isError: mutation.isError,
        error: mutation.error,
    };
};