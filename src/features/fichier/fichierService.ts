import type { FichierData, FichierResponse } from "./fichier.types";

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

    const fichierResponse = await response.json() as FichierResponse;
    return fichierResponse;
}

export async function upload(
    data: FichierData
): Promise<FichierResponse> {
    const formData = new FormData();

    formData.append("file", data.file);
    formData.append("expiration_time", data.expiration_time);

    if(data.password) {
        formData.append("password", data.password);
    }

    if(data.tags) {
        data.tags.forEach((tag) => {
            formData.append("tags[]", tag);
        });
    }

    const response = await fetch(`${API_URL}/upload`, {
        method: 'POST',
        headers: {
            'accept': 'appplication/json',
            'Authorization': `Bearer ${localStorage.getItem("token")}`       
        },
        body: formData
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        throw new Error(errorData?.message || 'Failed to upload file');
    }

    const fichierData = await response.json() as FichierResponse;
    return fichierData;
}

export async function upload_anonymous(
    data: FichierData
): Promise<FichierResponse> {
    const response = await fetch(`${API_URL}/upload`, {
        method: 'POST',
        headers: {
            'content-type': 'multipart/form-data',
            'accept': 'multipart/form-data',      
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        throw new Error(errorData?.message || 'Failed to upload file');
    }

    const fichierData = await response.json() as FichierResponse;
    return fichierData;
}

export async function getInfo(
    token: string
): Promise<FichierResponse> {
    const response = await fetch(`${API_URL}/info/${token}`, {
        method: 'GET',
        headers: {
            'content-type': 'application/json',
            'accept': 'application/json'
        }
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        throw new Error(errorData?.message || 'Failed to get fichier info');
    }

    const fichierResponse = await response.json() as FichierResponse;
    return fichierResponse;
}

export async function download(
    url_token: string,
    file_name: string,
    password: string
) {
    const formData = new FormData();

    formData.append("password", password);

    const response = await fetch(`${API_URL}/download/${url_token}`, {
        method: 'POST',
        body: formData
    });

    if (!response.ok)  {
        const errorData = await response.json().catch(() => null);

        throw new Error(errorData?.error || "Failed to download the file");
    }

    const blob = await response.blob();

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = file_name;
    document.body.appendChild(link);
    link.click();

    link.remove();
    window.URL.revokeObjectURL(url);
}