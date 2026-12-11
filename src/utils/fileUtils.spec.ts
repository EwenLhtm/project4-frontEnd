import { describe, it, expect, vi, afterEach } from "vitest";
import { formatFileSize, getDayLeft, getExpiryLabel } from "./fileUtils";
import type { Fichier } from "../features/fichier/fichier.types";

describe("formatFileSize", () => {
    it("Formate une taille inférieure à 1 Mo", () => {
        const file = { size: 2048 } as File;

        expect(formatFileSize(file)).toBe("2 Ko");
    });

    it("Retourne au minimum 1 Ko pour un fichier vide", () => {
        const file = { size: 0 } as File;

        expect(formatFileSize(file)).toBe("1 Ko");
    });

    it("Arrondit la taille en Ko", () => {
        const file = { size: 1536 } as File;

        expect(formatFileSize(file)).toBe("2 Ko");
    });

    it("Formate une taille en Mo", () => {
        const file = { size: 2 * 1024 * 1024 } as File;

        expect(formatFileSize(file)).toBe("2 Mo");
    });

    it("Gère les décimales en Mo", () => {
        const file = { size: 1.5 * 1024 * 1024 } as File;

        expect(formatFileSize(file)).toBe("1,5 Mo");
    });
});

describe("getDayLeft", () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it("Retourne le nombre de jours restants", () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date("2026-01-01T00:00:00"));

        const fichier = {
            expiration_date: "2026-01-04T00:00:00"
        } as Fichier;

        expect(getDayLeft(fichier)).toBe(3);
    });

    it("Retourne 0 lorsque le fichier expire aujourd'hui", () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date("2026-01-01T00:00:00"));

        const fichier = {
            expiration_date: "2026-01-01T12:00:00"
        } as Fichier;

        expect(getDayLeft(fichier)).toBe(0);
    });

    it("Retourne une valeur négative si le fichier a expiré", () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date("2026-01-04T00:00:00"));

        const fichier = {
            expiration_date: "2026-01-01T00:00:00"
        } as Fichier;

        expect(getDayLeft(fichier)).toBe(-3);
    });
});

describe("getExpiryLabel", () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    it("Affiche le message si le fichier est expiré", () => {
        const fichier = {
            isExpired: true,
            expiration_date: "2025-12-01T00:00:00"
        } as Fichier;

        expect(getExpiryLabel(fichier)).toBe(
            "Ce fichier a expiré, il n'est plus stocké chez nous."
        );
    });

    it("Affiche le message si le fichier expire aujourd'hui", () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date("2026-01-01T00:00:00"));

        const fichier = {
            isExpired: false,
            expiration_date: "2026-01-01T12:00:00"
        } as Fichier;

        expect(getExpiryLabel(fichier)).toBe("Expire aujourd'hui");
    });

    it("Affiche le message si le fichier expire demain", () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date("2026-01-01T00:00:00"));

        const fichier = {
            isExpired: false,
            expiration_date: "2026-01-02T00:00:00"
        } as Fichier;

        expect(getExpiryLabel(fichier)).toBe("Expire demain");
    });

    it("Affiche le nombre de jours restants", () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date("2026-01-01T00:00:00"));

        const fichier = {
            isExpired: false,
            expiration_date: "2026-01-05T00:00:00"
        } as Fichier;

        expect(getExpiryLabel(fichier)).toBe("Expire dans 4 jours");
    });
});