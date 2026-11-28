import * as React from "react";
import { useMemo } from "react";

import { QuizScreen } from "@/components/QuizScreen";
import { createMixedQuizGenerator } from "@/services/quizGenerators";

export default function MixedQuizScreen() {
    const generate = useMemo(createMixedQuizGenerator, []);

    return <QuizScreen generate={generate} />;
}
