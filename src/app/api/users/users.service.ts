import { prisma } from "@/lib/prisma";
import { CreateUserAccountDto } from "./users.validation";
import { AppError } from "@/lib/errors/AppError";
import { hashPassword } from "@/lib/bcrypt";

export const createUserAccountService = async (payload: CreateUserAccountDto) => {
    try {
        // Check Email if exists 
        const checkEmail = await findUserbyEmail(payload.email)

        if (checkEmail) {
            throw new AppError("Email already exists!", 400, false)
        }

        // Create User
        const user = await prisma.user.create({
            data: {
                ...payload,
                password: await hashPassword(payload.password),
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

export const findUserbyEmail = async (email: string) => {
    const user = await prisma.user.findFirst({
        where: {
            email
        }
    })
    return user
}   