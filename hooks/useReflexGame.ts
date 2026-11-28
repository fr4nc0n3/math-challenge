import { useCallback, useEffect, useReducer, useState } from "react";

import { generateOperation, type Operation } from "@/services/arithmetic";

export const GAME_TIME = 60;
export const MAX_LIVES = 3;

export type GameStatus = "idle" | "playing" | "over";

type GameState = {
    readonly status: GameStatus;
    readonly operation: Operation | null;
    readonly score: number;
    readonly time: number;
    readonly lives: number;
};

type GameAction =
    | { type: "start"; operation: Operation }
    | { type: "tick" }
    | { type: "submit"; value: number; nextOperation: Operation }
    | { type: "restart" };

const INITIAL_STATE: GameState = {
    status: "idle",
    operation: null,
    score: 0,
    time: GAME_TIME,
    lives: MAX_LIVES,
};

/**
 * Reducer puro: le operazioni casuali vengono generate all'esterno e
 * passate nelle action, così la funzione resta deterministica.
 */
const gameReducer = (state: GameState, action: GameAction): GameState => {
    switch (action.type) {
        case "start":
            return {
                status: "playing",
                operation: action.operation,
                score: 0,
                time: GAME_TIME,
                lives: MAX_LIVES,
            };

        case "tick": {
            if (state.status !== "playing") {
                return state;
            }

            const time = Math.max(0, state.time - 1);

            return {
                ...state,
                time,
                status: time === 0 ? "over" : state.status,
            };
        }

        case "submit": {
            if (state.status !== "playing" || state.operation === null) {
                return state;
            }

            const correct = action.value === state.operation.result;
            const lives = correct ? state.lives : Math.max(0, state.lives - 1);

            return {
                ...state,
                score: correct ? state.score + 1 : state.score,
                lives,
                operation: lives > 0 ? action.nextOperation : state.operation,
                status: lives === 0 ? "over" : state.status,
            };
        }

        case "restart":
            return INITIAL_STATE;

        default:
            return state;
    }
};

export const useReflexGame = () => {
    const [state, dispatch] = useReducer(gameReducer, INITIAL_STATE);
    const [answer, setAnswer] = useState("");

    //ogni volta che il gioco viene avviato (stato playing) viene
    //creato il timer di gioco che per ogni secondo invia un evento "tick"
    useEffect(() => {
        if (state.status !== "playing") {
            return;
        }

        const interval = setInterval(() => {
            dispatch({ type: "tick" });
        }, 1000);

        return () => clearInterval(interval);
    }, [state.status]);

    const start = useCallback(() => {
        setAnswer("");
        dispatch({ type: "start", operation: generateOperation() });
    }, []);

    const submitAnswer = useCallback(() => {
        if (state.status !== "playing") {
            return;
        }

        const trimmed = answer.trim();

        setAnswer("");

        if (!/^\d+$/.test(trimmed)) {
            return;
        }

        dispatch({
            type: "submit",
            value: Number.parseInt(trimmed, 10),
            nextOperation: generateOperation(),
        });
    }, [answer, state.status]);

    const restart = useCallback(() => {
        setAnswer("");
        dispatch({ type: "restart" });
    }, []);

    return {
        ...state,
        answer,
        setAnswer,
        start,
        submitAnswer,
        restart,
    };
};
