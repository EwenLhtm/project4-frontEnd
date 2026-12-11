import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { NoticeMessage } from "./NoticeMessage"

describe("NoticeMessage", () => {
  it("ne rend rien lorsque notice vaut null", () => {
    const { container } = render(<NoticeMessage notice={null} />)

    expect(container.firstChild).toBeNull()
  })

  it("affiche le message de la notification", () => {
    render(
      <NoticeMessage
        notice={{
          message: "Connexion réussie",
          variant: "info",
        }}
      />
    )

    expect(screen.getByText("Connexion réussie")).toBeInTheDocument()
  })

  it("utilise la variante info pour une notification info", () => {
    render(
      <NoticeMessage
        notice={{
          message: "Information importante",
          variant: "info",
        }}
      />
    )

    expect(screen.getByRole("status")).toBeInTheDocument()
  })

  it("utilise la variante error pour une notification error", () => {
    render(
      <NoticeMessage
        notice={{
          message: "Une erreur est survenue",
          variant: "error",
        }}
      />
    )

    expect(screen.getByRole("alert")).toBeInTheDocument()
  })

  it("utilise la variante info pour toute variante différente de error", () => {
    render(
      <NoticeMessage
        notice={{
          message: "Attention",
          variant: "warning",
        }}
      />
    )

    expect(screen.getByRole("status")).toBeInTheDocument()
  })

  it("applique la classe w-full à Alert", () => {
    const { container } = render(
      <NoticeMessage
        notice={{
          message: "Test",
          variant: "info",
        }}
      />
    )

    expect(container.firstChild).toHaveClass("w-full")
  })
})
