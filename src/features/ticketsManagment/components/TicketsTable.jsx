import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Ticket } from "lucide-react";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import LoadingState from "../../../components/ui/LoadingState";
import { scrollToTop } from "../../../components/scrollToTop.js";
import { useCursorPagination } from "../../../hooks/useCursorPagination";
import { useGetTickets } from "../hooks/getTickets";
import { useGetCurrantUser } from "../../usersManagment/hooks/useGetCurrantUser.js";
import LargeScreenTable from "./LargeScreenTable.jsx";
import SmallScreenTable from "./SmallScreenTable.jsx";
import FilterBySpecialties from "./FilterBySpecialties.jsx";
import FilterByDate from "./FilterByDate.jsx";
import { useDeleteTicket } from "../hooks/useDeleteTicket.js";
import { confirmAction } from "../../../components/ui/confirmAction.js";
import { toast } from "sonner";
import FilterByName from "./FilterByName.jsx";


function TicketsTable() {
    const { user: userResponse } = useGetCurrantUser();
    const currentUser = userResponse?.user ?? userResponse;
    const { deleteTicketAsync, isDeleting } = useDeleteTicket();
    const [queueId, setQueueId] = useState("");
    const [dateString, setDateString] = useState("");
    const [searchValue, setSearchValue] = useState("");
    const [customerName, setCustomerName] = useState("");
    const {
        cursor,
        hasPreviousPage,
        previousPage,
        nextPage,
        resetPagination,
    } = useCursorPagination();
    const {
        tickets,
        nextCursor,
        hasMore,
        isLoading,
        isFetching,
        isSuccess,
        isError,
        refetch,
        error,
    } = useGetTickets(cursor, 20, queueId, dateString, customerName);


    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setCustomerName(searchValue.trim());

        }, 500);

        return () => clearTimeout(timeoutId);
    }, [searchValue]);

    const handleSearchChange = (event) => {
        setSearchValue(event.target.value);
        resetPagination();
    };

    const handleDeleteTicket = async (ticket) => {
        const result = await confirmAction({
            title: "حذف الحجز؟",
            text: `هل أنت متأكد من حذف الحجز رقم ${ticket.ticketNumber}؟ لا يمكن التراجع عن هذا الإجراء.`,
            confirmText: "حذف الحجز",
            isDestructive: true,
        });
        if (!result.isConfirmed) return;

        try {
            await deleteTicketAsync(ticket._id);
        } catch (deleteError) {
            toast.error(deleteError?.message || "تعذر حذف الحجز");
        }
    };

    if (isLoading) {
        return <LoadingState message="جاري تحميل الحجوزات..." />;
    }
    if (isError) {
        return (
            <ErrorState
                title="تعذر تحميل الحجوزات"
                message={error?.message || "حاول مرة أخرى بعد قليل."}
                onRetry={refetch}
            />
        );
    }

    const hasNextPage = Boolean(nextCursor) && hasMore !== false;
    const handlePreviousPage = () => {
        if (!hasPreviousPage || isFetching) return;
        previousPage();
        scrollToTop();
    };
    const handleNextPage = () => {
        if (!hasNextPage || isFetching) return;
        nextPage(nextCursor);
        scrollToTop();
    };
    return (
        <section
            aria-labelledby="tickets-table-heading"
            className="glass-surface overflow-hidden rounded-2xl border border-white/10"
        >
            <div
                role="region"
                aria-label="تصفية وعرض الحجوزات"
                className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-6"
            >
                <div
                    role="group"
                    aria-label="فلاتر الحجوزات"
                    className="flex flex-wrap items-center w-full sm:w-225   gap-3"
                >
                    {/* filter tickets by specialties */}
                    <FilterBySpecialties
                        queueId={queueId}
                        setQueueId={setQueueId}
                        resetPagination={resetPagination}
                    />

                    {/* filter tickets by date */}
                    <FilterByDate
                        dateString={dateString}
                        setDateString={setDateString}
                        resetPagination={resetPagination}
                    />

                    {/* filter by name  */}
                    <FilterByName
                        searchValue={searchValue}
                        handleSearchChange={handleSearchChange}
                    />
                </div>

                <div
                    aria-live="polite"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/60"
                >
                    <Ticket size={14} className="text-lime-400" aria-hidden="true" />
                    <span>{tickets.length} حجزًا في الصفحة</span>
                </div>
            </div>

            {isSuccess && tickets.length === 0 ? (
                <EmptyState
                    icon={Ticket}
                    title="لا توجد حجوزات للعرض"
                    description={queueId || dateString || customerName
                        ? "لا توجد حجوزات تطابق عوامل التصفية المحددة."
                        : "ستظهر الحجوزات هنا عند إضافتها."}
                />
            ) : (
                <>
                    {/* large screen  */}
                    <LargeScreenTable
                        tickets={tickets}
                        currentUser={currentUser}
                        onDeleteTicket={handleDeleteTicket}
                        isDeletingTicket={isDeleting}
                    />

                    {/* small screen   */}
                    <SmallScreenTable
                        tickets={tickets}
                        currentUser={currentUser}
                        onDeleteTicket={handleDeleteTicket}
                        isDeletingTicket={isDeleting}
                    />
                </>
            )}

            <footer className="flex items-center justify-between gap-2 border-t border-white/10 px-3 py-3 sm:gap-3 sm:px-6">
                <button
                    type="button"
                    onClick={handlePreviousPage}
                    disabled={!hasPreviousPage || isFetching}
                    aria-label="الصفحة السابقة"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/2.5 px-2.5 text-xs font-semibold text-white/75 transition hover:border-lime-400/25 hover:bg-white/[0.05] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400 disabled:cursor-not-allowed disabled:opacity-35 sm:gap-2 sm:px-3 sm:text-sm"
                >
                    <ChevronRight size={19} aria-hidden="true" />
                    السابق
                </button>
                <span className="text-center text-[11px] text-white/45 sm:text-xs" aria-live="polite">
                    {isFetching ? "جاري تحديث النتائج..." : `${tickets.length} نتيجة`}
                </span>
                <button
                    type="button"
                    onClick={handleNextPage}
                    disabled={!hasNextPage || isFetching}
                    aria-label="الصفحة التالية"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/2.5 px-2.5 text-xs font-semibold text-white/75 transition hover:border-lime-400/25 hover:bg-white/[0.05] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400 disabled:cursor-not-allowed disabled:opacity-35 sm:gap-2 sm:px-3 sm:text-sm"
                >
                    التالي
                    <ChevronLeft size={19} aria-hidden="true" />
                </button>
            </footer>
        </section>
    );
}

export default TicketsTable;
