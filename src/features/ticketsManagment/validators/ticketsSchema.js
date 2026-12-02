import { z } from "zod";

export const ticketsSchema = z.object({
    ticketNumber: z.coerce
        .number()
        .int("رقم الحجز يجب أن يكون رقمًا صحيحًا")
        .positive("رقم الحجز يجب أن يكون أكبر من صفر"),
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
    status: z.enum(["waiting", "serving", "in_progress", "completed", "cancelled"]),
    dateString: z
        .string()
        .regex(/^\d{4}-\d{2}-\d{2}$/, "تاريخ الحجز مطلوب"),
});