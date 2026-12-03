import { useGetSpecialtes } from "../../specialtiesManagement/hooks/getAllSpecialtes";
import { IconSelect } from "../../usersManagment/components/IconSelect"
import { Stethoscope } from "lucide-react";

function FilterBySpecialties({ resetPagination, setQueueId  ,queueId}) {

    const {
        specialtes,
        isLoading: isSpecialtesLoading,
        isError: isSpecialtesError,
        error: specialtesError,
    } = useGetSpecialtes();
    const handleQueueChange = (event) => {
        setQueueId(event.target.value);
        resetPagination();
    };
    return (

        <div className="w-full sm:w-56">
            <label
                htmlFor="ticket-queue-filter"
                className="mb-1.5 block text-sm font-medium text-white/70"
            >
                اختر التخصص
            </label>
            <IconSelect
                icon={Stethoscope}
                id="ticket-queue-filter"
                value={queueId}
                onChange={handleQueueChange}
                disabled={isSpecialtesLoading}
                aria-label="تصفية الحجوزات حسب القسم"
            >
                <option value="" className="bg-[#101310] text-white">
                    {isSpecialtesLoading ? "جارٍ تحميل التخصصات..." : "كل التخصصات"}
                </option>
                {specialtes?.queues?.map((specialty) => (
                    <option key={specialty._id} value={specialty._id} className="bg-[#101310] text-white">
                        {specialty.name}
                    </option>
                ))}
            </IconSelect>
            {isSpecialtesError && (
                <p role="alert" className="mt-1 text-xs text-red-400">
                    {specialtesError?.message || "تعذر تحميل التخصصات"}
                </p>
            )}
        </div>
    )
}

export default FilterBySpecialties
