import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import HomePage from "./HomePage";
import { useNavigate } from "react-router-dom";

const mocks = vi.hoisted(() => ({
  navigate: vi.fn(),
}));

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>(
    "react-router-dom"
  );

  return {
    ...actual,
    useNavigate: () => mocks.navigate,
  };
});

describe("HomePage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("affiche le titre de la page", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", {
        name: "Tu veux partager un fichier ?",
      })
    ).toBeInTheDocument();
  });

  it("affiche le bouton Se connecter si aucun token n'est présent", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("button", { name: "Se connecter" })
    ).toBeInTheDocument();
  });

  it("affiche le bouton Mon espace si un token est présent", () => {
    localStorage.setItem("token", "fake-token");

    render(<HomePage />);

    expect(
      screen.getByRole("button", { name: "Mon espace" })
    ).toBeInTheDocument();
  });

  it("ouvre le sélecteur de fichiers au clic sur le bouton", () => {
    render(<HomePage />);

    const fileInput = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;

    const clickSpy = vi.spyOn(fileInput, "click");

    fireEvent.click(
      screen.getByRole("button", {
        name: "Choisir un fichier à partager",
      })
    );

    expect(clickSpy).toHaveBeenCalledOnce();
  });

  it("redirige vers /upload avec le fichier sélectionné", () => {
    render(<HomePage />);

    const file = new File(["contenu"], "document.pdf", {
      type: "application/pdf",
    });

    const fileInput = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;

    fireEvent.change(fileInput, {
      target: { files: [file] },
    });

    expect(mocks.navigate).toHaveBeenCalledWith("/upload", {
      state: { file },
    });
  });

  it("ne navigue pas si aucun fichier n'est sélectionné", () => {
    render(<HomePage />);

    const fileInput = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;

    fireEvent.change(fileInput, {
      target: { files: [] },
    });

    expect(mocks.navigate).not.toHaveBeenCalled();
  });

  it("redirige vers /dashboard si un token est présent", () => {
    localStorage.setItem("token", "fake-token");

    render(<HomePage />);

    fireEvent.click(
      screen.getByRole("button", { name: "Mon espace" })
    );

    expect(mocks.navigate).toHaveBeenCalledWith("/dashboard");
  });

  it("redirige vers /login si aucun token n'est présent", () => {
    render(<HomePage />);

    fireEvent.click(
      screen.getByRole("button", { name: "Se connecter" })
    );

    expect(mocks.navigate).toHaveBeenCalledWith("/login");
  });
});
