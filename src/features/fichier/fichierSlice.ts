import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Fichier } from "./fichier.types";
import { getHistory } from "./fichierService";

type FichierState = {
    fichiers: Fichier[];
    loading: boolean;
    error: string | null;
};

const initialState: FichierState = {
    fichiers: [],
    loading: false,
    error: null
}

export const fetchFichier = createAsyncThunk(
    'fichiers/fetchFichiers',
    async (_, { rejectWithValue }) => {
        try {
            return await getHistory();
        } catch (error: any) {
            return rejectWithValue(error.message);
        }
    }
);

const FichierSlice = createSlice({
    name: "fichiers",
    initialState,
    reducers: {
        clearFichiers(state) {
            state.fichiers = [];
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchFichier.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchFichier.fulfilled, (state, action) => {
                state.loading = false;
                state.fichiers = action.payload.fichiers!;
            })
            .addCase(fetchFichier.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
    }
});

export const { clearFichiers } = FichierSlice.actions;
export default FichierSlice.reducer;