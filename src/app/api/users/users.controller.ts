'use server'
import { NextRequest, NextResponse } from "next/server";
import { createUserAccountDto } from "./users.validation";
import { AppError } from "@/lib/errors/AppError";
import { createUserAccountService } from "./users.service";
import { errorResponse, successResponse } from "@/lib/response";

export async function CreateUserAccount(req: NextRequest) {
    try {
        console.log('User - Start handle create user account');
        const startTime = Date.now();

        const payload = await req.json()
        const parsed = createUserAccountDto.safeParse(payload)

        if (!parsed.success) throw new AppError(parsed.error.message, 400, false)

        const user = await createUserAccountService(parsed.data)

        const endTime = Date.now();
        const executionTime = endTime - startTime;
        console.log(`User - Create User Account - Execution time: ${executionTime}ms`);

        return NextResponse.json(successResponse(user, 'Success Create User Account'), { status: 201 })
    } catch (error) {
        console.log('User - Error Create User Account: ', error);

        if (error instanceof AppError) {
            return NextResponse.json(errorResponse(error.message), { status: error.statusCode })
        }

        return NextResponse.json(errorResponse('Something went wrong', 'INTERNAL_ERROR'), { status: 500 })
    }
}