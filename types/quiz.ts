import type { KeyboardTypeOptions } from "react-native";

/** Coppia carattere/valore usata dalle mappe ASCII e Base64. */
export type CharValue = {
    readonly char: string;
    readonly value: number;
};

/**
 * Definizione di una domanda quiz.
 *
 * `validate` permette di gestire le regole specifiche di ogni quiz
 * (confronto numerico, binario con zeri iniziali, Base64 case-sensitive, ...).
 */
export type Quiz = {
    readonly prompt: string;
    readonly answer: string;
    readonly validate?: (input: string) => boolean;
    readonly keyboardType?: KeyboardTypeOptions;
    readonly placeholder?: string;
};
