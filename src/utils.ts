export const dateStringToDate = (dateString: string): Date => {
    const [day, month, year] = dateString.split("/").map((value: string): number => parseInt(value));
    if (day === undefined || month === undefined || year === undefined || isNaN(day) || isNaN(month) || isNaN(year)) {
        throw new Error(`Invalid date string: ${dateString}`);
    }
    return new Date(year, month - 1, day);
}