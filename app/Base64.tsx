import * as React from "react";

import { QuizScreen } from "@/components/QuizScreen";
import { generateBase64IndexQuiz } from "@/services/quizGenerators";

export default function Base64IndexQuizScreen() {
    return <QuizScreen generate={generateBase64IndexQuiz} />;
}
