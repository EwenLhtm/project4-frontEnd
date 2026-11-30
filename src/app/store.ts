import { configureStore } from '@reduxjs/toolkit';
import FichierReducer from '../features/fichier/fichierSlice';

export const store = configureStore({
    reducer: {
        fichiers: FichierReducer,
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;