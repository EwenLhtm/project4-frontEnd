import { describe, it, expect, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { useAppDispatch, useAppSelector } from "./redux";

describe("Hooks Redux", () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => {
        const store = configureStore({
            reducer: {
                test: (state = { value: 10 }) => state,
            },
        });

        return <Provider store={store}>{children}</Provider>;
    };

    it("useAppDispatch retourne une fonction dispatch", () => {
        const { result } = renderHook(() => useAppDispatch(), { wrapper });

        expect(typeof result.current).toBe("function");
    });

    it("useAppSelector récupère les données du store", () => {
        const { result } = renderHook(
            () => useAppSelector((state) => state.test.value),
            { wrapper }
        );

        expect(result.current).toBe(10);
    });

    it("useAppDispatch permet de dispatcher une action", () => {
        const reducer = (state = { value: 0 }, action: { type: string }) => {
            if (action.type === "increment") {
                return { value: state.value + 1 };
            }
            return state;
        };

        const store = configureStore({
            reducer: { test: reducer },
        });

        const customWrapper = ({ children }: { children: React.ReactNode }) => (
            <Provider store={store}>{children}</Provider>
        );

        const { result } = renderHook(() => useAppDispatch(), {
            wrapper: customWrapper,
        });

        result.current({ type: "increment" });

        expect(store.getState().test.value).toBe(1);
    });
});
