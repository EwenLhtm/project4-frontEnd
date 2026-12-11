import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, useParams } from "react-router-dom";
import AppRoutes from "./AppRoutes";

// Mock des pages
vi.mock("../pages/HomePage", () => ({
    default: () => <div>HomePage</div>,
}));

vi.mock("../pages/DashboardPage", () => ({
    DashboardPage: () => <div>DashboardPage</div>,
}));

vi.mock("../pages/RegisterPage", () => ({
    RegisterPage: () => <div>RegisterPage</div>,
}));

vi.mock("../pages/DownloadPage", () => ({
    DownloadPage: () => {
        const { token } = useParams();
        return <div>DownloadPage - {token}</div>;
    },
}));

vi.mock("../pages/LoginPage", () => ({
    LoginPage: () => <div>LoginPage</div>,
}));

vi.mock("../pages/UploadPage", () => ({
    UploadPage: () => <div>UploadPage</div>,
}));

vi.mock("../pages/UploadSuccessPage", () => ({
    UploadSuccessPage: () => <div>UploadSuccessPage</div>,
}));

describe("AppRoutes", () => {
    const renderRoute = (route: string) => {
        return render(
            <MemoryRouter initialEntries={[route]}>
                <AppRoutes />
            </MemoryRouter>
        );
    };

    it("Affiche la page d'accueil", () => {
        renderRoute("/");

        expect(screen.getByText("HomePage")).toBeInTheDocument();
    });

    it("Affiche la page Dashboard", () => {
        renderRoute("/dashboard");

        expect(screen.getByText("DashboardPage")).toBeInTheDocument();
    });

    it("Affiche la page Download avec le token", () => {
        renderRoute("/download/abc123");

        expect(screen.getByText("DownloadPage - abc123")).toBeInTheDocument();
    });

    it("Affiche la page Login", () => {
        renderRoute("/login");

        expect(screen.getByText("LoginPage")).toBeInTheDocument();
    });

    it("Affiche la page Register", () => {
        renderRoute("/register");

        expect(screen.getByText("RegisterPage")).toBeInTheDocument();
    });

    it("Affiche la page Upload", () => {
        renderRoute("/upload");

        expect(screen.getByText("UploadPage")).toBeInTheDocument();
    });

    it("Affiche la page UploadSuccess", () => {
        renderRoute("/link");

        expect(screen.getByText("UploadSuccessPage")).toBeInTheDocument();
    });
});