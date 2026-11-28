import * as React from "react";
import { useEffect, useRef } from "react";
import {
    Keyboard,
    StyleSheet,
    View,
    type TextInput as NativeTextInput,
} from "react-native";
import { Button, Card, Text, TextInput } from "react-native-paper";

import { ScreenContainer } from "@/components/ScreenContainer";
import { useReflexGame } from "@/hooks/useReflexGame";

export default function GameReflexesScreen() {
    const game = useReflexGame();
    const inputRef = useRef<NativeTextInput | null>(null);

    useEffect(() => {
        if (game.status === "over") {
            Keyboard.dismiss();
        }
    }, [game.status]);

    const handleSubmit = () => {
        if (game.status === "idle") {
            game.start();
        } else if (game.status === "playing") {
            game.submitAnswer();
        }

        requestAnimationFrame(() => inputRef.current?.focus());
    };

    if (game.status === "over") {
        return (
            <ScreenContainer center>
                <Text variant="headlineLarge" style={styles.overTitle}>
                    Game Over
                </Text>
                <Text variant="titleLarge" style={styles.overScore}>
                    Punteggio: {game.score}
                </Text>
                <Button mode="contained" onPress={game.restart}>
                    Gioca ancora
                </Button>
            </ScreenContainer>
        );
    }

    return (
        <ScreenContainer center>
            <View style={styles.game}>
                <View style={styles.stats}>
                    <Text variant="titleMedium">⏱ {game.time}s</Text>
                    <Text variant="titleMedium">❤️ {game.lives}</Text>
                    <Text variant="titleMedium">⭐ {game.score}</Text>
                </View>

                <Card style={styles.card}>
                    <Card.Content>
                        <Text variant="displaySmall" style={styles.operation}>
                            {game.operation
                                ? `${game.operation.a} ${game.operation.operator} ${game.operation.b} = ?`
                                : "Pronto?"}
                        </Text>

                        <TextInput
                            blurOnSubmit={false}
                            ref={inputRef}
                            mode="outlined"
                            value={game.answer}
                            onChangeText={game.setAnswer}
                            keyboardType="number-pad"
                            placeholder={
                                game.status === "idle"
                                    ? "Premi invio per iniziare"
                                    : "Rispondi qui..."
                            }
                            returnKeyType="done"
                            onSubmitEditing={handleSubmit}
                            submitBehavior="submit"
                            autoCorrect={false}
                            autoComplete="off"
                            autoFocus
                            accessibilityLabel="Risposta"
                            style={styles.input}
                        />
                    </Card.Content>
                </Card>
            </View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    game: {
        width: "100%",
        maxWidth: 440,
        gap: 16,
    },
    stats: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    card: {
        borderRadius: 20,
        paddingVertical: 8,
    },
    operation: {
        textAlign: "center",
        marginBottom: 20,
        fontVariant: ["tabular-nums"],
    },
    input: {
        fontSize: 20,
        textAlign: "center",
    },
    overTitle: {
        marginBottom: 8,
        fontWeight: "700",
    },
    overScore: {
        marginBottom: 24,
    },
});
