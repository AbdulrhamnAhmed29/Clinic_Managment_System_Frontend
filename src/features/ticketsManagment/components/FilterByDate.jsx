
function FilterByDate({ dateString ,setDateString, resetPagination}) {
    const handleDateChange = (event) => {
        setDateString(event.target.value);
        resetPagination();
    };
    return (
        <div className="w-full sm:w-56">
            <label
                htmlFor="ticket-date-filter"
                className="mb-1.5 block text-sm font-medium text-white/70"
            >
                اختر بالتاريخ
            </label>
            <input
                id="ticket-date-filter"
                type="date"
                value={dateString}
                onChange={handleDateChange}
                aria-label="تصفية الحجوزات حسب التاريخ"
                className="h-12 w-full rounded-xl border border-[color-mix(in_srgb,var(--brand-primary)_32%,transparent)] bg-transparent px-4 text-sm text-white outline-none transition hover:border-[color-mix(in_srgb,var(--brand-primary)_58%,transparent)] focus:border-[var(--brand-primary)] focus:ring-4 focus:ring-[color-mix(in_srgb,var(--brand-primary)_16%,transparent)]"
            />
        </div>
    )
}

export default FilterByDate
