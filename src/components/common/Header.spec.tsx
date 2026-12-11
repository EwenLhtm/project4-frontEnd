import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Header } from "./Header";

describe("Header", () => {
    it("Affiche le brand par défaut", () => {
        render(<Header />);

        expect(screen.getByText("DataShare")).toBeInTheDocument();
    });

    it("Affiche un brand personnalisé", () => {
        render(<Header brand="MonApplication" />);

        expect(screen.getByText("MonApplication")).toBeInTheDocument();
    });

    it("Utilise le layout spread par défaut", () => {
        const { container } = render(<Header />);

        const content = container.querySelector(".flex.h-\\[78px\\]");

        expect(content).toHaveClass("justify-between");
        expect(content).toHaveClass("max-w-[1016px]");
    });

    it("Utilise le layout grouped", () => {
        const { container } = render(<Header layout="grouped" />);

        const content = container.querySelector(".flex.h-\\[78px\\]");

        expect(content).toHaveClass("justify-start");
        expect(content).toHaveClass("gap-5");
        expect(content).toHaveClass("px-7");
    });

    it("N'affiche pas de bouton si actionLabel est absent", () => {
        render(<Header />);

        expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("Affiche le bouton avec le bon texte", () => {
        render(<Header actionLabel="Se connecter" />);

        expect(
            screen.getByRole("button", { name: "Se connecter" })
        ).toBeInTheDocument();
    });

    it("Appelle onAction au clic sur le bouton", () => {
        const onAction = vi.fn();

        render(
            <Header
                actionLabel="Se connecter"
                onAction={onAction}
            />
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Se connecter" })
        );

        expect(onAction).toHaveBeenCalledOnce();
    });

    it("N'appelle pas onAction avant le clic", () => {
        const onAction = vi.fn();

        render(
            <Header
                actionLabel="Se connecter"
                onAction={onAction}
            />
        );

        expect(onAction).not.toHaveBeenCalled();
    });

    it("Applique une classe CSS personnalisée", () => {
        const { container } = render(
            <Header className="custom-header" />
        );

        expect(container.querySelector("header")).toHaveClass(
            "custom-header"
        );
    });

    it("Utilise une chaîne vide comme className par défaut", () => {
        const { container } = render(<Header />);

        expect(container.querySelector("header")).not.toHaveClass(
            "undefined"
        );
    });

    it("Affiche le bouton même sans callback onAction", () => {
        render(<Header actionLabel="Continuer" />);

        expect(
            screen.getByRole("button", { name: "Continuer" })
        ).toBeInTheDocument();
    });
});