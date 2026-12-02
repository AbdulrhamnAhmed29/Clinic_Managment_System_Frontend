import { Stethoscope } from "lucide-react"
import { useFormContext } from "react-hook-form"
import { useGetSpecialtes } from "../../specialtiesManagement/hooks/getAllSpecialtes"
import { IconSelect } from "./IconSelect"

function SpecialtesSelectComponent() {
    const { register, formState: { errors } } = useFormContext()
    const { specialtes, isLoading, isError, error, isSuccess } = useGetSpecialtes()
    
    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor="queue" className="text-sm font-medium text-zinc-200">
                التخصص
            </label>
            <IconSelect
                icon={Stethoscope}
                id="queue"
                disabled={isLoading || isError}
                aria-invalid={Boolean(errors.queue)}
                aria-describedby={errors.queue ? "queue-error" : undefined}
                invalid={Boolean(errors.queue)}
                {...register("queue")}
            >
                <option value="" className="bg-[#101310] text-white">
                    {isLoading ? "جارٍ تحميل التخصصات..." : "اختر التخصص"}
                </option>
                {isSuccess && specialtes?.queues?.map((specialty) => (
                    <option
                        key={specialty._id}
                        value={specialty._id}
                        className="bg-[#101310] text-white"
                    >
                        {specialty.name}
                    </option>
                ))}
            </IconSelect>
            {isError && (
                <p id="queue-load-error" role="alert" className="text-xs text-red-400">
                    {error?.message || "تعذر تحميل التخصصات"}
                </p>
            )}
            {errors.queue && (
                <p id="queue-error" role="alert" className="text-xs text-red-400">
                    {errors.queue.message}
                </p>
            )}
        </div>
    )
}

export default SpecialtesSelectComponent
