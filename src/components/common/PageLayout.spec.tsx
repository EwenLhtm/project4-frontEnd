import { render, screen } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { PageLayout } from "./PageLayout"

describe("PageLayout", () => {
  it("affiche les enfants dans la page", () => {
    render(
      <PageLayout>
        <h1>Contenu de la page</h1>
      </PageLayout>
    )

    expect(
      screen.getByRole("heading", { name: "Contenu de la page" })
    ).toBeInTheDocument()
  })

  it("affiche le Header", () => {
    render(<PageLayout>Contenu</PageLayout>)

    expect(screen.getByText("DataShare")).toBeInTheDocument()
  })

  it("affiche le bouton d'action lorsque actionLabel est fourni", () => {
    render(
      <PageLayout actionLabel="Se connecter">
        Contenu
      </PageLayout>
    )

    expect(
      screen.getByRole("button", { name: "Se connecter" })
    ).toBeInTheDocument()
  })

  it("n'affiche pas de bouton d'action si actionLabel est absent", () => {
    render(<PageLayout>Contenu</PageLayout>)

    expect(screen.queryByRole("button")).not.toBeInTheDocument()
  })

  it("transmet le callback onAction au Header", () => {
    const handleAction = vi.fn()

    render(
      <PageLayout
        actionLabel="Se connecter"
        onAction={handleAction}
      >
        Contenu
      </PageLayout>
    )

    screen.getByRole("button", { name: "Se connecter" }).click()

    expect(handleAction).toHaveBeenCalledTimes(1)
  })

  it("affiche le copyright dans le footer", () => {
    render(<PageLayout>Contenu</PageLayout>)

    expect(
      screen.getByText("Copyright DataShare® 2025")
    ).toBeInTheDocument()
  })

  it("contient un élément main pour le contenu principal", () => {
    render(<PageLayout>Contenu</PageLayout>)

    expect(screen.getByRole("main")).toBeInTheDocument()
  })

  it("contient un élément footer", () => {
    render(<PageLayout>Contenu</PageLayout>)

    expect(screen.getByText("Copyright DataShare® 2025").closest("footer"))
      .toBeInTheDocument()
  })
})