import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { AuthForm } from "./AuthForm";
import { login, register } from "../../features/auth/authService";
import { useNavigate } from "react-router-dom";

// Mocks
vi.mock("../../features/auth/authService", () => ({
    login: vi.fn(),
    register: vi.fn(),
}));

vi.mock("react-router-dom", async (importOriginal) => {
    const actual = await importOriginal<typeof import("react-router-dom")>();

    return {
        ...actual,
        useNavigate: vi.fn(),
    };
});

vi.mock("../common/PageLayout", () => ({
    PageLayout: ({ children }: { children: React.ReactNode }) => (
        <div>{children}</div>
    ),
}));

vi.mock("../common/NoticeMessage", () => ({
    NoticeMessage: ({ notice }: { notice: any }) =>
        notice ? <div role="alert">{notice.message}</div> : null,
}));

const mockedLogin = vi.mocked(login);
const mockedRegister = vi.mocked(register);
const mockedNavigate = vi.fn();

describe("AuthForm", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();

        vi.mocked(useNavigate).mockReturnValue(mockedNavigate);
    });

    afterEach(() => {
        cleanup();
    });

    describe("Mode login", () => {
        it("Affiche le formulaire de connexion", () => {
            render(<AuthForm mode="login" />);

            expect(
                screen.getByRole("heading", { name: "Connexion" })
            ).toBeInTheDocument();
            expect(screen.getByLabelText("Email")).toBeInTheDocument();
            expect(screen.getByLabelText("Mot de passe")).toBeInTheDocument();

            expect(
                screen.queryByLabelText("Vérification du mot de passe")
            ).not.toBeInTheDocument();
        });

        it("Connecte un utilisateur avec succès", async () => {
            mockedLogin.mockResolvedValue({
                token: "fake-token",
            } as any);

            render(<AuthForm mode="login" />);

            fireEvent.change(screen.getByLabelText("Email"), {
                target: { value: "test@test.com" },
            });

            fireEvent.change(screen.getByLabelText("Mot de passe"), {
                target: { value: "password123" },
            });

            fireEvent.click(
                screen.getByRole("button", { name: "Connexion" })
            );

            await waitFor(() => {
                expect(mockedLogin).toHaveBeenCalledWith({
                    email: "test@test.com",
                    password: "password123",
                });

                expect(localStorage.getItem("token")).toBe("fake-token");
                expect(mockedNavigate).toHaveBeenCalledWith("/dashboard");
            });
        });

        it("Affiche une erreur lorsque la connexion échoue", async () => {
            mockedLogin.mockRejectedValue(new Error("Identifiants incorrects"));

            render(<AuthForm mode="login" />);

            fireEvent.change(screen.getByLabelText("Email"), {
                target: { value: "test@test.com" },
            });

            fireEvent.change(screen.getByLabelText("Mot de passe"), {
                target: { value: "wrong-password" },
            });

            fireEvent.click(
                screen.getByRole("button", { name: "Connexion" })
            );

            expect(await screen.findByRole("alert")).toHaveTextContent(
                "Identifiants incorrects"
            );

            expect(mockedNavigate).not.toHaveBeenCalled();
        });

        it("Redirige vers l'inscription", () => {
            render(<AuthForm mode="login" />);

            fireEvent.click(
                screen.getByRole("button", { name: "Créer un compte" })
            );

            expect(mockedNavigate).toHaveBeenCalledWith("/register");
        });
    });

    describe("Mode register", () => {
        it("Affiche le formulaire d'inscription", () => {
            render(<AuthForm mode="register" />);

            expect(screen.getByText("Créer un compte")).toBeInTheDocument();

            expect(
                screen.getByLabelText("Vérification du mot de passe")
            ).toBeInTheDocument();

            expect(
                screen.getByRole("button", { name: "Créer mon compte" })
            ).toBeInTheDocument();
        });

        it("Inscrit un utilisateur avec succès", async () => {
            mockedRegister.mockResolvedValue({} as any);

            render(<AuthForm mode="register" />);

            fireEvent.change(screen.getByLabelText("Email"), {
                target: { value: "test@test.com" },
            });

            fireEvent.change(screen.getByLabelText("Mot de passe"), {
                target: { value: "password123" },
            });

            fireEvent.change(
                screen.getByLabelText("Vérification du mot de passe"),
                {
                    target: { value: "password123" },
                }
            );

            fireEvent.click(
                screen.getByRole("button", { name: "Créer mon compte" })
            );

            await waitFor(() => {
                expect(mockedRegister).toHaveBeenCalledWith({
                    email: "test@test.com",
                    password: "password123",
                    passwordConfirmation: "password123",
                });

                expect(mockedNavigate).toHaveBeenCalledWith("/login");
            });
        });

        it("Affiche une erreur lorsque l'inscription échoue", async () => {
            mockedRegister.mockRejectedValue(
                new Error("Email déjà utilisé")
            );

            render(<AuthForm mode="register" />);

            fireEvent.change(screen.getByLabelText("Email"), {
                target: { value: "test@test.com" },
            });

            fireEvent.change(screen.getByLabelText("Mot de passe"), {
                target: { value: "password123" },
            });

            fireEvent.change(
                screen.getByLabelText("Vérification du mot de passe"),
                {
                    target: { value: "password123" },
                }
            );

            fireEvent.click(
                screen.getByRole("button", { name: "Créer mon compte" })
            );

            expect(await screen.findByRole("alert")).toHaveTextContent(
                "Email déjà utilisé"
            );

            expect(mockedNavigate).not.toHaveBeenCalled();
        });

        it("Redirige vers la connexion", () => {
            render(<AuthForm mode="register" />);

            fireEvent.click(
                screen.getByRole("button", { name: "J'ai déjà un compte" })
            );

            expect(mockedNavigate).toHaveBeenCalledWith("/login");
        });
    });
});