const ticketStatuses = {
    waiting: {
        label: "قيد الانتظار",
        className: "border-amber-400/20 bg-amber-400/[0.08] text-amber-200",
    },
    serving: {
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
      skipped: {
        label: "لم يحضر",
        className: "border-red-400/20 bg-red-400/[0.08] text-red-200",
    },
};

 export function getTicketStatus(status) {
    const normalizedStatus = String(status || "").toLowerCase();
    return ticketStatuses[normalizedStatus] || {
        label: status?.replace(/_/g, " ") || "غير محددة",
        className: "border-white/10 bg-white/[0.03] text-white/65",
    };
}