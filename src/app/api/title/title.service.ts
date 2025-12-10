import { prisma } from "@/lib/prisma"
import { CreateTitleDto } from "./title.validation"

export const getAllTitleService = async () => {
    const title = await prisma.title.findMany();
    return title;
}

export const createTitleService = async (payload: CreateTitleDto) => {
    const title = await prisma.title.create({ 
        data: {
            title: payload.title,
            desription: payload.description
        },
    });
    return title;
}

export const findTitleService = async ({ id } : { id: string }) => {
    const title = await prisma.title.findFirst({ where: { id } });
    return title;
}

