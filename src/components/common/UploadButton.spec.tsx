import { render, screen, fireEvent } from "@testing-library/react"
import { describe, it, expect, vi } from "vitest"
import { UploadButton } from "./UploadButton"

describe("UploadButton", () => {
  it("affiche le label par défaut", () => {
    render(<UploadButton />)

    expect(
      screen.getByRole("button", { name: "Téléverser" })
    ).toBeInTheDocument()
  })

  it("affiche un label personnalisé", () => {
    render(<UploadButton label="Choisir un fichier" />)

    expect(
      screen.getByRole("button", { name: "Choisir un fichier" })
    ).toBeInTheDocument()
  })

  it("utilise la variante soft par défaut", () => {
    render(<UploadButton />)

    expect(screen.getByRole("button")).toHaveClass("bg-[#FCEBDD]")
    expect(screen.getByRole("button")).toHaveClass("text-[#D96717]")
  })

  it.each([
    ["soft", "bg-[#FCEBDD]"],
    ["outline", "bg-transparent"],
    ["ghost", "border-transparent"],
    ["dark", "bg-[#292929]"],
  ] as const)("applique les styles de la variante %s", (variant, expectedClass) => {
    render(<UploadButton variant={variant} />)

    expect(screen.getByRole("button")).toHaveClass(expectedClass)
  })

  it("contient un input de type file", () => {
    const { container } = render(<UploadButton />)

    expect(container.querySelector('input[type="file"]'))
      .toBeInTheDocument()
  })

  it("applique la propriété accept à l'input", () => {
    const { container } = render(
      <UploadButton accept=".pdf,.png" />
    )

    const input = container.querySelector('input[type="file"]')

    expect(input).toHaveAttribute("accept", ".pdf,.png")
  })

  it("n'autorise qu'un seul fichier par défaut", () => {
    const { container } = render(<UploadButton />)

    const input = container.querySelector('input[type="file"]')

    expect(input).not.toHaveAttribute("multiple")
  })

  it("autorise la sélection de plusieurs fichiers", () => {
    const { container } = render(<UploadButton multiple />)

    const input = container.querySelector('input[type="file"]')

    expect(input).toHaveAttribute("multiple")
  })

  it("ouvre le sélecteur de fichiers au clic", () => {
    const { container } = render(<UploadButton />)

    const input = container.querySelector('input[type="file"]') as HTMLInputElement
    const clickSpy = vi.spyOn(input, "click")

    fireEvent.click(screen.getByRole("button"))

    expect(clickSpy).toHaveBeenCalledTimes(1)
  })

  it("transmet les fichiers sélectionnés à onFilesSelected", () => {
    const handleFilesSelected = vi.fn()
    const { container } = render(
      <UploadButton onFilesSelected={handleFilesSelected} />
    )

    const input = container.querySelector('input[type="file"]') as HTMLInputElement

    const file = new File(["contenu"], "document.pdf", {
      type: "application/pdf",
    })

    fireEvent.change(input, {
      target: {
        files: [file],
      },
    })

    expect(handleFilesSelected).toHaveBeenCalledWith([file])
    expect(handleFilesSelected).toHaveBeenCalledTimes(1)
  })

  it("transmet plusieurs fichiers lorsque multiple est activé", () => {
    const handleFilesSelected = vi.fn()
    const { container } = render(
      <UploadButton
        multiple
        onFilesSelected={handleFilesSelected}
      />
    )

    const input = container.querySelector('input[type="file"]') as HTMLInputElement

    const file1 = new File(["contenu 1"], "document1.pdf", {
      type: "application/pdf",
    })

    const file2 = new File(["contenu 2"], "document2.pdf", {
      type: "application/pdf",
    })

    fireEvent.change(input, {
      target: {
        files: [file1, file2],
      },
    })

    expect(handleFilesSelected).toHaveBeenCalledWith([file1, file2])
  })

  it("n'appelle pas onFilesSelected si aucun fichier n'est sélectionné", () => {
    const handleFilesSelected = vi.fn()
    const { container } = render(
      <UploadButton onFilesSelected={handleFilesSelected} />
    )

    const input = container.querySelector('input[type="file"]') as HTMLInputElement

    fireEvent.change(input, {
      target: {
        files: [],
      },
    })

    expect(handleFilesSelected).not.toHaveBeenCalled()
  })

  it("réinitialise la valeur de l'input après la sélection", () => {
    const { container } = render(
      <UploadButton onFilesSelected={vi.fn()} />
    )

    const input = container.querySelector('input[type="file"]') as HTMLInputElement

    const file = new File(["contenu"], "document.pdf", {
      type: "application/pdf",
    })

    fireEvent.change(input, {
      target: {
        files: [file],
      },
    })

    expect(input.value).toBe("")
  })

  it("n'appelle pas onFilesSelected si aucun callback n'est fourni", () => {
    const { container } = render(<UploadButton />)

    const input = container.querySelector('input[type="file"]') as HTMLInputElement

    const file = new File(["contenu"], "document.pdf", {
      type: "application/pdf",
    })

    expect(() => {
      fireEvent.change(input, {
        target: {
          files: [file],
        },
      })
    }).not.toThrow()
  })

  it("désactive le bouton et l'input lorsque disabled vaut true", () => {
    const { container } = render(<UploadButton disabled />)

    expect(screen.getByRole("button")).toBeDisabled()

    const input = container.querySelector('input[type="file"]')

    expect(input).toBeDisabled()
  })

  it("n'ouvre pas le sélecteur lorsque le bouton est désactivé", () => {
    const { container } = render(<UploadButton disabled />)

    const input = container.querySelector('input[type="file"]') as HTMLInputElement
    const clickSpy = vi.spyOn(input, "click")

    fireEvent.click(screen.getByRole("button"))

    expect(clickSpy).not.toHaveBeenCalled()
  })

  it("applique les styles disabled de la variante soft", () => {
    render(<UploadButton disabled variant="soft" />)

    expect(screen.getByRole("button")).toHaveClass("bg-[#EBE7E4]")
    expect(screen.getByRole("button")).toHaveClass("text-[#B5AAA2]")
  })

  it("applique une classe CSS personnalisée", () => {
    render(<UploadButton className="custom-upload" />)

    expect(screen.getByRole("button")).toHaveClass("custom-upload")
  })
})