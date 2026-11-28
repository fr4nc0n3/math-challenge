/**
 * Restituisce un intero casuale in [0, maxExclusive).
 */
export const getRandomInt = (maxExclusive: number): number => {
    if (!Number.isInteger(maxExclusive) || maxExclusive <= 0) {
        throw new RangeError("maxExclusive deve essere un intero positivo");
    }

    return Math.floor(Math.random() * maxExclusive);
};

export const getRandomBoolean = (): boolean => Math.random() < 0.5;

/**
 * Sceglie un elemento casuale da un array non vuoto.
 */
export const pickRandom = <T>(items: readonly T[]): T => {
    if (items.length === 0) {
        throw new Error("Impossibile scegliere da un array vuoto");
    }

    return items[getRandomInt(items.length)];
};
