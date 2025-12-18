import z from "zod";

export const CreateMillsDto = z.object({
    warehouse: z.enum(['arv', 'mills']).default('arv'),
    millsName: z.string().min(3, "Mills name must be at least 3 characters"),
    continent: z.enum(['asia', 'europe', 'north_america', 'south_america', 'africa', 'oceania']).default('asia'),
    officePhone: z.string().min(3, "Office phone must be at least 3 characters"),
    abbreviation: z.string().min(3, "Abbreviation must be at least 3 characters"),
    address: z.string().min(3, "Address must be at least 3 characters"),
    contactPersons: z.array(z.object({
        name: z.string().min(3, "Name must be at least 3 characters"),
        email: z.string().email("Invalid email address"),
        phone: z.string().min(3, "Phone must be at least 3 characters"),
        whatsapp: z.string().min(3, "Phone must be at least 3 characters"),
        zalo: z.string().optional(),
        wechat: z.string().optional(),
    })),
    freightCost: z.string().min(3, "Freight cost must be at least 3 characters"),
})

export const UpdateMillsDto = z.object({
    warehouse: z.enum(['arv', 'mills']).default('arv'),
    millsName: z.string().min(3, "Mills name must be at least 3 characters"),
    continent: z.enum(['asia', 'europe', 'north_america', 'south_america', 'africa', 'oceania']).default('asia'),
    officePhone: z.string().min(3, "Office phone must be at least 3 characters"),
    abbreviation: z.string().min(3, "Abbreviation must be at least 3 characters"),
    address: z.string().min(3, "Address must be at least 3 characters"),
    freightCost: z.string().min(3, "Freight cost must be at least 3 characters"),
    contactPersons: z.array(z.object({
        name: z.string().min(3, "Name must be at least 3 characters"),
        email: z.string().email("Invalid email address"),
        phone: z.string().min(3, "Phone must be at least 3 characters"),
        whatsapp: z.string().min(3, "Phone must be at least 3 characters"),
        zalo: z.string().optional(),
        wechat: z.string().optional(),
    })),
})

export type CreateMillsDto = z.infer<typeof CreateMillsDto>
export type UpdateMillsDto = z.infer<typeof UpdateMillsDto>