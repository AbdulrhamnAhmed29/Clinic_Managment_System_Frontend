import { CalendarDays, Clock3, Stethoscope, UserRound } from "lucide-react";
import { Can } from "../../../shared/authorization/Can";
import { TicketActions } from "./TicketActions";
import { getTicketStatus } from "./getTicketStatus";
import { PERMISSIONS } from "../../../shared/authorization/permissions";
import { formatScheduledAt } from "./formatScheduledAt";

function LargeScreenTable({ tickets, currentUser, onDeleteTicket, isDeletingTicket }) {

  return (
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
                                        موعد الحجز
                                    </th>
                                    <th scope="col" className="border-b border-white/10 px-6 py-4">
                                        القسم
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
                                                    <bdi>{ticket.ticketNumber}</bdi>
                                                </span>
                                            </td>
                                            <td className="border-b border-white/[0.06] px-6 py-4">
                                                <div className="inline-flex items-start gap-2.5 text-sm text-white/80">
                                                    <UserRound size={17} className="text-white/40" aria-hidden="true" />
                                                    <div className="flex min-w-0 flex-col gap-1">
                                                        <span>{ticket.customerName || "بدون اسم"}</span>
                                                        <span className="text-xs text-white/50" dir="ltr">
                                                            {ticket.customerPhone || "غير محدد"}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="border-b border-white/[0.06] px-6 py-4">
                                                <div className="inline-flex items-center gap-2 text-sm text-white/70">
                                                    <CalendarDays size={15} className="shrink-0 text-white/40" aria-hidden="true" />
                                                    <span>{formatScheduledAt(ticket.scheduledAt)}</span>
                                                </div>
                                            </td>
                                            <td className="border-b border-white/[0.06] px-6 py-4">
                                                <div className="inline-flex max-w-[220px] items-center gap-2 text-sm text-white/70">
                                                    <Stethoscope size={16} className="shrink-0 text-white/40" aria-hidden="true" />
                                                    <span className="truncate">{ticket.queueId?.name || "غير محدد"}</span>
                                                </div>
                                            </td>
                                            <td className="border-b border-white/[0.06] px-6 py-4">
                                                <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${status.className}`}>
                                                    <Clock3 size={13} aria-hidden="true" />
                                                    {status.label}
                                                </span>
                                            </td>
                                            <td className="border-b border-white/[0.06] px-6 py-4">
                                                <Can role={currentUser?.role} permission={PERMISSIONS.TICKETS_UPDATE}>
                                                    <TicketActions
                                                        ticketId={ticket._id}
                                                        ticketNumber={ticket.ticketNumber}
                                                        onDelete={() => onDeleteTicket(ticket)}
                                                        isDeleting={isDeletingTicket}
                                                    />
                                                </Can>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
  )
}

export default LargeScreenTable
