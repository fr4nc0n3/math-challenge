import Base64 from "base-64";

import { ASCII_MAP } from "@/services/ASCIIMap";
import { BASE64_MAP } from "@/services/Base64Map";
import { getRandomBoolean, getRandomInt, pickRandom } from "@/services/random";
import type { Quiz } from "@/types/quiz";

//si ma si potrebbe sempre chiedere "quanto vale lo spazio?"
/**
 * Lo spazio è escluso dai quiz ASCII: come domanda sarebbe invisibile
 * e come risposta sarebbe impossibile da distinguere da un input vuoto.
 */
const ASCII_QUIZ_ENTRIES = ASCII_MAP.filter(({ char }) => char !== " ");

const TEXT_CHARS =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split("");

/** Lunghezze multiple di 3: la codifica Base64 non richiede padding "=". */
const BASE64_TEXT_LENGTHS = [3, 6, 9] as const;

const stripWhitespace = (value: string): string => value.replace(/\s+/g, "");

const isCorrectNumericAnswer = (input: string, expected: number): boolean => {
    const trimmed = input.trim();

    if (!/^\d+$/.test(trimmed)) {
        return false;
    }

    return Number.parseInt(trimmed, 10) === expected;
};

const normalizeBinary = (value: string): string =>
    stripWhitespace(value).replace(/^0+(?=\d)/, "");

const isCorrectBinaryAnswer = (input: string, expected: string): boolean =>
    /^[01]+$/.test(stripWhitespace(input)) &&
    normalizeBinary(input) === expected;

export const generateAsciiQuiz = (): Quiz => {
    const entry = pickRandom(ASCII_QUIZ_ENTRIES);

    if (getRandomBoolean()) {
        return {
            prompt: `Quanto vale in ASCII il carattere "${entry.char}"?`,
            answer: String(entry.value),
            validate: (input) => isCorrectNumericAnswer(input, entry.value),
            keyboardType: "number-pad",
        };
    }

    return {
        prompt: `Quale carattere ha codice ASCII ${entry.value}?`,
        answer: entry.char,
        validate: (input) => input.trim() === entry.char,
    };
};

export const generateBase64IndexQuiz = (): Quiz => {
    const entry = pickRandom(BASE64_MAP);

    if (getRandomBoolean()) {
        return {
            prompt: `Qual è l'indice Base64 del carattere "${entry.char}"?`,
            answer: String(entry.value),
            validate: (input) => isCorrectNumericAnswer(input, entry.value),
            keyboardType: "number-pad",
        };
    }

    return {
        prompt: `Quale carattere corrisponde all'indice Base64 ${entry.value}?`,
        answer: entry.char,
        validate: (input) => input.trim() === entry.char,
    };
};

const generateRandomText = (): string => {
    const length = pickRandom(BASE64_TEXT_LENGTHS);

    return Array.from({ length }, () => pickRandom(TEXT_CHARS)).join("");
};

export const generateAsciiToBase64Quiz = (): Quiz => {
    const text = generateRandomText();
    const encoded = Base64.encode(text);

    return {
        prompt: `Codifica in Base64 il testo "${text}"`,
        answer: encoded,
        validate: (input) => stripWhitespace(input) === encoded,
        placeholder: "Scrivi la stringa Base64...",
    };
};

const generateBinaryString = (): string => {
    // Da 4 a 20 bit
    const length = 4 + getRandomInt(17);
    let binary = "";

    for (let i = 0; i < length; i++) {
        binary += getRandomInt(2);
    }

    return binary;
};

export const generateBinaryToDecimalQuiz = (): Quiz => {
    const binary = generateBinaryString();
    const decimal = Number.parseInt(binary, 2);

    return {
        prompt: `Converti in decimale il numero binario ${binary}`,
        answer: String(decimal),
        validate: (input) => isCorrectNumericAnswer(input, decimal),
        keyboardType: "number-pad",
    };
};

export const generateDecimalToBinaryQuiz = (): Quiz => {
    const decimal = getRandomInt(1_000_000);
    const binary = decimal.toString(2);

    return {
        prompt: `Converti in binario il numero decimale ${decimal}`,
        answer: binary,
        validate: (input) => isCorrectBinaryAnswer(input, binary),
        placeholder: "Scrivi solo 0 e 1...",
        keyboardType: "number-pad",
    };
};

/** Generatori selezionabili dalla modalità mista. */
const QUIZ_GENERATORS = [
    generateAsciiQuiz,
    generateBase64IndexQuiz,
    generateAsciiToBase64Quiz,
    generateBinaryToDecimalQuiz,
    generateDecimalToBinaryQuiz,
] as const;

/**
 * Crea un generatore che pesca tra i quiz disponibili, evitando di proporre
 * due volte di fila la stessa tipologia. Lo stato del generatore resta locale
 * alla schermata che lo usa.
 */
export const createMixedQuizGenerator = (): (() => Quiz) => {
    let lastIndex = -1;

    return () => {
        const candidates = QUIZ_GENERATORS.map((_, index) => index).filter(
            (index) => index !== lastIndex,
        );

        const index = pickRandom(candidates);
        lastIndex = index;

        return QUIZ_GENERATORS[index]();
    };
};
