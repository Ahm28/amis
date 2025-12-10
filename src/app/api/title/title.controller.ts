'use server'
import { AppError } from "@/lib/errors/AppError";
import { errorResponse, successResponse } from "@/lib/response";
import { NextRequest, NextResponse } from "next/server";
import { createTitleService, getAllTitleService } from "./title.service";
import { createTitleDto } from "./title.validation";

export async function CreateTitle(req: NextRequest) {
    try {
        console.log('Title - Start handle create title');
        const startTime = Date.now();

        const payload = await req.json()
        const parsed = createTitleDto.safeParse(payload)

        if (!parsed.success) throw new AppError(parsed.error.message, 400, false)

        const title = await createTitleService(parsed.data)

        const endTime = Date.now();
        const executionTime = endTime - startTime;
        console.log(`Title - Create title - Execution time: ${executionTime}ms`);

        return NextResponse.json(successResponse(title, 'Success Create title'), { status: 201 })
    } catch (error) {
        console.log('Title - Error Create title Account: ', error);

        if (error instanceof AppError) {
            return NextResponse.json(errorResponse(error.message), { status: error.statusCode })
        }

        return NextResponse.json(errorResponse('Something went wrong', 'INTERNAL_ERROR'), { status: 500 })
    }
}

export async function getAllTitle (req: NextRequest) {
    try {
        console.log('Title - Start handle get all title');
        const startTime = Date.now();

        const title = await getAllTitleService()

        const endTime = Date.now();
        const executionTime = endTime - startTime;
        console.log(`Title - Get all title - Execution time: ${executionTime}ms`);

        return NextResponse.json(successResponse(title, 'Success Get all title'), { status: 200 })
    } catch (error) {
        console.log('Title - Error Get all title: ', error);

        if (error instanceof AppError) {
            return NextResponse.json(errorResponse(error.message), { status: error.statusCode })
        }

        return NextResponse.json(errorResponse('Something went wrong', 'INTERNAL_ERROR'), { status: 500 })
    }
}