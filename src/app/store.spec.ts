import { describe, it, expect } from "vitest";
import { store } from "./store";

describe("Redux Store", () => {

    it("Initialise correctement le store", () => {
        const state = store.getState();

        expect(state).toHaveProperty("fichiers");
    });

    it("Initialise les fichiers avec un tableau vide", () => {
        const state = store.getState();

        expect(state.fichiers.fichiers).toEqual([]);
    });

    it("Initialise loading à false", () => {
        const state = store.getState();

        expect(state.fichiers.loading).toBe(false);
    });

    it("Initialise error à null", () => {
        const state = store.getState();

        expect(state.fichiers.error).toBeNull();
    });

    it("Retourne un dispatch fonctionnel", () => {
        expect(typeof store.dispatch).toBe("function");
    });

    it("Permet de dispatcher une action Redux", async () => {
        const { clearFichiers } = await import(
            "../features/fichier/fichierSlice"
        );

        store.dispatch(clearFichiers());

        const state = store.getState();

        expect(state.fichiers.fichiers).toEqual([]);
        expect(state.fichiers.error).toBeNull();
    });
});