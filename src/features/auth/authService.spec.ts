import { describe, it, expect } from "vitest";
import { login, register } from "./authService";

describe("Connexion à l'API", () => {
    let fetchMock: ReturnType<typeof vi.fn>;

    beforeEach(() => {
        fetchMock = vi.fn();

        vi.stubGlobal("fetch", fetchMock);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("Connexion réussie", async () => {
        fetchMock.mockResolvedValue({
            ok: true,
            json: async () => ({
                token: "fake-token"
            })
        });

        const response = await login({
            email: "user@example.com",
            password: "user"
        });

        expect(response.token).toBe("fake-token")
        expect(fetchMock).toHaveBeenCalledOnce();
    });

    it("Connexion Invalide", async () => {
        fetchMock.mockResolvedValue({
            ok: false,
            json: async () => ({
                message: "Identifiants invalides"
            })
        });

        await expect(
            login({
                email: "user@example.com",
                password: "Invalide"
            })
        ).rejects.toThrow("Identifiants invalides");
    })

    it("Enregistrement réussie", async () => {
        fetchMock.mockResolvedValue({
            ok: true,
            json: async () => ({
                message: "Registration successful",
                user: {
                    id: 1,
                    email: "jDoe@gmail.com"
                }
            })
        })

        const response = await register({
            email: "jDoe@gmail.com",
            password: "jdoemdp127",
            passwordConfirmation: "jdoemdp127"
        });

        expect(response.message).toBe("Registration successful");
        expect(fetchMock).toHaveBeenCalledOnce();
    })

    it("Enregistrement invalide", async () => {
        fetchMock.mockResolvedValue({
            ok: false,
            json: async () => ({
                message: "Données invalides"
            })
        })

        await expect(
            register({
                email: "jDoe@gmail.com",
                password: "jdoemdp127",
                passwordConfirmation: "invalide"
            })
        ).rejects.toThrow("Données invalides");
    })
});