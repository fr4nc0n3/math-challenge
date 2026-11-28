import * as React from "react";

import { QuizScreen } from "@/components/QuizScreen";
import { generateAsciiToBase64Quiz } from "@/services/quizGenerators";

export default function AsciiToBase64QuizScreen() {
    return <QuizScreen generate={generateAsciiToBase64Quiz} />;
}
