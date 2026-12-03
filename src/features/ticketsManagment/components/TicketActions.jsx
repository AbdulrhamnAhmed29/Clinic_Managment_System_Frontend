import { Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

export function TicketActions({ ticketId, ticketNumber, onDelete, isDeleting = false }) {
    return (
        <div className="flex items-center gap-2">
            <Link
                to={`/dashboard/tickets/${ticketId}/edit`}
                aria-label={`تعديل الحجز رقم ${ticketNumber}`}
                title="تعديل الحجز"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-lime-400/15 bg-lime-400/[0.04] text-lime-200/80 transition hover:border-lime-400/35 hover:bg-lime-400/[0.09] hover:text-lime-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-400"
            >
                <Pencil size={15} aria-hidden="true" />
            </Link>
            <button
                type="button"
                onClick={onDelete}
                disabled={isDeleting}
                aria-label={`حذف الحجز رقم ${ticketNumber}`}
                title="حذف الحجز"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-400/15 bg-red-400/[0.035] text-red-200/75 transition hover:border-red-400/35 hover:bg-red-400/[0.08] hover:text-red-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
                <Trash2 size={15} aria-hidden="true" />
            </button>
        </div>
    );
}