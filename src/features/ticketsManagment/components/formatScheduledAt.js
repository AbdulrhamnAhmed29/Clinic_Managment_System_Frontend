export function formatScheduledAt(scheduledAt) {
    if (!scheduledAt) return "غير محدد";

    const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(scheduledAt));
    const date = dateOnly
        ? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]))
        : new Date(scheduledAt);

    if (Number.isNaN(date.getTime())) return "غير محدد";

    return new Intl.DateTimeFormat("ar-EG", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(date);
}
