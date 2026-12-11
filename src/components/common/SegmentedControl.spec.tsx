import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { SegmentedControl } from "./SegmentedControl"

const options = [
  { label: "Tous", value: "all" },
  { label: "Actifs", value: "active" },
  { label: "Expirés", value: "expired" },
]

describe("SegmentedControl", () => {
  it("affiche toutes les options", () => {
    render(
      <SegmentedControl
        options={options}
        value="all"
        onChange={vi.fn()}
        ariaLabel="Filtrer les fichiers"
      />
    )

    expect(screen.getByText("Tous")).toBeInTheDocument()
    expect(screen.getByText("Actifs")).toBeInTheDocument()
    expect(screen.getByText("Expirés")).toBeInTheDocument()
  })

  it("affiche un groupe de boutons radio accessible", () => {
    render(
      <SegmentedControl
        options={options}
        value="all"
        onChange={vi.fn()}
        ariaLabel="Filtrer les fichiers"
      />
    )

    expect(
      screen.getByRole("radiogroup", {
        name: "Filtrer les fichiers",
      })
    ).toBeInTheDocument()
  })

  it("sélectionne l'option correspondant à value", () => {
    render(
      <SegmentedControl
        options={options}
        value="active"
        onChange={vi.fn()}
        ariaLabel="Filtrer les fichiers"
      />
    )

    expect(screen.getByRole("radio", { name: "Actifs" })).toBeChecked()
    expect(screen.getByRole("radio", { name: "Tous" })).not.toBeChecked()
    expect(screen.getByRole("radio", { name: "Expirés" })).not.toBeChecked()
  })

  it("appelle onChange avec la valeur de l'option sélectionnée", () => {
    const handleChange = vi.fn()

    render(
      <SegmentedControl
        options={options}
        value="all"
        onChange={handleChange}
        ariaLabel="Filtrer les fichiers"
      />
    )

    fireEvent.click(screen.getByRole("radio", { name: "Actifs" }))

    expect(handleChange).toHaveBeenCalledWith("active")
    expect(handleChange).toHaveBeenCalledTimes(1)
  })

  it("permet de sélectionner une autre option", () => {
    const handleChange = vi.fn()

    render(
      <SegmentedControl
        options={options}
        value="all"
        onChange={handleChange}
        ariaLabel="Filtrer les fichiers"
      />
    )

    fireEvent.click(screen.getByRole("radio", { name: "Expirés" }))

    expect(handleChange).toHaveBeenCalledWith("expired")
  })

  it("ne change pas sa valeur interne sans mise à jour de la prop value", () => {
    render(
      <SegmentedControl
        options={options}
        value="all"
        onChange={vi.fn()}
        ariaLabel="Filtrer les fichiers"
      />
    )

    fireEvent.click(screen.getByRole("radio", { name: "Actifs" }))

    expect(screen.getByRole("radio", { name: "Tous" })).toBeChecked()
    expect(screen.getByRole("radio", { name: "Actifs" })).not.toBeChecked()
  })

  it("applique une classe CSS personnalisée", () => {
    const { container } = render(
      <SegmentedControl
        options={options}
        value="all"
        onChange={vi.fn()}
        ariaLabel="Filtrer les fichiers"
        className="custom-control"
      />
    )

    expect(container.firstChild).toHaveClass("custom-control")
  })

  it("utilise une classe vide par défaut", () => {
    const { container } = render(
      <SegmentedControl
        options={options}
        value="all"
        onChange={vi.fn()}
        ariaLabel="Filtrer les fichiers"
      />
    )

    expect(container.firstChild).not.toHaveClass("undefined")
  })

  it("fonctionne avec une seule option", () => {
    render(
      <SegmentedControl
        options={[{ label: "Tous", value: "all" }]}
        value="all"
        onChange={vi.fn()}
        ariaLabel="Filtrer les fichiers"
      />
    )

    expect(screen.getByRole("radio", { name: "Tous" })).toBeChecked()
  })

  it("fonctionne avec une liste d'options vide", () => {
    render(
      <SegmentedControl
        options={[]}
        value=""
        onChange={vi.fn()}
        ariaLabel="Filtrer les fichiers"
      />
    )

    expect(screen.getByRole("radiogroup")).toBeEmptyDOMElement()
  })
})