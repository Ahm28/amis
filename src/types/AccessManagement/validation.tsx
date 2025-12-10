import z from "zod";

export const CreateTitleSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(3, "Description must be at least 3 characters"),
})

export const UpdateTitleSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(3, "Description must be at least 3 characters"),
})

export type CreateTitleSchema = z.infer<typeof CreateTitleSchema>;
export type UpdateTitleSchema = z.infer<typeof UpdateTitleSchema>;