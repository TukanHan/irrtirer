/**
 * @param min included
 * @param max included
 * @returns random value in range
 */
export function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

/**
 * @param min included
 * @param max included
 * @returns random value in range
 */
export function randomFloat(min: number, max: number): number {
    return Math.random() * (max - min) + min;
}
