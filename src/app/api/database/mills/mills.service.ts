import { prisma } from "@/lib/prisma";
import { CreateMillsDto, UpdateMillsDto } from "./mills.validation";
import { NextRequest } from "next/server";

export const createMillsService = async (payload: CreateMillsDto) => {
    return prisma.$transaction(async (tx) => {
        const mills = await tx.milss.create({
            data: {
                warehouse: payload.warehouse,
                millsName: payload.millsName,
                continent: payload.continent,
                officePhone: payload.officePhone,
                abbrevation: payload.abbreviation,
                address: payload.address,
                freightCost: payload.freightCost
            }
        });

        if (payload.contactPersons.length) {
            const contactPersonsMills = payload.contactPersons.map((person) => ({
                ...person,
                millsId: mills.id
            }));

            await tx.contactPersonMills.createMany({ data: contactPersonsMills });
        }

        return mills;
    });
}

export const getAllMillsService = async () => {
    const mills = await prisma.milss.findMany();
    return mills;
}

export const getDetailMillsService = async (req: NextRequest) => {
    const id = req.nextUrl.pathname.split('/').pop() || '';
    const mills = await prisma.milss.findFirst({ where: { id }, include: { contactPerson: true } });
    return mills;
}

// UPDATE
export const updateMillsService = async (payload: UpdateMillsDto, req: NextRequest) => {
    const millsId = req.nextUrl.pathname.split('/').pop() || '';
    return prisma.$transaction(async (tx) => {
        // Check if mills exists
        const existingMills = await tx.milss.findUnique({
            where: { id: millsId }
        });

        if (!existingMills) {
            throw new Error('Mills not found');
        }

        // Update mills data
        const updatedMills = await tx.milss.update({
            where: { id: millsId },
            data: {
                warehouse: payload.warehouse,
                millsName: payload.millsName,
                continent: payload.continent,
                officePhone: payload.officePhone,
                abbrevation: payload.abbreviation,
                address: payload.address,
                freightCost: payload.freightCost
            }
        });

        // Handle contact persons update
        if (payload.contactPersons) {
            // Delete existing contact persons
            await tx.contactPersonMills.deleteMany({
                where: { millsId }
            });

            // Create new contact persons if any
            if (payload.contactPersons.length > 0) {
                const contactPersonsMills = payload.contactPersons.map((person) => ({
                    ...person,
                    millsId: updatedMills.id
                }));

                await tx.contactPersonMills.createMany({ 
                    data: contactPersonsMills 
                });
            }
        }

        // Return updated mills with contact persons
        return tx.milss.findUnique({
            where: { id: millsId },
            include: {
                contactPerson: true
            }
        });
    });
}

// DELETE (Hard Delete - permanently removes data)
export const deleteMillsService = async (req: NextRequest) => {
    const millsId = req.nextUrl.pathname.split('/').pop() || '';
    return prisma.$transaction(async (tx) => {
        // Check if mills exists
        const existingMills = await tx.milss.findUnique({
            where: { id: millsId }
        });

        if (!existingMills) {
            throw new Error('Mills not found');
        }

        // Delete associated contact persons first (foreign key constraint)
        await tx.contactPersonMills.deleteMany({
            where: { millsId }
        });

        // Delete the mills
        const deletedMills = await tx.milss.delete({
            where: { id: millsId }
        });

        return deletedMills;
    });
}