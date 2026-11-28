import { Stack } from "expo-router";
import * as React from "react";
import { StatusBar } from "expo-status-bar";
import { PaperProvider } from "react-native-paper";

import { appTheme } from "@/constants/theme";

export default function RootLayout() {
    return (
        <PaperProvider theme={appTheme}>
            <StatusBar style="light" />
            <Stack
                screenOptions={{
                    headerStyle: {
                        backgroundColor: appTheme.colors.elevation.level2,
                    },
                    headerTintColor: appTheme.colors.onSurface,
                    headerTitleStyle: {
                        fontWeight: "600",
                    },
                    contentStyle: {
                        backgroundColor: appTheme.colors.background,
                    },
                }}
            >
                <Stack.Screen
                    name="index"
                    options={{ title: "Math Challenge" }}
                />
                <Stack.Screen
                    name="game-reflexes"
                    options={{ title: "Aritmetica a tempo" }}
                />
                <Stack.Screen name="Mixed" options={{ title: "Quiz misti" }} />
                <Stack.Screen
                    name="ASCII"
                    options={{ title: "Quiz ASCII" }}
                />
                <Stack.Screen
                    name="Base64"
                    options={{ title: "Quiz Base64" }}
                />
                <Stack.Screen
                    name="Base64ASCII"
                    options={{ title: "ASCII → Base64" }}
                />
                <Stack.Screen
                    name="BinaryDecimal"
                    options={{ title: "Binario → Decimale" }}
                />
                <Stack.Screen
                    name="DecimalBinary"
                    options={{ title: "Decimale → Binario" }}
                />
            </Stack>
        </PaperProvider>
    );
}
