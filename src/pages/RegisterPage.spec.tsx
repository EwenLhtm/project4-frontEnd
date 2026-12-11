import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { RegisterPage } from "./RegisterPage";

vi.mock("../components/auth/AuthForm", () => ({
  AuthForm: ({ mode }: { mode: string }) => (
    <div data-testid="auth-form">Mode : {mode}</div>
  ),
}));

describe("RegisterPage", () => {
  it("affiche le formulaire en mode inscription", () => {
    render(<RegisterPage />);

    expect(screen.getByTestId("auth-form")).toHaveTextContent(
      "Mode : register"
    );
  });
});