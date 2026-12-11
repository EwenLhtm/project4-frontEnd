import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Alert } from "./Alert";

describe("Alert", () => {
    it("Affiche le contenu du message", () => {
        render(<Alert>Message de test</Alert>);

        expect(screen.getByText("Message de test")).toBeInTheDocument();
    });

    it("Utilise info comme variante par défaut", () => {
        render(<Alert>Information</Alert>);

        const alert = screen.getByRole("status");

        expect(alert).toBeInTheDocument();
        expect(alert).toHaveClass("border-[#bfd2f8]");
        expect(alert).toHaveClass("bg-[#e7efff]");
        expect(alert).toHaveClass("text-[#355a9c]");
    });

    it("Affiche une alerte de type warning", () => {
        render(<Alert variant="warning">Attention</Alert>);

        const alert = screen.getByRole("alert");

        expect(alert).toBeInTheDocument();
        expect(alert).toHaveClass("border-[#f2d1b4]");
        expect(alert).toHaveClass("bg-[#fff7ef]");
        expect(alert).toHaveClass("text-[#b86226]");
    });

    it("Affiche une alerte de type error", () => {
        render(<Alert variant="error">Erreur</Alert>);

        const alert = screen.getByRole("alert");

        expect(alert).toBeInTheDocument();
        expect(alert).toHaveClass("border-[#f2b8b8]");
        expect(alert).toHaveClass("bg-[#ffe8e8]");
        expect(alert).toHaveClass("text-[#bd4444]");
    });

    it("Applique une classe CSS personnalisée", () => {
        render(
            <Alert className="custom-class">
                Message personnalisé
            </Alert>
        );

        expect(screen.getByRole("status")).toHaveClass("custom-class");
    });

    it("Utilise une chaîne vide comme className par défaut", () => {
        render(<Alert>Message</Alert>);

        const alert = screen.getByRole("status");

        expect(alert).not.toHaveClass("undefined");
    });

    it("Affiche correctement un contenu React", () => {
        render(
            <Alert>
                <strong>Attention :</strong> contenu important
            </Alert>
        );

        expect(screen.getByText("Attention :")).toBeInTheDocument();
        expect(screen.getByText("Attention :").tagName).toBe("STRONG");
    });

    it("Masque l'icône aux lecteurs d'écran", () => {
        render(<Alert variant="error">Erreur</Alert>);

        const icon = screen.getByRole("alert").querySelector("svg");

        expect(icon).toHaveAttribute("aria-hidden", "true");
    });

    it("Affiche une seule icône", () => {
        render(<Alert variant="warning">Attention</Alert>);

        expect(
            screen.getByRole("alert").querySelectorAll("svg")
        ).toHaveLength(1);
    });
});
