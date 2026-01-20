export type PaginatedResult<T> = {
    items: T[];
    total: number;
    limit: number;
    offset: number;
};

export function paginated<T>(args: PaginatedResult<T>) {
    return args;
}