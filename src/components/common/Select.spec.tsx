import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { Select } from "./select"

const options = [
  { label: "Tous les fichiers", value: "all" },
  { label: "Actifs", value: "active" },
  { label: "Expirés", value: "expired" },
]

describe("Select", () => {
  it("affiche le label", () => {
    render(<Select label="Filtrer par statut" options={options} />)

    expect(screen.getByText("Filtrer par statut")).toBeInTheDocument()
  })

  it("associe correctement le label au select", () => {
    render(<Select label="Statut" options={options} />)

    expect(screen.getByRole("combobox", { name: "Statut" }))
      .toBeInTheDocument()
  })

  it("affiche toutes les options", () => {
    render(<Select label="Statut" options={options} />)

    expect(screen.getByRole("option", { name: "Tous les fichiers" }))
      .toBeInTheDocument()
    expect(screen.getByRole("option", { name: "Actifs" }))
      .toBeInTheDocument()
    expect(screen.getByRole("option", { name: "Expirés" }))
      .toBeInTheDocument()
  })

  it("sélectionne la valeur fournie", () => {
    render(
      <Select label="Statut" options={options} value="active" />
    )

    expect(screen.getByRole("combobox")).toHaveValue("active")
  })

  it("appelle onChange avec la valeur sélectionnée", () => {
    const handleChange = vi.fn()

    render(
      <Select
        label="Statut"
        options={options}
        value="all"
        onChange={handleChange}
      />
    )

    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "expired" },
    })

    expect(handleChange).toHaveBeenCalledWith("expired")
    expect(handleChange).toHaveBeenCalledTimes(1)
  })

  it("n'appelle pas onChange si aucun callback n'est fourni", () => {
    render(<Select label="Statut" options={options} value="all" />)

    expect(() => {
      fireEvent.change(screen.getByRole("combobox"), {
        target: { value: "active" },
      })
    }).not.toThrow()
  })

  it("désactive le select lorsque disabled vaut true", () => {
    render(<Select label="Statut" options={options} disabled />)

    expect(screen.getByRole("combobox")).toBeDisabled()
  })

  it("laisse le select activé par défaut", () => {
    render(<Select label="Statut" options={options} />)

    expect(screen.getByRole("combobox")).toBeEnabled()
  })

  it("applique une classe CSS personnalisée", () => {
    const { container } = render(
      <Select
        label="Statut"
        options={options}
        className="custom-select"
      />
    )

    expect(container.firstChild).toHaveClass("custom-select")
  })

  it("utilise w-full comme classe par défaut", () => {
    const { container } = render(
      <Select label="Statut" options={options} />
    )

    expect(container.firstChild).toHaveClass("w-full")
  })

  it("fonctionne avec une liste d'options vide", () => {
    render(<Select label="Statut" options={[]} />)

    expect(screen.getByRole("combobox")).toBeInTheDocument()
    expect(screen.queryAllByRole("option")).toHaveLength(0)
  })
})