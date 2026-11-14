import * as React from "react";
import { useState } from "react";

import { QuizTemplate } from "@/components/QuizTemplate";

function generateRandomDecimal(): number {
    return Math.floor(Math.random() * 1_000_000);
}

function decimalToBinary(decimal: number): number[] {
    return decimal.toString(2).split("").map(Number);
}

export default function DecimalBinaryQuizScreen() {
    const [randomDecimal, setRandomDecimal] = useState<number>(
        generateRandomDecimal(),
    );

    const changeQuiz = () => {
        setRandomDecimal(generateRandomDecimal());
    };

    const quiz: string = `(decimale): ${randomDecimal}`;
    const solution: string = decimalToBinary(randomDecimal).join("").trim();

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
