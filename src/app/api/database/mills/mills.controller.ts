import { AppError } from "@/lib/errors/AppError";
import { errorResponse, successResponse } from "@/lib/response";
import { NextRequest, NextResponse } from "next/server";
import { CreateMillsDto, UpdateMillsDto } from "./mills.validation";
import { createMillsService, deleteMillsService, getAllMillsService, getDetailMillsService, updateMillsService } from "./mills.service";

export async function CreateMills(req: NextRequest) {
    try {
        console.log('Mills - Start handle create mills');
        const startTime = Date.now();

        const payload = await req.json()
        const parsed = CreateMillsDto.safeParse(payload)

        if (!parsed.success) throw new AppError(parsed.error.message, 400, false)

        const mills = await createMillsService(parsed.data)

        const endTime = Date.now();
        const executionTime = endTime - startTime;
        console.log(`Mills - Create mills - Execution time: ${executionTime}ms`);

        return NextResponse.json(successResponse(mills, 'Success Create mills'), { status: 201 })
    } catch (error) {
        console.log('Mills - Error Create mills: ', error);

        if (error instanceof AppError) {
            return NextResponse.json(errorResponse(error.message), { status: error.statusCode })
        }

        return NextResponse.json(errorResponse('Something went wrong', 'INTERNAL_ERROR'), { status: 500 })
    }
}

export async function GetAllMills (req: NextRequest) {
    try {
        console.log('Mills - Start handle get all mills');
        const startTime = Date.now();

        const mills = await getAllMillsService()

        const endTime = Date.now();
        const executionTime = endTime - startTime;
        console.log(`Mills - Get all mills - Execution time: ${executionTime}ms`);

        return NextResponse.json(successResponse(mills, 'Success Get all mills'), { status: 200 })
    } catch (error) {
        console.log('Mills - Error Get all mills: ', error);

        if (error instanceof AppError) {
            return NextResponse.json(errorResponse(error.message), { status: error.statusCode })
        }

        return NextResponse.json(errorResponse('Something went wrong', 'INTERNAL_ERROR'), { status: 500 })
    }
}

export async function GetDetailMills (req: NextRequest) {
    try {
        console.log('Mills - Start handle get detail mills');
        const startTime = Date.now();

        const mills = await getDetailMillsService(req)

        const endTime = Date.now();
        const executionTime = endTime - startTime;
        console.log(`Mills - Get detail mills - Execution time: ${executionTime}ms`);

        return NextResponse.json(successResponse(mills, 'Success Get detail mills'), { status: 200 })
    } catch (error) {
        console.log('Mills - Error Get detail mills: ', error);

        if (error instanceof AppError) {
            return NextResponse.json(errorResponse(error.message), { status: error.statusCode })
        }

        return NextResponse.json(errorResponse('Something went wrong', 'INTERNAL_ERROR'), { status: 500 })
    }
}

export async function UpdateMills (req: NextRequest) {
    try {
        console.log('Mills - Start handle update mills');
        const startTime = Date.now();

        const payload = await req.json()
        const parsed = UpdateMillsDto.safeParse(payload)

        if (!parsed.success) throw new AppError(parsed.error.message, 400, false)

        const mills = await updateMillsService(parsed.data, req)

        const endTime = Date.now();
        const executionTime = endTime - startTime;
        console.log(`Mills - Update mills - Execution time: ${executionTime}ms`);

        return NextResponse.json(successResponse(mills, 'Success Update mills'), { status: 201 })
    } catch (error) {
        console.log('Mills - Error Update mills: ', error);

        if (error instanceof AppError) {
            return NextResponse.json(errorResponse(error.message), { status: error.statusCode })
        }

        return NextResponse.json(errorResponse('Something went wrong', 'INTERNAL_ERROR'), { status: 500 })
    }
}

export async function DeleteMills (req: NextRequest) {
    try {
        console.log('Mills - Start handle delete mills');
        const startTime = Date.now();

        const mills = await deleteMillsService(req)

        const endTime = Date.now();
        const executionTime = endTime - startTime;
        console.log(`Mills - Delete mills - Execution time: ${executionTime}ms`);

        return NextResponse.json(successResponse(mills, 'Success Delete mills'), { status: 200 })
    } catch (error) {
        console.log('Mills - Error Delete mills: ', error);

        if (error instanceof AppError) {
            return NextResponse.json(errorResponse(error.message), { status: error.statusCode })
        }

        return NextResponse.json(errorResponse('Something went wrong', 'INTERNAL_ERROR'), { status: 500 })
    }
}