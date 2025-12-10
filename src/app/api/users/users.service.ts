import { prisma } from "@/lib/prisma";
import { CreateUserAccountDto } from "./users.validation";
import { AppError } from "@/lib/errors/AppError";
import { hashPassword } from "@/lib/bcrypt";
import { findTitleService } from "../title/title.service";

export const createUserAccountService = async (payload: CreateUserAccountDto) => {
    try {
        // Check Email if exists 
        const checkEmail = await findUserbyEmail(payload.email)

        if (checkEmail) {
            throw new AppError("Email already exists!", 400, false)
        }

        const checkTitle = findTitleService({ id: payload.title })

        if (!checkTitle) {
            throw new AppError("Title not found!", 400, false)
        }

        // Create User
        const user = await prisma.user.create({
            data: {
                email: payload.email,
                fullname: payload.fullname,
                englishName: payload.englishName,
                remarks: payload?.remarks,
                country: payload?.country,
                phone: payload?.phone,
                whatsapp: payload?.whatsapp,
                zalo: payload?.zalo,
                wechat: payload?.wechat,
                password: await hashPassword("password"),
                title: {
                    connect: { id: (await checkTitle)?.id },
                }
            }
        })
        return user
    } catch (error) {
        // Log Error Service
        console.log('User - Error Create Account Service: ', error);
        // Throw Error
        throw new AppError(error instanceof AppError ? error.message : 'Something went wrong', error instanceof AppError ? error.statusCode : 500, error instanceof AppError ? error.isOperational : true)
    }
}

export const getAllUsersService = async () => {
    const users = await prisma.user.findMany({
        include: {
            title: true
        }
    })

    return users
}

export const findUserbyEmail = async (email: string) => {
    const user = await prisma.user.findFirst({
        where: {
            email
        }
    })
    return user
}   