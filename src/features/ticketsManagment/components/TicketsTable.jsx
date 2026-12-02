import { ChevronLeft, ChevronRight, Clock3, Pencil, Ticket, Trash2, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import EmptyState from "../../../components/ui/EmptyState";
import ErrorState from "../../../components/ui/ErrorState";
import LoadingState from "../../../components/ui/LoadingState";
import { scrollToTop } from "../../../components/scrollToTop.js";
import { useCursorPagination } from "../../../hooks/useCursorPagination";
import { useGetTickets } from "../hooks/getTickets";

const ticketStatuses = {
    waiting: {
        label: "قيد الانتظار",
        className: "border-amber-400/20 bg-amber-400/[0.08] text-amber-200",
    },
    serving: {
        label: "جاري الخدمة",
        className: "border-sky-400/20 bg-sky-400/[0.08] text-sky-200",
    },
    in_progress: {
        label: "جاري الخدمة",
        className: "border-sky-400/20 bg-sky-400/[0.08] text-sky-200",
    },
    completed: {
        label: "مكتمل",
        className: "border-lime-400/20 bg-lime-400/[0.08] text-lime-200",
    },
    cancelled: {
        label: "ملغي",
        className: "border-red-400/20 bg-red-400/[0.08] text-red-200",
    },
};

function getTicketStatus(status) {
    const normalizedStatus = String(status || "").toLowerCase();
    return ticketStatuses[normalizedStatus] || {
        label: status?.replace(/_/g, " ") || "غير محددة",
        className: "border-white/10 bg-white/[0.03] text-white/65",
    };
}

function TicketActions({ ticketId, ticketNumber }) {
    return (
        <div className="flex items-center gap-2">
            <Link
                to={`/dashboard/tickets/${ticketId}/edit`}
                aria-label={`تعديل الحجز رقم ${ticketNumber}`}
                title="تعديل الحجز"
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-lime-400/15 bg-lime-400/[0.04] px-3 text-xs font-semibold text-lime-200/80 transition hover:border-lime-400/35 hover:bg-lime-400/[0.09] hover:text-lime-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400"
            >
                <Pencil size={15} aria-hidden="true" />
                <span className="hidden md:inline">تعديل</span>
            </Link>
            <button
                type="button"
                aria-label={`حذف الحجز رقم ${ticketNumber}`}
                title="حذف الحجز"
                className="inline-flex h-9 items-center gap-2 rounded-lg border border-red-400/15 bg-red-400/[0.035] px-3 text-xs font-semibold text-red-200/75 transition hover:border-red-400/35 hover:bg-red-400/[0.08] hover:text-red-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
            >
                <Trash2 size={15} aria-hidden="true" />
                <span className="hidden md:inline">حذف</span>
            </button>
        </div>
    );
}

function TicketsTable() {
    const {
        cursor,
        hasPreviousPage,
        previousPage,
        nextPage,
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
    } = useGetTickets( cursor, 20);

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

    if (isSuccess && tickets.length === 0) {
        return (
            <EmptyState
                icon={Ticket}
                title="لا توجد حجوزات للعرض"
                description="ستظهر الحجوزات هنا عند إضافتها."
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
            <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-6">
                <div>
                    <h2 id="tickets-table-heading" className="font-bold text-white">
                        قائمة الحجوزات
                    </h2>
                    <p className="mt-1 text-sm text-white/50">
                        أرقام الحجوزات والعملاء وحالة كل حجز
                    </p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/60">
                    <Ticket size={14} className="text-lime-400" aria-hidden="true" />
                    <span>{tickets.length} حجزًا في الصفحة</span>
                </div>
            </header>

            {/* large screen  */}
            <div className="hidden overflow-x-auto sm:block">
                <table className="w-full min-w-[680px] border-separate border-spacing-0 text-right">
                    <thead className="bg-white/[0.035] text-[13px] font-bold text-white/60">
                        <tr>
                            <th scope="col" className="border-b border-white/10 px-6 py-4">
                                رقم الحجز
                            </th>
                            <th scope="col" className="border-b border-white/10 px-6 py-4">
                                اسم العميل
                            </th>
                            <th scope="col" className="border-b border-white/10 px-6 py-4">
                                الحالة
                            </th>
                            <th scope="col" className="border-b border-white/10 px-6 py-4">
                                الإجراءات
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {tickets.map((ticket) => {
                            const status = getTicketStatus(ticket.status);

                            return (
                                <tr
                                    key={ticket._id}
                                    className="transition-colors hover:bg-lime-400/[0.035] [&:last-child>td]:border-b-0"
                                >
                                    <td className="border-b border-white/[0.06] px-6 py-4">
                                        <span
                                            aria-label={`رقم الحجز ${ticket.ticketNumber}`}
                                            className="inline-flex items-center gap-2 rounded-lg border border-lime-400/20 bg-lime-400/[0.08] px-3 py-2 font-mono text-sm font-extrabold tracking-wide text-lime-200"
                                        >
                                            <Ticket size={16} className="text-lime-300" aria-hidden="true" />
                                            <bdi>#{ticket.ticketNumber}</bdi>
                                        </span>
                                    </td>
                                    <td className="border-b border-white/[0.06] px-6 py-4">
                                        <div className="inline-flex items-center gap-2.5 text-1xl text-white/80">
                                            <UserRound size={17} className="text-white/40" aria-hidden="true" />
                                            <span>{ticket.customerName || "بدون اسم"}</span>
                                        </div>
                                    </td>
                                    <td className="border-b border-white/[0.06] px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${status.className}`}>
                                            <Clock3 size={13} aria-hidden="true" />
                                            {status.label}
                                        </span>
                                    </td>
                                    <td className="border-b border-white/[0.06] px-6 py-4">
                                        <TicketActions ticketId={ticket._id} ticketNumber={ticket.ticketNumber} />
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* small screen   */}
            <ul className="space-y-3 p-3 sm:hidden">
                {tickets.map((ticket) => {
                    const status = getTicketStatus(ticket.status);

                    return (
                        <li
                            key={ticket._id}
                            className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 transition-colors hover:border-white/[0.14]"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                    <p className="text-[15px] font-medium text-white/45">رقم الحجز</p>
                                    <span
                                        aria-label={`رقم الحجز ${ticket.ticketNumber}`}
                                        className="mt-1 inline-flex items-center gap-1.5 rounded-lg border border-lime-400/20 bg-lime-400/[0.08] px-2.5 py-1.5 font-mono text-sm font-extrabold tracking-wide text-lime-200"
                                    >
                                        <Ticket size={14} className="text-lime-300 " aria-hidden="true" />
                                        <bdi >#{ticket.ticketNumber}</bdi>
                                    </span>
                                    <p className="mt-1.5 flex min-w-0 items-center gap-2 text-sm text-white/65">
                                        <UserRound size={15} className="shrink-0 text-white/40" aria-hidden="true" />
                                        <span className="truncate">{ticket.customerName || "بدون اسم"}</span>
                                    </p>
                                </div>
                                <span className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold ${status.className}`}>
                                    <Clock3 size={12} aria-hidden="true" />
                                    {status.label}
                                </span>
                            </div>
                            <div className="mt-3 flex justify-end border-t border-white/[0.06] pt-3">
                                <TicketActions ticketId={ticket._id} ticketNumber={ticket.ticketNumber} />
                            </div>
                        </li>
                    );
                })}
            </ul>

            <footer className="flex items-center justify-between gap-2 border-t border-white/10 px-3 py-3 sm:gap-3 sm:px-6">
                <button
                    type="button"
                    onClick={handlePreviousPage}
                    disabled={!hasPreviousPage || isFetching}
                    aria-label="الصفحة السابقة"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.025] px-2.5 text-xs font-semibold text-white/75 transition hover:border-lime-400/25 hover:bg-white/[0.05] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400 disabled:cursor-not-allowed disabled:opacity-35 sm:gap-2 sm:px-3 sm:text-sm"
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
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.025] px-2.5 text-xs font-semibold text-white/75 transition hover:border-lime-400/25 hover:bg-white/[0.05] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400 disabled:cursor-not-allowed disabled:opacity-35 sm:gap-2 sm:px-3 sm:text-sm"
                >
                    التالي
                    <ChevronLeft size={19} aria-hidden="true" />
                </button>
            </footer>
        </section>
    );
}

export default TicketsTable;
