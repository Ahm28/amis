import { z  } from 'zod';


export const createUserAccountDto = z.object({
    fullname: z.string().min(3, "Fullname must be at least 3 characters"),
    englishName: z.string().min(3, "English name must be at least 3 characters"),
    title: z.string().min(3, "Title must be at least 3 characters"),
    remarks: z.string().min(3, "Remarks must be at least 3 characters"),
    country: z.string().min(3, "Country must be at least 3 characters"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 characters"),
    whatsapp: z.string().min(10, "Whatsapp number must be at least 10 characters"),
    zalo: z.string().optional(),
    wechat: z.string().optional(),
})

export type CreateUserAccountDto = z.infer<typeof createUserAccountDto>