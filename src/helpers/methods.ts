export function showNumber(num: number | string) {
    if (Number.isInteger(Number(num))) {
        return Number(num);
    } else if (typeof num === "number") {
        return Number(num).toFixed(2);
    } else {
        return Number(num);
    }
}