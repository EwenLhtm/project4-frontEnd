export type FichierData = {
    file: File;
    expiration_time: string;
    password?: string ;
    tags?: string[];
}

export type FichierResponse = {
    message: string;
    fichier?: Fichier;
    fichiers?: Fichier[];
    password?: boolean;
}

export type  Fichier = {
    id: number,
    name: string;
    token: string;
    url_token: string;
    size: number,
    upload_date: string;
    expiration_date: string;
    isExpired: boolean;
    password?: boolean;
    tags: [{ name: string }];
}