import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { DownloadPage } from "./DownloadPage";
import { useNavigate, useParams } from "react-router-dom";

const mocks = vi.hoisted(() => ({
  navigate: vi.fn(),
  getInfo: vi.fn(),
  download: vi.fn(),
  getDayLeft: vi.fn(() => 3),
  params: { token: "token-123" },
}));

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>(
    "react-router-dom"
  );

  return {
    ...actual,
    useNavigate: () => mocks.navigate,
    useParams: () => mocks.params,
  };
});

vi.mock("../features/fichier/fichierService", () => ({
  getInfo: mocks.getInfo,
  download: mocks.download,
}));

vi.mock("../utils/fileUtils", () => ({
  formatFileSize: () => "2 Ko",
  getDayLeft: mocks.getDayLeft,
}));

const createFile = (overrides = {}) =>
  ({
    id: 1,
    name: "document.pdf",
    size: 2048,
    isExpired: false,
    password: null,
    tags: [],
    url_token: "abc123",
    ...overrides,
  }) as any;

const mockFileResponse = (
  file = createFile(),
  password = false
) => ({
  fichier: file,
  password,
});

describe("DownloadPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mocks.params.token = "token-123";
    mocks.getDayLeft.mockReturnValue(3);
    mocks.getInfo.mockResolvedValue(mockFileResponse());
    mocks.download.mockResolvedValue(undefined);

    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("appelle getInfo avec le token de l'URL", async () => {
    render(<DownloadPage />);

    await waitFor(() => {
      expect(mocks.getInfo).toHaveBeenCalledWith("token-123");
    });
  });

  it("affiche le nom du fichier", async () => {
    render(<DownloadPage />);

    expect(await screen.findByText("document.pdf")).toBeInTheDocument();
  });

  it("affiche la taille du fichier", async () => {
    render(<DownloadPage />);

    expect(await screen.findByText("2 Ko")).toBeInTheDocument();
  });

  it("affiche le message d'expiration avec le nombre de jours", async () => {
    render(<DownloadPage />);

    expect(
      await screen.findByText("Ce fichier expire dans 3 jours.")
    ).toBeInTheDocument();
  });

  it("affiche le message avec 1 jour au singulier", async () => {
    mocks.getDayLeft.mockReturnValue(1);

    render(<DownloadPage />);

    expect(
      await screen.findByText("Ce fichier expire dans 1 jour.")
    ).toBeInTheDocument();
  });

  it("affiche le message d'expiration au pluriel", async () => {
    mocks.getDayLeft.mockReturnValue(2);

    render(<DownloadPage />);

    expect(
      await screen.findByText("Ce fichier expire dans 2 jours.")
    ).toBeInTheDocument();
  });

  it("affiche un message si le fichier est expiré", async () => {
    mocks.getInfo.mockResolvedValue(
      mockFileResponse(createFile({ isExpired: true }))
    );

    render(<DownloadPage />);

    expect(
      await screen.findByText(
        "Ce fichier a expiré, il n'est plus stocké chez nous."
      )
    ).toBeInTheDocument();
  });

  it("désactive le bouton Télécharger si le fichier est expiré", async () => {
    mocks.getInfo.mockResolvedValue(
      mockFileResponse(createFile({ isExpired: true }))
    );

    render(<DownloadPage />);

    expect(
      await screen.findByRole("button", { name: "Télécharger" })
    ).toBeDisabled();
  });

  it("n'affiche pas le champ mot de passe si le fichier n'en possède pas", async () => {
    render(<DownloadPage />);

    await screen.findByText("document.pdf");

    expect(screen.queryByLabelText("Mot de passe")).not.toBeInTheDocument();
  });

  it("affiche le champ mot de passe si nécessaire", async () => {
    mocks.getInfo.mockResolvedValue(mockFileResponse(createFile(), true));

    render(<DownloadPage />);

    expect(
      await screen.findByLabelText("Mot de passe")
    ).toBeInTheDocument();
  });

  it("désactive le téléchargement si le mot de passe est vide", async () => {
    mocks.getInfo.mockResolvedValue(mockFileResponse(createFile(), true));

    render(<DownloadPage />);

    expect(
      await screen.findByRole("button", { name: "Télécharger" })
    ).toBeDisabled();
  });

  it("active le téléchargement après la saisie du mot de passe", async () => {
    mocks.getInfo.mockResolvedValue(mockFileResponse(createFile(), true));

    render(<DownloadPage />);

    const passwordInput = await screen.findByLabelText("Mot de passe");

    fireEvent.change(passwordInput, {
      target: { value: "secret123" },
    });

    expect(
      screen.getByRole("button", { name: "Télécharger" })
    ).toBeEnabled();
  });

  it("appelle download avec le token, le nom et le mot de passe", async () => {
    mocks.getInfo.mockResolvedValue(mockFileResponse(createFile(), true));

    render(<DownloadPage />);

    const passwordInput = await screen.findByLabelText("Mot de passe");

    fireEvent.change(passwordInput, {
      target: { value: "secret123" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Télécharger" }));

    await waitFor(() => {
      expect(mocks.download).toHaveBeenCalledWith(
        "token-123",
        "document.pdf",
        "secret123"
      );
    });
  });

  it("appelle download sans mot de passe si le fichier n'en possède pas", async () => {
    render(<DownloadPage />);

    await screen.findByText("document.pdf");

    fireEvent.click(screen.getByRole("button", { name: "Télécharger" }));

    await waitFor(() => {
      expect(mocks.download).toHaveBeenCalledWith(
        "token-123",
        "document.pdf",
        ""
      );
    });
  });

  it("affiche une notification après un téléchargement réussi", async () => {
    render(<DownloadPage />);

    await screen.findByText("document.pdf");

    fireEvent.click(screen.getByRole("button", { name: "Télécharger" }));

    expect(
      await screen.findByText(
        "Le téléchargement s'est correctement lancé"
      )
    ).toBeInTheDocument();
  });

  it("affiche une erreur si le téléchargement échoue", async () => {
    mocks.download.mockRejectedValue(new Error("Mot de passe incorrect"));

    render(<DownloadPage />);

    await screen.findByText("document.pdf");

    fireEvent.click(screen.getByRole("button", { name: "Télécharger" }));

    expect(
      await screen.findByText("Mot de passe incorrect")
    ).toBeInTheDocument();
  });

  it("affiche Fichier introuvable si getInfo échoue", async () => {
    const consoleSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    mocks.getInfo.mockRejectedValue(new Error("Fichier introuvable"));

    render(<DownloadPage />);

    expect(
      await screen.findByRole("heading", { name: "Fichier introuvable" })
    ).toBeInTheDocument();

    expect(consoleSpy).toHaveBeenCalled();
  });

  it("permet de retourner à l'accueil", async () => {
    mocks.getInfo.mockRejectedValue(new Error("Erreur"));

    render(<DownloadPage />);

    fireEvent.click(
      await screen.findByRole("button", { name: "Retour à l'accueil" })
    );

    expect(mocks.navigate).toHaveBeenCalledWith("/");
  });

  it("affiche Se connecter sans token", () => {
    render(<DownloadPage />);

    expect(
      screen.getByRole("button", { name: "Se connecter" })
    ).toBeInTheDocument();
  });

  it("affiche Mon espace avec un token", () => {
    localStorage.setItem("token", "fake-token");

    render(<DownloadPage />);

    expect(
      screen.getByRole("button", { name: "Mon espace" })
    ).toBeInTheDocument();
  });

  it("redirige vers /login sans token", () => {
    render(<DownloadPage />);

    fireEvent.click(
      screen.getByRole("button", { name: "Se connecter" })
    );

    expect(mocks.navigate).toHaveBeenCalledWith("/login");
  });

  it("redirige vers /dashboard avec un token", () => {
    localStorage.setItem("token", "fake-token");

    render(<DownloadPage />);

    fireEvent.click(
      screen.getByRole("button", { name: "Mon espace" })
    );

    expect(mocks.navigate).toHaveBeenCalledWith("/dashboard");
  });
});
