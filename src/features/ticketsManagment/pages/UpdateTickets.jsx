import { Pencil } from "lucide-react";
import Pagesheaders from "../../../components/ui/Pagesheaders";
import TicketsForm from "../components/TicketsForm";

function UpdateTickets() {
    return (
        <div className="mx-auto max-w-7xl space-y-6">
            <Pagesheaders
                title="تعديل"
                title2="حجز"
                des="حدّث بيانات العميل والحالة وتاريخ الحجز."
                icon={Pencil}
            />
            <TicketsForm mode="edit" />
        </div>
    );
}

export default UpdateTickets;
