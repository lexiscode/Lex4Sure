export function stripNestedErrors(
    obj: Partial<Record<string, any>>
): Partial<Record<string, string>> {
    const result: Partial<Record<string, string>> = {};

    for (const key in obj) {
        if (typeof obj[key] === 'string') {
            result[key] = obj[key] as string;
        }
    }

    return result;
}
