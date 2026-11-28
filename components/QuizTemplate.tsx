import * as React from "react";
import { useEffect, useRef, useState } from "react";
import {
    StyleSheet,
    View,
    type TextInput as NativeTextInput,
} from "react-native";
import { Button, Card, Text, TextInput, useTheme } from "react-native-paper";

import { ScreenContainer } from "@/components/ScreenContainer";
import type { Quiz } from "@/types/quiz";

type QuizTemplateProps = {
    quiz: Quiz;
    onChangeQuiz: () => void;
};

type Feedback = {
    correct: boolean;
    expected: string;
};

const CORRECT_FEEDBACK_DURATION = 900;
const WRONG_FEEDBACK_DURATION = 2400;
const DEFAULT_PLACEHOLDER = "Scrivi qui...";

export const QuizTemplate = ({ quiz, onChangeQuiz }: QuizTemplateProps) => {
    const theme = useTheme();
    const [userText, setUserText] = useState("");
    const [feedback, setFeedback] = useState<Feedback | null>(null);
    const [streak, setStreak] = useState(0);
    const inputRef = useRef<NativeTextInput | null>(null);
    const feedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (feedbackTimer.current !== null) {
                clearTimeout(feedbackTimer.current);
            }
        };
    }, []);

    const checkAnswer = (input: string): boolean => {
        const trimmed = input.trim();

        if (trimmed.length === 0) {
            return false;
        }

        return quiz.validate
            ? quiz.validate(input)
            : trimmed === quiz.answer.trim();
    };

    const confirmDone = () => {
        // Ignora invii multipli mentre è visibile il feedback.
        if (feedback !== null) {
            return;
        }

        //se si conferma senza inserire nulla di visibile
        //l' input e' ignorato e ritorna il focus su esso
        if (userText.trim().length === 0) {
            inputRef.current?.focus();
            return;
        }

        const correct = checkAnswer(userText);

        setUserText("");
        setFeedback({ correct, expected: quiz.answer });
        setStreak((current) => (correct ? current + 1 : 0));

        //visualizzazione feedback temporaneo
        if (feedbackTimer.current !== null) {
            clearTimeout(feedbackTimer.current);
        }

        feedbackTimer.current = setTimeout(
            () => {
                feedbackTimer.current = null;
                setFeedback(null);
                setUserText("");
                onChangeQuiz();
                requestAnimationFrame(() => inputRef.current?.focus());
            },
            correct ? CORRECT_FEEDBACK_DURATION : WRONG_FEEDBACK_DURATION,
        );
    };

    return (
        <ScreenContainer>
            <Card style={styles.card}>
                <Card.Content>
                    <View style={styles.statusRow}>
                        <Text variant="titleMedium">
                            {streak > 0 ? `🔥 ${streak}` : " "}
                        </Text>

                        <Text
                            variant="titleMedium"
                            accessibilityLiveRegion="polite"
                            style={[
                                styles.feedback,
                                {
                                    color:
                                        feedback?.correct === false
                                            ? theme.colors.error
                                            : theme.colors.primary,
                                    opacity: feedback === null ? 0 : 1,
                                },
                            ]}
                        >
                            {feedback === null
                                ? " "
                                : feedback.correct
                                  ? "Corretto"
                                  : "Sbagliato"}
                        </Text>
                    </View>

                    <Text variant="titleLarge" style={styles.prompt}>
                        {quiz.prompt}
                    </Text>

                    <TextInput
                        ref={inputRef}
                        mode="outlined"
                        value={userText}
                        onChangeText={setUserText}
                        placeholder={quiz.placeholder ?? DEFAULT_PLACEHOLDER}
                        returnKeyType="done"
                        onSubmitEditing={confirmDone}
                        submitBehavior="submit"
                        keyboardType={quiz.keyboardType}
                        autoCapitalize="none"
                        autoCorrect={false}
                        spellCheck={false}
                        autoComplete="off"
                        readOnly={feedback !== null}
                        autoFocus
                        accessibilityLabel="Risposta"
                        style={styles.input}
                    />

                    <Text
                        variant="bodyMedium"
                        style={[
                            styles.correction,
                            { color: theme.colors.error },
                        ]}
                    >
                        {feedback !== null && !feedback.correct
                            ? `Risposta corretta: ${feedback.expected}`
                            : " "}
                    </Text>

                    <Button
                        mode="contained"
                        onPress={confirmDone}
                        disabled={feedback !== null}
                        style={styles.button}
                    >
                        Conferma
                    </Button>
                </Card.Content>
            </Card>
        </ScreenContainer>
    );
};

const styles = StyleSheet.create({
    card: {
        width: "100%",
        maxWidth: 440,
        alignSelf: "center",
        borderRadius: 20,
        paddingVertical: 12,
    },
    statusRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        minHeight: 28,
        marginBottom: 12,
    },
    feedback: {
        fontWeight: "700",
    },
    prompt: {
        textAlign: "center",
        marginBottom: 24,
        lineHeight: 28,
    },
    input: {
        fontSize: 18,
    },
    correction: {
        minHeight: 24,
        marginTop: 8,
        textAlign: "center",
    },
    button: {
        marginTop: 8,
    },
});
