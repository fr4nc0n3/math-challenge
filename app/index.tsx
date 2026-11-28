import type { Href } from "expo-router";
import { useRouter } from "expo-router";
import * as React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { Card, Text } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

type MenuItem = {
    readonly href: Href;
    readonly title: string;
    readonly description: string;
};

const MENU_ITEMS: readonly MenuItem[] = [
    {
        href: "/game-reflexes",
        title: "Gioco aritmetica",
        description: "60 secondi e 3 vite: risolvi più operazioni che puoi.",
    },
    {
        href: "/Mixed",
        title: "Quiz misti",
        description: "Domande casuali tra tutte le tipologie disponibili.",
    },
    {
        href: "/ASCII",
        title: "ASCII",
        description: "Converti caratteri e codici ASCII.",
    },
    {
        href: "/Base64",
        title: "Base64",
        description: "Impara l'indice dei 64 caratteri Base64.",
    },
    {
        href: "/Base64ASCII",
        title: "ASCII → Base64",
        description: "Codifica una stringa di testo in Base64.",
    },
    {
        href: "/BinaryDecimal",
        title: "Binario → Decimale",
        description: "Converti numeri binari in decimale.",
    },
    {
        href: "/DecimalBinary",
        title: "Decimale → Binario",
        description: "Converti numeri decimali in binario.",
    },
];

export default function IndexScreen() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text variant="headlineMedium" style={styles.title}>
                    Scegli una sfida
                </Text>

                {MENU_ITEMS.map((item) => (
                    <Card
                        key={item.title}
                        style={styles.card}
                        onPress={() => router.push(item.href)}
                        accessibilityLabel={`${item.title}. ${item.description}`}
                    >
                        <Card.Title
                            title={item.title}
                            subtitle={item.description}
                        />
                    </Card>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    content: {
        width: "100%",
        maxWidth: 560,
        alignSelf: "center",
        padding: 24,
        gap: 12,
    },
    title: {
        marginBottom: 8,
        fontWeight: "700",
    },
    card: {
        borderRadius: 16,
    },
});
