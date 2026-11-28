import * as React from "react";

import { QuizScreen } from "@/components/QuizScreen";
import { generateDecimalToBinaryQuiz } from "@/services/quizGenerators";

export default function DecimalToBinaryQuizScreen() {
    return <QuizScreen generate={generateDecimalToBinaryQuiz} />;
}
