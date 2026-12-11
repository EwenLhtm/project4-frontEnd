import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { Input } from "./Input"

describe("Input", () => {
  it("affiche le label", () => {
    render(<Input label="Adresse e-mail" />)

    expect(screen.getByText("Adresse e-mail")).toBeInTheDocument()
  })

  it("associe correctement le label au champ", () => {
    render(<Input label="Adresse e-mail" />)

    expect(
      screen.getByRole("textbox", { name: "Adresse e-mail" })
    ).toBeInTheDocument()
  })

  it("utilise le type text par défaut", () => {
    render(<Input label="Nom" />)

    expect(screen.getByRole("textbox")).toHaveAttribute("type", "text")
  })

  it("utilise un placeholder vide par défaut", () => {
    render(<Input label="Nom" />)

    expect(screen.getByRole("textbox")).toHaveAttribute("placeholder", "")
  })

  it("affiche un placeholder personnalisé", () => {
    render(
      <Input label="Nom" placeholder="Saisissez votre nom" />
    )

    expect(
      screen.getByPlaceholderText("Saisissez votre nom")
    ).toBeInTheDocument()
  })

  it("utilise le type personnalisé", () => {
    render(<Input label="Mot de passe" type="password" />)

    expect(screen.getByLabelText("Mot de passe")).toHaveAttribute(
      "type",
      "password"
    )
  })

  it("affiche la valeur fournie", () => {
    render(<Input label="Nom" value="Alice" />)

    expect(screen.getByRole("textbox")).toHaveValue("Alice")
  })

  it("appelle onChange avec la nouvelle valeur", () => {
    const handleChange = vi.fn()

    render(<Input label="Nom" onChange={handleChange} />)

    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "Alice" },
    })

    expect(handleChange).toHaveBeenCalledWith("Alice")
  })

  it("n'appelle pas onChange si aucun callback n'est fourni", () => {
    render(<Input label="Nom" />)

    expect(() => {
      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: "Alice" },
      })
    }).not.toThrow()
  })

  it("désactive le champ lorsque disabled vaut true", () => {
    render(<Input label="Nom" disabled />)

    expect(screen.getByRole("textbox")).toBeDisabled()
  })

  it("laisse le champ activé par défaut", () => {
    render(<Input label="Nom" />)

    expect(screen.getByRole("textbox")).toBeEnabled()
  })

  it("accepte une classe CSS personnalisée", () => {
    const { container } = render(
      <Input label="Nom" className="custom-input" />
    )

    expect(container.firstChild).toHaveClass("custom-input")
  })

  it("utilise w-full comme classe par défaut", () => {
    const { container } = render(<Input label="Nom" />)

    expect(container.firstChild).toHaveClass("w-full")
  })
})
