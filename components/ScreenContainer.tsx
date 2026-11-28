import { useHeaderHeight } from "@react-navigation/elements";
import * as React from "react";
import type { PropsWithChildren } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    View,
    type StyleProp,
    type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ScreenContainerProps = PropsWithChildren<{
    center?: boolean;
    style?: StyleProp<ViewStyle>;
}>;

/**
 * Contenitore comune alle schermate: gestisce tastiera, header e safe area
 * inferiore (l'area superiore è già gestita dallo Stack header).
 */
export const ScreenContainer = ({
    center = false,
    children,
    style,
}: ScreenContainerProps) => {
    const headerHeight = useHeaderHeight();
    const insets = useSafeAreaInsets();

    return (
        <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            keyboardVerticalOffset={Platform.OS === "ios" ? headerHeight : 0}
        >
            <View
                style={[
                    styles.content,
                    center && styles.centered,
                    { paddingBottom: insets.bottom + 24 },
                    style,
                ]}
            >
                {children}
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    flex: {
        flex: 1,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 16,
    },
    centered: {
        justifyContent: "center",
        alignItems: "center",
    },
});
