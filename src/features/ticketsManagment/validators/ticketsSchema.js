import { z } from "zod";

export const ticketsSchema = z.object({
    customerName: z
        .string()
        .trim()
        .min(2, "اسم العميل يجب أن يكون حرفين على الأقل"),
    customerPhone: z
        .string()
        .trim()
        .min(7, "رقم الهاتف غير مكتمل")
        .max(20, "رقم الهاتف طويل جدًا")
        .regex(/^[+0-9()\-\s]+$/, "صيغة رقم الهاتف غير صحيحة"),
    scheduledAt: z.string().min(1, "تاريخ الحجز مطلوب"),
    queue: z.string().min(1, "القسم مطلوب"),
    status: z.enum(["waiting", "serving", "completed", "cancelled", "skipped"], {
        message: "الحالة غير صحيحة"
    })
});