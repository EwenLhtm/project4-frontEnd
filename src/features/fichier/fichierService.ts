import type { FichierData, FichierResponse, Fichier } from "./fichier.types";

const API_URL = import.meta.env.VITE_API_URL as string;

export async function getHistory(): Promise<FichierResponse> {
    const response = await fetch(`${API_URL}/history`, {
        method: 'GET',
        headers: {
            'content-type': 'application/json',
            'accept': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        throw new Error(errorData?.message || "Failed to get all notes");
    }

    const fichierReponse = await response.json() as FichierResponse;
    return fichierReponse;
}