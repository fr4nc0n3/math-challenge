import * as React from "react";

import { QuizScreen } from "@/components/QuizScreen";
import { generateAsciiQuiz } from "@/services/quizGenerators";

export default function AsciiQuizScreen() {
    return <QuizScreen generate={generateAsciiQuiz} />;
}
