import { CalendarPlus, Plus } from "lucide-react";
import Pagesheaders from "../../../components/ui/Pagesheaders";
import { Link } from "react-router-dom";
import TicketsTable from "../components/TicketsTable";
import { Can } from "../../../shared/authorization/Can";
import { useGetCurrantUser } from "../../usersManagment/hooks/useGetCurrantUser";
import { PERMISSIONS } from "../../../shared/authorization/permissions";

function TicketsPage() {
    const { user } = useGetCurrantUser();
    return (
        <div className="mx-auto max-w-7xl space-y-7">
            <header className="flex flex-wrap items-center justify-between gap-4">
                <Pagesheaders
                    title="إدارة"
                    title2="الحجوزات"
                    des="نظّم الحجوزات وتابع أرقامها وأسماء العملاء وحالات الانتظار من مكان واحد."
                    icon={CalendarPlus}
                />
                <Can role={user?.user.role} permission={PERMISSIONS.TICKETS_CREATE}>
                    <Link
                        to="/dashboard/tickets/add"
                        className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--brand-primary)] px-4 text-sm font-bold text-zinc-950 shadow-[0_8px_24px_color-mix(in_srgb,var(--brand-primary)_16%,transparent)] transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-lime-400"
                    >
                        <Plus size={18} aria-hidden="true" />
                        <span>إضافة حجز</span>
                    </Link>
                </Can>

            </header>
            <main>
                <TicketsTable />
            </main>
        </div>
    )
}

export default TicketsPage;
