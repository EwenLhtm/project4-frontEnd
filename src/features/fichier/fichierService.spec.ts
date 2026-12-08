import {describe, it, expect, vi, beforeEach, afterEach} from "vitest";
import { getInfo,  upload, download, getHistory, remove } from "./fichierService";

describe("Gestion des Fichiers", () => {
    let fetchMock: ReturnType<typeof vi.fn>

    beforeEach(() => {
        fetchMock = vi.fn();

        vi.stubGlobal("fetch", fetchMock);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("GetInfo réussie", async () => {
        fetchMock.mockResolvedValue({
            ok: true,
            json: async () => ({
                message: "Fichier récupéré avec succès",
                fichier: {
                    id: 9,
                    name: "test.txt",
                    token: "a654a5390fdf38953838044fa1e7a567",
                    url_token: "3ddac604d9",
                    size: 105,
                    upload_date: "2026-12-03T00:00:00+00:00",
                    expiration_date: "2026-12-04T12:17:14+00:00",
                    isExpired: true,
                    tags: []
                },
                "password": true
            })
        });

        const response = await getInfo(
           "3ddac604d9"
        );

        expect(response.message).toBe("Fichier récupéré avec succès");
        expect(fetchMock).toHaveBeenCalledOnce();
    })

    it("GetInfo token invalide", async () => {
        fetchMock.mockResolvedValue({
            ok: false,
            json: async () => ({
                error: "Fichier non trouvé"
            })
        });

        await expect(
            getInfo(
                "Invalide"
            )
        ).rejects.toThrow("Failed to get fichier info");
    })

    it("Upload réussie", async () => {
        fetchMock.mockResolvedValue({
            ok: true,
            json: async () => ({
                message: "Fichier enregistré avec succès",
                fichier: {
                    id: 0,
                    name: "test.txt",
                    token: "string",
                    url_token: "string",
                    size: 7,
                    upload_date: "2026-12-07T00:00:00+00:00",
                    expiration_date: "2026-12-10T00:00:00+00:00",
                    isExpired: false,
                    tags: []
                }
            })
        });

        const file = new File(["Contenu"], "test.txt", {
            type: "text/plain"
        });

        const response = await upload({
            file,
            expiration_time: "7"
        });

        expect(response.message).toBe("Fichier enregistré avec succès");
        expect(fetchMock).toHaveBeenCalledOnce();

        const [url, options] = fetchMock.mock.calls[0];

        expect(url).toContain("/upload");
        expect(options.method).toBe("POST");
        expect(options.body).toBeInstanceOf(FormData);
        expect(options.body.get("file")).toBe(file);
        expect(options.body.get("expiration_time")).toBe("7");
    });

    it("Upload réussie avec password et tags", async () => {
        fetchMock.mockResolvedValue({
            ok: true,
            json: async () => ({
                message: "Fichier enregistré avec succès",
                fichier: {
                    id: 0,
                    name: "test.txt",
                    token: "string",
                    url_token: "string",
                    size: 7,
                    upload_date: "2026-12-07T00:00:00+00:00",
                    expiration_date: "2026-12-10T00:00:00+00:00",
                    isExpired: false,
                    tags: [
                        { name: "truc" }
                    ]
                }
            })
        });

        const file = new File(["Contenu"], "test.txt", {
            type: "text/plain"
        });

        const response = await upload({
            file,
            expiration_time: "7",
            password: "test",
            tags: ["truc"]
        });

        expect(response.message).toBe("Fichier enregistré avec succès");
        expect(fetchMock).toHaveBeenCalledOnce();

        const [url, options] = fetchMock.mock.calls[0];

        expect(url).toContain("/upload");
        expect(options.method).toBe("POST");
        expect(options.body).toBeInstanceOf(FormData);
        expect(options.body.get("file")).toBe(file);
        expect(options.body.get("expiration_time")).toBe("7");
        expect(options.body.get("password")).toBe("test");
        expect(options.body.get("tags")).toBeDefined();
    });

    it("Upload fichier manquant", async () => {
        fetchMock.mockResolvedValue({
            ok: false,
            json: async () => ({
                message: "Upload impossible"
            })
        });

        await expect(
            upload({
                file: null,
                expiration_time: "7"
            })
        ).rejects.toThrow("Upload impossible");

        expect(fetchMock).toHaveBeenCalledOnce();
    });

    it("Download réussie", async () => {
        const blob = new Blob(["Contenu du fichier"], {
            type: "text/plain"
        });

        fetchMock.mockResolvedValue({
            ok: true,
            blob: async () => blob
        });

        const createObjectURL = vi.fn().mockReturnValue("blob:test");
        const revokeObjectURL = vi.fn();

        vi.spyOn(URL, "createObjectURL").mockImplementation(createObjectURL);
        vi.spyOn(URL, "revokeObjectURL").mockImplementation(revokeObjectURL);

        const clickMock = vi.spyOn(
            HTMLAnchorElement.prototype,
            "click"
        ).mockImplementation(() => {});

        await download("abc123", "test.txt", "password");

        expect(fetchMock).toHaveBeenCalledOnce();
        expect(fetchMock.mock.calls[0][1].method).toBe("POST");
        expect(fetchMock.mock.calls[0][1].body.get("password")).toBe("password");

        expect(createObjectURL).toHaveBeenCalledWith(blob);
        expect(clickMock).toHaveBeenCalledOnce();
        expect(revokeObjectURL).toHaveBeenCalledWith("blob:test");
    });

    it("Download avec mot de passe invalide", async () => {
        fetchMock.mockResolvedValue({
            ok: false,
            json: async () => ({
                error: "Mot de passe incorrect"
            })
        });

        await expect(
            download("abc123", "test.txt", "wrong")
        ).rejects.toThrow("Mot de passe incorrect");
    });

    it("GetHistory réussie", async () => {
        localStorage.setItem("token", "fake-token");

        fetchMock.mockResolvedValue({
            ok: true,
            json: async () => ({
                message: "Historique récupéré avec succès",
                fichiers: [
                    {
                        id: 9,
                        name: "test.txt",
                        token: "fake-token",
                        url_token: "abc123",
                        size: 105,
                        upload_date: "2026-12-03T00:00:00+00:00",
                        expiration_date: "2026-12-04T12:17:14+00:00",
                        isExpired: true,
                        tags: []
                    }
                ]
            })
        });

        const response = await getHistory();

        expect(response.message).toBe("Historique récupéré avec succès");
        expect(response.fichiers).toHaveLength(1);
        expect(fetchMock).toHaveBeenCalledOnce();

        const [url, options] = fetchMock.mock.calls[0];

        expect(url).toContain("/history");
        expect(options.method).toBe("GET");
        expect(options.headers.Authorization).toBe("Bearer fake-token");
    });

    it("GetHistory sans token", async () => {
        localStorage.removeItem("token");

        fetchMock.mockResolvedValue({
            ok: false,
            json: async () => ({
                message: "Utilisateur non authentifié"
            })
        });

        await expect(
            getHistory()
        ).rejects.toThrow("Utilisateur non authentifié");

        expect(fetchMock).toHaveBeenCalledOnce();
    });

    it("GetHistory erreur API", async () => {
        localStorage.setItem("token", "fake-token");

        fetchMock.mockResolvedValue({
            ok: false,
            json: async () => ({
                message: "Erreur serveur"
            })
        });

        await expect(
            getHistory()
        ).rejects.toThrow("Erreur serveur");
    });

    it("Remove réussie", async () => {
        fetchMock.mockResolvedValue({
            ok: true,
            json: async () => ({
                message: "Fichier supprimé avec succès"
            })
        });

        const response = await remove(9);

        expect(response.message).toBe("Fichier supprimé avec succès");
        expect(fetchMock).toHaveBeenCalledOnce();
    });

    it("Remove id invalide", async () => {
        fetchMock.mockResolvedValue({
            ok: false,
            json: async () => ({
                error: "Fichier non trouvé ou vous n'êtes pas le créateur"
            })
        });

        await expect(
            remove(99)
        ).rejects.toThrow("Failed to delete");
    });
})