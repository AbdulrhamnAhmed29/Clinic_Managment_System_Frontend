import { CalendarDays, Clock3, Stethoscope, UserRound } from "lucide-react";
import { TicketActions } from "./TicketActions";
import { Can } from "../../../shared/authorization/Can";
import { PERMISSIONS } from "../../../shared/authorization/permissions";
import { formatScheduledAt } from "./formatScheduledAt";
import { getTicketStatus } from "./getTicketStatus";

function SmallScreenTable({ tickets, currentUser, onDeleteTicket, isDeletingTicket }) {
    return (
        <ul className="space-y-3 p-3 sm:hidden">
            {tickets.map((ticket) => {
                const status = getTicketStatus(ticket.status);

                return (
                    <li
                        key={ticket._id}
                        className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3.5 shadow-sm transition-colors hover:border-white/[0.14]"
                    >
                        <div className="flex min-w-0 items-start gap-3">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-lime-400/20 bg-lime-400/[0.08] text-lime-300">
                                {ticket.ticketNumber}
                            </span>
                            <div className="min-w-0 flex-1">
                                <div className="flex min-w-0 items-start justify-between gap-2">
                                    <div className="min-w-0 pt-0.5">
                                    
                                        <p className="mt-1 flex min-w-0 items-center gap-1.5 truncate text-1xl text-white/65">
                                            <UserRound size={20} className="shrink-0 text-white/40" aria-hidden="true" />
                                            <span className="truncate">{ticket.customerName || "بدون اسم"}</span>
                                        </p>
                                        <p className="mt-1 truncate text-xs text-white/50" dir="ltr">
                                            {ticket.customerPhone || "غير محدد"}
                                        </p>
                                    </div>
                                    <Can role={currentUser?.role} permission={PERMISSIONS.TICKETS_UPDATE}>
                                        <TicketActions
                                            ticketId={ticket._id}
                                            ticketNumber={ticket.ticketNumber}
                                            onDelete={() => onDeleteTicket(ticket)}
                                            isDeleting={isDeletingTicket}
                                        />
                                    </Can>
                                </div>
                                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-3">
                                    <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5 text-xs text-white/60">
                                        <CalendarDays size={13} className="shrink-0 text-white/40" aria-hidden="true" />
                                        <span className="truncate">{formatScheduledAt(ticket.scheduledAt)}</span>
                                    </span>
                                    <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5 text-xs text-white/60">
                                        <Stethoscope size={13} className="shrink-0 text-white/40" aria-hidden="true" />
                                        <span className="truncate">{ticket.queueId?.name || "غير محدد"}</span>
                                    </span>
                                    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-semibold ${status.className}`}>
                                        <Clock3 size={13} aria-hidden="true" />
                                        {status.label}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}

export default SmallScreenTable;
