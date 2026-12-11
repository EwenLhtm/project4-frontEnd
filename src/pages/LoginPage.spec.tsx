import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { LoginPage } from "./LoginPage";

vi.mock("../components/auth/AuthForm", () => ({
  AuthForm: ({ mode }: { mode: string }) => (
    <div data-testid="auth-form">Mode : {mode}</div>
  ),
}));

describe("LoginPage", () => {
  it("affiche le formulaire en mode connexion", () => {
    render(<LoginPage />);

    expect(screen.getByTestId("auth-form")).toHaveTextContent(
      "Mode : login"
    );
  });
});