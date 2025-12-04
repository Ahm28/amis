export function successResponse<T>(data: T, message = 'Success') {
    return {
        success: true,
        message,
        data,
    };
}

export function errorResponse(message = 'Something went wrong', code = 'INTERNAL_ERROR') {
    return {
        success: false,
        message,
        errorCode: code,
        data: null
    };
}