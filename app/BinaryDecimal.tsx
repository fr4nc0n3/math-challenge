import * as React from "react";

import { QuizScreen } from "@/components/QuizScreen";
import { generateBinaryToDecimalQuiz } from "@/services/quizGenerators";

export default function BinaryToDecimalQuizScreen() {
    return <QuizScreen generate={generateBinaryToDecimalQuiz} />;
}
