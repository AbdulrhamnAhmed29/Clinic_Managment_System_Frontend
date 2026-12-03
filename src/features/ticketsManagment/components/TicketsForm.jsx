import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CalendarDays, Phone, Ticket, UserRound } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import ErrorState from "../../../components/ui/ErrorState";
import LoadingState from "../../../components/ui/LoadingState";
import { IconInput } from "../../usersManagment/components/IconInput.jsx";
import { IconSelect } from "../../usersManagment/components/IconSelect.jsx";
import SpecialtesDropDownList from "../../usersManagment/components/SpecialtesDropDownList.jsx";
import { useAddTicket } from "../hooks/addTickets";
import { useGetTicketById } from "../hooks/getTicketById";
import { useUpdateTicket } from "../hooks/updateTickets";
import { ticketsSchema } from "../validators/ticketsSchema";



function TicketsForm({ mode = "create" }) {
    const isEdit = mode === "edit";
    console.log("TicketsForm mode:", mode, "isEdit:", isEdit); // Debugging line
    const { id } = useParams();
    const navigate = useNavigate();
    const {
        ticket: ticketResponse,
        isLoading: isTicketLoading,
        isError,
        error,
        refetch,
    } = useGetTicketById(isEdit ? id : undefined);
    const { addTicketAsync, isAdding } = useAddTicket();
    const { updateTicketAsync, isUpdating } = useUpdateTicket();
    const ticket = ticketResponse ? ticketResponse.ticket : null;

    const methods = useForm({
        defaultValues: {
            customerName: "",
            customerPhone: "",
            status: "waiting",
            scheduledAt: "",
        },
        resolver: zodResolver(ticketsSchema),
        mode: "onBlur",
    });
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = methods;
    const isSaving = isSubmitting || isAdding || isUpdating;

    useEffect(() => {
        if (!isEdit || !ticket) return;

        reset({
            ticketNumber: ticket.ticketNumber ?? "",
            customerName: ticket.customerName || "",
            customerPhone: ticket.customerPhone || "",
            status: ticket.status || "waiting",
            scheduledAt: ticket.scheduledAt ,
            queue: ticket.queueId?._id || ticket.queueId || "",
        });
    }, [isEdit, ticket, reset]);

    const handleBack = () => navigate("/dashboard/tickets");

    const onSubmit = async (data) => {
        console.log("Form data submitted:", data); // Debugging line
        try {
            const { queue, ...ticketData } = data;
            const payload = { ...ticketData, queueId: queue };

            if (isEdit) {
                await updateTicketAsync({ id, data: payload });
            } else {
                await addTicketAsync(payload);
            }
            handleBack();
        } catch (submitError) {
            toast.error(submitError?.message || "تعذر حفظ بيانات الحجز");
        }
    };

    const backButton = (
        <button
            type="button"
            onClick={handleBack}
            className="mb-4 inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.025] px-3.5 text-sm font-semibold text-white/65 transition hover:border-lime-400/25 hover:bg-white/[0.05] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400"
        >
            <ArrowRight size={17} aria-hidden="true" />
            العودة إلى الحجوزات
        </button>
    );

    if (isEdit && isTicketLoading) {
        return <div>{backButton}<LoadingState message="جاري تحميل بيانات الحجز..." /></div>;
    }

    if (isEdit && (isError || !ticket)) {
        return (
            <div>
                {backButton}
                <ErrorState
                    title="تعذر تحميل بيانات الحجز"
                    message={error?.message || "لم يتم العثور على الحجز المطلوب."}
                    onRetry={refetch}
                />
            </div>
        );
    }

    return (
        <div>
            {backButton}
            <section className="glass-surface mx-auto max-w-3xl rounded-2xl border border-white/10 p-4 sm:rounded-3xl sm:p-6 lg:p-8">
                <div className="mb-6 border-b border-white/[0.08] pb-5">
                    <h2 className="text-lg font-bold text-white sm:text-xl">
                        {isEdit ? "بيانات الحجز" : "بيانات الحجز الجديد"}
                    </h2>
                    <p className="mt-1.5 text-sm leading-6 text-white/50">
                        أدخل رقم الحجز وبيانات العميل والحالة والتاريخ.
                    </p>
                </div>

                <FormProvider {...methods}>
                    <form onSubmit={handleSubmit(onSubmit)} dir="rtl" noValidate className="text-right">
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="customer-name" className="text-sm font-semibold text-white/85">
                                    اسم العميل
                                </label>
                                <IconInput
                                    icon={UserRound}
                                    id="customer-name"
                                    type="text"
                                    autoComplete="name"
                                    placeholder="مثال: أحمد محمد"
                                    aria-invalid={Boolean(errors.customerName)}
                                    aria-describedby={errors.customerName ? "customer-name-error" : undefined}
                                    invalid={Boolean(errors.customerName)}
                                    {...register("customerName")}
                                />
                                {errors.customerName && <p id="customer-name-error" role="alert" className="text-xs text-red-400">{errors.customerName.message}</p>}
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="customer-phone" className="text-sm font-semibold text-white/85">
                                    رقم هاتف العميل
                                </label>
                                <IconInput
                                    icon={Phone}
                                    id="customer-phone"
                                    type="tel"
                                    dir="ltr"
                                    autoComplete="tel"
                                    placeholder="01012345678"
                                    className="text-left"
                                    aria-invalid={Boolean(errors.customerPhone)}
                                    aria-describedby={errors.customerPhone ? "customer-phone-error" : undefined}
                                    invalid={Boolean(errors.customerPhone)}
                                    {...register("customerPhone")}
                                />
                                {errors.customerPhone && <p id="customer-phone-error" role="alert" className="text-xs text-red-400">{errors.customerPhone.message}</p>}
                            </div>

                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="ticket-date" className="text-sm font-semibold text-white/85">
                                    تاريخ الحجز
                                </label>
                                <IconInput
                                    icon={CalendarDays}
                                    id="ticket-date"
                                    type="date"
                                    aria-invalid={Boolean(errors.scheduledAt)}
                                    aria-describedby={errors.scheduledAt ? "ticket-date-error" : undefined}
                                    invalid={Boolean(errors.scheduledAt)}
                                    {...register("scheduledAt")}
                                />
                                {errors.scheduledAt && <p id="ticket-date-error" role="alert" className="text-xs text-red-400">{errors.scheduledAt.message}</p>}
                            </div>

                            <SpecialtesDropDownList />

                            {isEdit && (
                                <div className="flex flex-col gap-1.5 sm:col-span-1">
                                    <label htmlFor="ticket-status" className="text-sm font-semibold text-white/85">
                                        الحالة
                                    </label>
                                    <IconSelect
                                        icon={Ticket}
                                        id="ticket-status"
                                        aria-invalid={Boolean(errors.status)}
                                        aria-describedby={errors.status ? "ticket-status-error" : undefined}
                                        invalid={Boolean(errors.status)}
                                        {...register("status")}
                                    >
                                        <option value="waiting" className="bg-[#101310] text-white">قيد الانتظار</option>
                                        <option value="serving" className="bg-[#101310] text-white">جاري الخدمة</option>
                                        <option value="completed" className="bg-[#101310] text-white">مكتمل</option>
                                        <option value="cancelled" className="bg-[#101310] text-white">ملغي</option>
                                        <option value="skipped" className="bg-[#101310] text-white">لم يحضر</option>
                                    </IconSelect>
                                    {errors.status && <p id="ticket-status-error" role="alert" className="text-xs text-red-400">{errors.status.message}</p>}
                                </div>
                            )}
                        </div>

                        <div className="mt-7 flex flex-col-reverse gap-3 border-t border-white/8 pt-5 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={handleBack}
                                className="min-h-11 rounded-xl border border-white/10 px-5 text-sm font-semibold text-white/70 transition hover:border-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400"
                            >
                                إلغاء
                            </button>
                            <button
                                type="submit"
                                disabled={isSaving}
                                className="min-h-11 rounded-xl bg-[var(--brand-primary)] px-6 text-sm font-bold text-zinc-950 shadow-[0_8px_24px_color-mix(in_srgb,var(--brand-primary)_16%,transparent)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isSaving
                                    ? "جاري الحفظ..."
                                    : isEdit
                                        ? "حفظ التعديلات"
                                        : "إضافة الحجز"}
                            </button>
                        </div>
                    </form>
                </FormProvider>
            </section>
        </div>
    );
}

export default TicketsForm;
