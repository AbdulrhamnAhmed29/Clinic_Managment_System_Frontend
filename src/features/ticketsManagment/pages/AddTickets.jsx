import { CalendarPlus } from "lucide-react";
import Pagesheaders from "../../../components/ui/Pagesheaders";
import TicketsForm from "../components/TicketsForm";

function AddTickets() {
    return (
        <div className="mx-auto max-w-7xl space-y-6">
            <Pagesheaders
                title="إضافة"
                title2="حجز"
                des="أضف حجزًا جديدًا وبيانات العميل وحالة الحجز."
                icon={CalendarPlus}
            />
            <TicketsForm mode="create" />
        </div>
    );
}

export default AddTickets;
