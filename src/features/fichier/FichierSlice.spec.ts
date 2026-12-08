import { describe, it, expect, vi, beforeEach } from "vitest";
import reducer, { fetchFichier, clearFichiers } from "./fichierSlice";
import { getHistory } from "./fichierService";

vi.mock("./fichierService", () => ({
    getHistory: vi.fn()
}));

describe("FichierSlice", () => {
    let initialState: ReturnType<typeof reducer>;

    beforeEach(() => {
        initialState = {
            fichiers: [],
            loading: false,
            error: null
        };
    });

    it("État initial", () => {
        const state = reducer(undefined, { type: "unknown" });

        expect(state.fichiers).toEqual([]);
        expect(state.loading).toBe(false);
        expect(state.error).toBeNull();
    });

    it("Clear fichiers", () => {
        const state = {
            fichiers: [{ id: 1, name: "test.txt" }] as any,
            loading: false,
            error: "Erreur"
        };

        const newState = reducer(state, clearFichiers());

        expect(newState.fichiers).toEqual([]);
        expect(newState.error).toBeNull();
    });

    it("Fetch fichiers pending", () => {
        const action = { type: fetchFichier.pending.type };

        const state = reducer(initialState, action);

        expect(state.loading).toBe(true);
        expect(state.error).toBeNull();
    });

    it("Fetch fichiers fulfilled", () => {
        const fichiers = [
            { id: 1, name: "test.txt" }
        ];

        const action = {
            type: fetchFichier.fulfilled.type,
            payload: { fichiers }
        };

        const state = reducer(initialState, action);

        expect(state.loading).toBe(false);
        expect(state.fichiers).toEqual(fichiers);
    });

    it("Fetch fichiers rejected", () => {
        const action = {
            type: fetchFichier.rejected.type,
            payload: "Erreur API"
        };

        const state = reducer(initialState, action);

        expect(state.loading).toBe(false);
        expect(state.error).toBe("Erreur API");
    });

    it("Fetch fichiers appelle getHistory", async () => {
        vi.mocked(getHistory).mockResolvedValue({
            message: "Historique récupéré avec succès",
            fichiers: []
        } as any);

        const dispatch = vi.fn();
        const thunk = fetchFichier();

        await thunk(dispatch, () => initialState, undefined);

        expect(getHistory).toHaveBeenCalledOnce();
        expect(dispatch).toHaveBeenCalledTimes(2);
    });
});