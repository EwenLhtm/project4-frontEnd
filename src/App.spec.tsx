import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App";
import { useInRouterContext } from "react-router-dom";

vi.mock("./routes/AppRoutes", () => ({
    default: () => {
        const isInsideRouter = useInRouterContext();

        return (
            <div>
                <span>AppRoutes</span>
                <span data-testid="router-context">
                    {String(isInsideRouter)}
                </span>
            </div>
        );
    },
}));

describe("App", () => {
    it("Affiche AppRoutes", () => {
        render(<App />);

        expect(screen.getByText("AppRoutes")).toBeInTheDocument();
    });

    it("Enveloppe AppRoutes dans un BrowserRouter", () => {
        render(<App />);

        expect(screen.getByTestId("router-context")).toHaveTextContent("true");
    });
});