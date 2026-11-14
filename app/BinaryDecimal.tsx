import * as React from "react";
import { useState } from "react";

import { QuizTemplate } from "@/components/QuizTemplate";

function generateRandomBinary(): number[] {
    const length = Math.floor(Math.random() * 20) + 1;

    return Array.from({ length }, () => (Math.random() < 0.5 ? 0 : 1));
}

function binaryToDecimal(binary: number[]): number {
    if (binary.length === 0 || binary.some((b) => b !== 0 && b !== 1)) {
        throw new Error("Array binario non valido");
    }

    return parseInt(binary.join(""), 2);
}

export default function BinaryDecimalQuizScreen() {
    const [randomBinary, setRandomBinary] = useState<number[]>(
        generateRandomBinary(),
    );

    const changeQuiz = () => {
        setRandomBinary(generateRandomBinary());
    };

    const quiz: string = `(binario): ${randomBinary.join("")}`;
    const solution: string = binaryToDecimal(randomBinary).toString();

    return (
        <QuizTemplate
            quiz={quiz}
            solution={solution}
            onChangeQuiz={() => {
                changeQuiz();
            }}
        />
    );
}
