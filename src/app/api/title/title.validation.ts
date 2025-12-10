import z from "zod";

export const createTitleDto = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(3, "Description must be at least 3 characters"),
})

export const updateTitleDto = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(3, "Description must be at least 3 characters"),
})

export type CreateTitleDto = z.infer<typeof createTitleDto>;
export type UpdateTitleDto = z.infer<typeof updateTitleDto>;