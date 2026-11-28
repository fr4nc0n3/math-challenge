import { getRandomInt, pickRandom } from "@/services/random";

export type Operator = "+" | "-" | "×";

export type Operation = {
    readonly a: number;
    readonly b: number;
    readonly operator: Operator;
    readonly result: number;
};

const OPERATORS: readonly Operator[] = ["+", "-", "×"];
const MAX_OPERAND = 20;

/**
 * Genera un'operazione aritmetica con risultato non negativo.
 * Per la sottrazione gli operandi vengono ordinati, così l'utente
 * non deve digitare un segno meno (assente sulla tastiera numerica).
 */
export const generateOperation = (): Operation => {
    const operator = pickRandom(OPERATORS);
    const first = getRandomInt(MAX_OPERAND);
    const second = getRandomInt(MAX_OPERAND);

    const a = operator === "-" ? Math.max(first, second) : first;
    const b = operator === "-" ? Math.min(first, second) : second;

    const result = arithmeticCalc(a, b, operator);

    return { a, b, operator, result };
};

const arithmeticCalc = (a: number, b: number, operator: Operator) => {
    switch (operator) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "×":
            return a * b;
    }
};
