export type ApiErrorCode = 'VALIDATION_ERROR' | 'NOT_FOUND' | 'CONFLICT' | 'INTERNAL_ERROR';

export class ApiError extends Error {
    constructor(
        public readonly code: ApiErrorCode,
        message: string,
        public readonly statusCode: number,
        public readonly details?: unknown
    ) {
        super(message);
    }
}

export const notFound = (message: string, details?: unknown) =>
    new ApiError('NOT_FOUND', message, 404, details);

export const conflict = (message: string, details?: unknown) =>
    new ApiError('CONFLICT', message, 409, details);