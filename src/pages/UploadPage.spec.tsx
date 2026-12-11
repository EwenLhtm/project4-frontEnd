import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { UploadPage } from "./UploadPage";
import { useLocation, useNavigate } from "react-router-dom";
import { upload } from "../features/fichier/fichierService";

const mocks = vi.hoisted(() => ({
  navigate: vi.fn(),
  upload: vi.fn(),
  location: { state: null as { file?: File } | null },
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

vi.mock("../features/fichier/fichierService", () => ({
  upload: mocks.upload,
}));

vi.mock("../utils/fileUtils", () => ({
  formatFileSize: () => "2 Ko",
}));

describe("UploadPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    mocks.location.state = null;

    mocks.upload.mockResolvedValue({
      fichier: { id: 1, name: "document.pdf" },
    });
  });

  it("affiche le titre et le message si aucun fichier n'est sélectionné", () => {
    render(<UploadPage />);

    expect(
      screen.getByRole("heading", { name: "Ajouter un fichier" })
    ).toBeInTheDocument();

    expect(
      screen.getByText("Aucun fichier sélectionné")
    ).toBeInTheDocument();
  });

  it("affiche le fichier transmis dans le state de navigation", () => {
    const file = new File(["contenu"], "document.pdf", {
      type: "application/pdf",
    });

    mocks.location.state = { file };

    render(<UploadPage />);

    expect(screen.getByText("document.pdf")).toBeInTheDocument();
    expect(screen.getByText("2 Ko")).toBeInTheDocument();
  });

  it("ouvre le sélecteur de fichiers au clic sur Changer", () => {
    render(<UploadPage />);

    const fileInput = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;

    const clickSpy = vi.spyOn(fileInput, "click");

    fireEvent.click(screen.getByRole("button", { name: "Changer" }));

    expect(clickSpy).toHaveBeenCalledOnce();
  });

  it("permet de sélectionner un nouveau fichier", () => {
    render(<UploadPage />);

    const file = new File(["contenu"], "nouveau.pdf", {
      type: "application/pdf",
    });

    const fileInput = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;

    fireEvent.change(fileInput, {
      target: { files: [file] },
    });

    expect(screen.getByText("nouveau.pdf")).toBeInTheDocument();
  });

  it("ne modifie pas le fichier si aucun nouveau fichier n'est sélectionné", () => {
    const file = new File(["contenu"], "initial.pdf");

    mocks.location.state = { file };

    render(<UploadPage />);

    const fileInput = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;

    fireEvent.change(fileInput, {
      target: { files: [] },
    });

    expect(screen.getByText("initial.pdf")).toBeInTheDocument();
  });

  it("permet de saisir un mot de passe", () => {
    render(<UploadPage />);

    fireEvent.change(screen.getByLabelText("Mot de passe"), {
      target: { value: "secret123" },
    });

    expect(screen.getByLabelText("Mot de passe")).toHaveValue("secret123");
  });

  it("permet de modifier la durée d'expiration", () => {
    render(<UploadPage />);

    fireEvent.change(screen.getByLabelText("Expiration"), {
      target: { value: "7" },
    });

    expect(screen.getByLabelText("Expiration")).toHaveValue("7");
  });

  it("affiche les champs de tags si un token est présent", () => {
    localStorage.setItem("token", "fake-token");

    render(<UploadPage />);

    expect(
      screen.getByPlaceholderText("Ajouter un tag...")
    ).toBeInTheDocument();
  });

  it("n'affiche pas les tags si aucun token n'est présent", () => {
    render(<UploadPage />);

    expect(
      screen.queryByPlaceholderText("Ajouter un tag...")
    ).not.toBeInTheDocument();
  });

  it("permet d'ajouter un champ de tag", () => {
    localStorage.setItem("token", "fake-token");

    render(<UploadPage />);

    fireEvent.click(screen.getByRole("button", { name: "Ajouter un tag" }));

    expect(
      screen.getAllByPlaceholderText("Ajouter un tag...")
    ).toHaveLength(2);
  });

  it("permet de saisir un tag", () => {
    localStorage.setItem("token", "fake-token");

    render(<UploadPage />);

    const tagInput = screen.getByPlaceholderText("Ajouter un tag...");

    fireEvent.change(tagInput, {
      target: { value: "documents" },
    });

    expect(tagInput).toHaveValue("documents");
  });

  it("désactive les anciens champs de tags après en avoir ajouté un", () => {
    localStorage.setItem("token", "fake-token");

    render(<UploadPage />);

    const firstTag = screen.getByPlaceholderText("Ajouter un tag...");

    fireEvent.change(firstTag, {
      target: { value: "documents" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Ajouter un tag" }));

    const tagInputs = screen.getAllByPlaceholderText("Ajouter un tag...");

    expect(tagInputs[0]).toBeDisabled();
    expect(tagInputs[1]).toBeEnabled();
  });

  it("appelle upload avec les données du formulaire", async () => {
    const file = new File(["contenu"], "document.pdf", {
      type: "application/pdf",
    });

    mocks.location.state = { file };
    localStorage.setItem("token", "fake-token");

    render(<UploadPage />);

    fireEvent.change(screen.getByLabelText("Mot de passe"), {
      target: { value: "secret123" },
    });

    fireEvent.change(screen.getByLabelText("Expiration"), {
      target: { value: "7" },
    });

    fireEvent.change(screen.getByPlaceholderText("Ajouter un tag..."), {
      target: { value: "documents" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Téléverser" }));

    await waitFor(() => {
      expect(mocks.upload).toHaveBeenCalledWith({
        file,
        expiration_time: "7",
        password: "secret123",
        tags: ["documents"],
      });
    });
  });

  it("redirige vers /link après un upload réussi", async () => {
    const file = new File(["contenu"], "document.pdf");

    mocks.location.state = { file };

    render(<UploadPage />);

    fireEvent.click(screen.getByRole("button", { name: "Téléverser" }));

    await waitFor(() => {
      expect(mocks.navigate).toHaveBeenCalledWith("/link", {
        state: {
          fichier: { id: 1, name: "document.pdf" },
        },
      });
    });
  });

  it("affiche une erreur si l'upload échoue", async () => {
    const file = new File(["contenu"], "document.pdf");

    mocks.location.state = { file };
    mocks.upload.mockRejectedValue(new Error("Erreur serveur"));

    render(<UploadPage />);

    fireEvent.click(screen.getByRole("button", { name: "Téléverser" }));

    expect(await screen.findByText("Erreur serveur")).toBeInTheDocument();
  });

  it("affiche le bouton Se connecter si aucun token n'est présent", () => {
    render(<UploadPage />);

    expect(
      screen.getByRole("button", { name: "Se connecter" })
    ).toBeInTheDocument();
  });

  it("redirige vers /login depuis le bouton d'action sans token", () => {
    render(<UploadPage />);

    fireEvent.click(screen.getByRole("button", { name: "Se connecter" }));

    expect(mocks.navigate).toHaveBeenCalledWith("/login");
  });

  it("redirige vers /dashboard depuis le bouton d'action avec un token", () => {
    localStorage.setItem("token", "fake-token");

    render(<UploadPage />);

    fireEvent.click(screen.getByRole("button", { name: "Mon espace" }));

    expect(mocks.navigate).toHaveBeenCalledWith("/dashboard");
  });
});
