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
            if (tag != "") {
                formData.append("tags[]", tag);
            }
        });
    }

    var url: string = `${API_URL}/upload`;
    var headers: {accept: string, Authorization?: string} = {
            'accept': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("token")}`       
    }

    if (!localStorage.getItem("token")) {
        url+= "_anonymous";
        headers = {
            'accept': 'application/json'
        }
    } 

    const response = await fetch(url, {
        method: 'POST',
        headers: headers,
        body: formData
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

export async function remove(
    id: number
): Promise<FichierResponse> {
    const response = await fetch(`${API_URL}/delete/${id}`, {
        method: 'DELETE',
        headers: {
            'content-type': 'application/json',
            'accept': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem("token")}`
        }
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        throw new Error(errorData?.message || "Failed to delete"); 
    }

    return await response.json() as FichierResponse;
}