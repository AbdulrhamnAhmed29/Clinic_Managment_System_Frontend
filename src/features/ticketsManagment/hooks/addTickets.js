import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { TICKETS_KEYS } from "../../../Constants/constants";
import { ticketsServices } from "../ticketsServices/ticketsServices";

export const useAddTicket = () => {
    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: (ticketData) => ticketsServices.create(ticketData),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: [TICKETS_KEYS.TICKETS],
            });
            toast.success("تمت إضافة التذكرة بنجاح");
        },
    });

    return {
        addTicket: mutation.mutate,
        addTicketAsync: mutation.mutateAsync,
        isAdding: mutation.isPending,
        isSuccess: mutation.isSuccess,
        isError: mutation.isError,
        error: mutation.error,
    };
};