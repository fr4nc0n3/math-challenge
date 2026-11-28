import * as React from "react";
import { useState } from "react";

import { QuizTemplate } from "@/components/QuizTemplate";
import type { Quiz } from "@/types/quiz";

type QuizScreenProps = {
    generate: () => Quiz;
};

/**
 * Schermata quiz generica: mantiene la domanda corrente e la sostituisce
 * quando il template segnala che la risposta è stata valutata.
 */
export const QuizScreen = ({ generate }: QuizScreenProps) => {
    const [quiz, setQuiz] = useState<Quiz>(generate);

    return (
        <QuizTemplate
            quiz={quiz}
            onChangeQuiz={() => setQuiz(generate())}
        />
    );
};
