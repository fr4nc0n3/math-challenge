import * as React from "react";
import { useState } from "react";

import { QuizTemplate } from "@/components/QuizTemplate";
import Base64 from "base-64";

function generateRandomString(): string {
    const characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 ";

    const possibleLengths = [3, 6, 9];
    const length =
        possibleLengths[Math.floor(Math.random() * possibleLengths.length)];

    let result = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        result += characters[randomIndex];
    }

    return result;
}

export default function ASCIIQuizScreen() {
    const [randomASCIIString, setRandomASCIIString] = useState<string>(
        generateRandomString(),
    );

    const changeQuiz = () => {
        setRandomASCIIString(generateRandomString());
    };

    const quiz: string = `(ASCII):[${randomASCIIString}]`;
    const solution: string = Base64.encode(randomASCIIString);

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
