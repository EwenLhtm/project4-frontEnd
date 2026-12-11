import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { UploadSuccessPage } from "./UploadSuccessPage";

const mocks = vi.hoisted(() => ({
  navigate: vi.fn(),
  getDayLeft: vi.fn(),
  formatFileSize: vi.fn(),
  location: { state: null as { fichier?: any } | null },
}));

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>(
    "react-router-dom"
  );

  return {
    ...actual,
    useNavigate: () => mocks.navigate,
    useLocation: () => mocks.location,
  };
});

vi.mock("../utils/fileUtils", () => ({
  getDayLeft: mocks.getDayLeft,
  formatFileSize: mocks.formatFileSize,
}));

const createFile = (overrides = {}) => ({
  id: 1,
  name: "document.pdf",
  size: 2048,
  url_token: "abc123",
  isExpired: false,
  password: null,
  tags: [],
  ...overrides,
});

describe("UploadSuccessPage", () => {
  const originalOrigin = window.location.origin;

  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();

    mocks.location.state = {
      fichier: createFile(),
    };

    mocks.getDayLeft.mockReturnValue(3);
    mocks.formatFileSize.mockReturnValue("2 Ko");
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("affiche le titre de la page", () => {
    render(<UploadSuccessPage />);

    expect(
      screen.getByRole("heading", { name: "Ajouter un fichier" })
    ).toBeInTheDocument();
  });

  it("affiche le nom et la taille du fichier", () => {
    render(<UploadSuccessPage />);

    expect(screen.getByText("document.pdf")).toBeInTheDocument();
    expect(screen.getByText("2 Ko")).toBeInTheDocument();
  });

  it("calcule le nombre de jours restants à partir du fichier", () => {
    const fichier = createFile();

    mocks.location.state = { fichier };

    render(<UploadSuccessPage />);

    expect(mocks.getDayLeft).toHaveBeenCalledWith(fichier);
    expect(mocks.formatFileSize).toHaveBeenCalledWith(fichier);
  });

  it("affiche la durée de conservation en jours", () => {
    mocks.getDayLeft.mockReturnValue(3);

    render(<UploadSuccessPage />);

    expect(
      screen.getByText(/pendant 3 jours/i)
    ).toBeInTheDocument();
  });

  it("affiche une journée au singulier", () => {
    mocks.getDayLeft.mockReturnValue(1);

    render(<UploadSuccessPage />);

    expect(
      screen.getByText(/pendant une journée/i)
    ).toBeInTheDocument();
  });

  it("affiche une semaine pour une durée de 7 jours", () => {
    mocks.getDayLeft.mockReturnValue(7);

    render(<UploadSuccessPage />);

    expect(
      screen.getByText(/pendant une semaine/i)
    ).toBeInTheDocument();
  });

  it("affiche le lien de téléchargement", () => {
    render(<UploadSuccessPage />);

    expect(
      screen.getByText(
        `${originalOrigin}/download/abc123`
      )
    ).toBeInTheDocument();
  });

  it("copie le lien dans le presse-papiers", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);

    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(<UploadSuccessPage />);

    fireEvent.click(
      screen.getByRole("button", { name: "Copier le lien" })
    );

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(
        `${originalOrigin}/download/abc123`
      );
    });
  });

  it("affiche un message de succès après la copie", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: vi.fn().mockResolvedValue(undefined) },
    });

    render(<UploadSuccessPage />);

    fireEvent.click(
      screen.getByRole("button", { name: "Copier le lien" })
    );

    expect(
      await screen.findByText("Copier réussis")
    ).toBeInTheDocument();
  });

  it("affiche un message d'erreur si la copie échoue", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: vi.fn().mockRejectedValue(new Error("Clipboard error")),
      },
    });

    render(<UploadSuccessPage />);

    fireEvent.click(
      screen.getByRole("button", { name: "Copier le lien" })
    );

    expect(
      await screen.findByText("Erreur lors de la copie")
    ).toBeInTheDocument();
  });

  it("affiche le bouton Se connecter sans token", () => {
    render(<UploadSuccessPage />);

    expect(
      screen.getByRole("button", { name: "Se connecter" })
    ).toBeInTheDocument();
  });

  it("affiche le bouton Mon espace avec un token", () => {
    localStorage.setItem("token", "fake-token");

    render(<UploadSuccessPage />);

    expect(
      screen.getByRole("button", { name: "Mon espace" })
    ).toBeInTheDocument();
  });

  it("redirige vers /login sans token", () => {
    render(<UploadSuccessPage />);

    fireEvent.click(
      screen.getByRole("button", { name: "Se connecter" })
    );

    expect(mocks.navigate).toHaveBeenCalledWith("/login");
  });

  it("redirige vers /dashboard avec un token", () => {
    localStorage.setItem("token", "fake-token");

    render(<UploadSuccessPage />);

    fireEvent.click(
      screen.getByRole("button", { name: "Mon espace" })
    );

    expect(mocks.navigate).toHaveBeenCalledWith("/dashboard");
  });
});
