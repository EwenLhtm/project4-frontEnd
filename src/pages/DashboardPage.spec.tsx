import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { DashboardPage } from "./DashboardPage"
import type { Fichier } from "../features/fichier/fichier.types"

const mocks = vi.hoisted(() => ({
  navigate: vi.fn(),
  dispatch: vi.fn(),
  remove: vi.fn(),
  fetchFichier: vi.fn(() => ({ type: "fichier/fetch" })),
  state: {
    fichiers: {
      fichiers: [] as any[],
    },
  },
}))

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>(
    "react-router-dom"
  )

  return {
    ...actual,
    useNavigate: () => mocks.navigate,
  }
})

vi.mock("../hooks/redux", () => ({
  useAppDispatch: () => mocks.dispatch,
  useAppSelector: (selector: (state: typeof mocks.state) => unknown) =>
    selector(mocks.state),
}))

vi.mock("../features/fichier/fichierSlice", () => ({
  fetchFichier: mocks.fetchFichier,
}))

vi.mock("../features/fichier/fichierService", () => ({
  remove: mocks.remove,
}))

vi.mock("../utils/fileUtils", () => ({
  getExpiryLabel: () => "Expire dans 5 jours",
}))

const createFile = (overrides = {}) =>
  ({
    id: 1,
    name: "document.pdf",
    isExpired: false,
    password: null,
    tags: [],
    ...overrides,
  }) as unknown as Fichier

describe("DashboardPage", () => {
  beforeEach(() => {
    vi.clearAllMocks()

    mocks.state.fichiers.fichiers = []

    mocks.remove.mockResolvedValue(undefined)
  })

  afterEach(() => {
    localStorage.clear()
  })

  it("affiche le titre de la page", () => {
    render(<DashboardPage />)

    expect(
      screen.getByRole("heading", { name: "Mes fichiers" })
    ).toBeInTheDocument()
  })

  it("affiche le nom DataShare", () => {
    render(<DashboardPage />)

    expect(screen.getAllByText("DataShare").length).toBeGreaterThan(0)
  })

  it("charge les fichiers au montage", () => {
    render(<DashboardPage />)

    expect(mocks.fetchFichier).toHaveBeenCalledTimes(1)
    expect(mocks.dispatch).toHaveBeenCalledWith({
      type: "fichier/fetch",
    })
  })

  it("affiche un message lorsque la liste est vide", () => {
    render(<DashboardPage />)

    expect(
      screen.getByText("Aucun fichier dans cette catégorie.")
    ).toBeInTheDocument()
  })

  it("affiche les fichiers disponibles", () => {
    mocks.state.fichiers.fichiers = [
      createFile({ id: 1, name: "rapport.pdf" }),
      createFile({ id: 2, name: "image.png" }),
    ]

    render(<DashboardPage />)

    expect(screen.getByText("rapport.pdf")).toBeInTheDocument()
    expect(screen.getByText("image.png")).toBeInTheDocument()
  })

  it("affiche le label d'expiration des fichiers", () => {
    mocks.state.fichiers.fichiers = [
      createFile({ name: "rapport.pdf" }),
    ]

    render(<DashboardPage />)

    expect(screen.getByText("Expire dans 5 jours")).toBeInTheDocument()
  })

  it("affiche le bouton Accéder pour un fichier actif", () => {
    mocks.state.fichiers.fichiers = [
      createFile({ name: "rapport.pdf", isExpired: false }),
    ]

    render(<DashboardPage />)

    expect(screen.getByRole("button", { name: /Accéder/ }))
      .toBeInTheDocument()
  })

  it("n'affiche pas le bouton Accéder pour un fichier expiré", () => {
    mocks.state.fichiers.fichiers = [
      createFile({ name: "ancien.pdf", isExpired: true }),
    ]

    render(<DashboardPage />)

    expect(screen.queryByRole("button", { name: /Accéder/ }))
      .not.toBeInTheDocument()
  })

  it("affiche l'icône de protection pour un fichier avec mot de passe", () => {
    mocks.state.fichiers.fichiers = [
      createFile({ password: "secret123" }),
    ]

    render(<DashboardPage />)

    expect(
      screen.getByLabelText("Protégé par mot de passe")
    ).toBeInTheDocument()
  })

  it("n'affiche pas l'icône de protection sans mot de passe", () => {
    mocks.state.fichiers.fichiers = [
      createFile({ password: null }),
    ]

    render(<DashboardPage />)

    expect(
      screen.queryByLabelText("Protégé par mot de passe")
    ).not.toBeInTheDocument()
  })

  it("navigue vers upload au clic sur Ajouter des fichiers", () => {
    render(<DashboardPage />)

    fireEvent.click(
      screen.getByRole("button", { name: /Ajouter des fichiers/ })
    )

    expect(mocks.navigate).toHaveBeenCalledWith("/upload")
  })

  it("vide le localStorage et navigue vers l'accueil à la déconnexion", () => {
    const clearSpy = vi.spyOn(Storage.prototype, "clear")

    render(<DashboardPage />)

    fireEvent.click(
      screen.getByRole("button", { name: /Déconnexion/ })
    )

    expect(clearSpy).toHaveBeenCalledTimes(1)
    expect(mocks.navigate).toHaveBeenCalledWith("/")
  })

  it("navigue vers la page link avec le fichier sélectionné", () => {
    const fichier = createFile({
      id: 12,
      name: "rapport.pdf",
    })

    mocks.state.fichiers.fichiers = [fichier]

    render(<DashboardPage />)

    fireEvent.click(screen.getByRole("button", { name: /Accéder/ }))

    expect(mocks.navigate).toHaveBeenCalledWith("/link", {
      state: {
        fichier,
      },
    })
  })

  it("supprime un fichier et recharge la liste", async () => {
    mocks.state.fichiers.fichiers = [
      createFile({ id: 12, name: "rapport.pdf" }),
    ]

    render(<DashboardPage />)

    fireEvent.click(
      screen.getByRole("button", { name: "Supprimer rapport.pdf" })
    )

    await waitFor(() => {
      expect(mocks.remove).toHaveBeenCalledWith(12)
    })

    await waitFor(() => {
      expect(mocks.fetchFichier).toHaveBeenCalledTimes(2)
      expect(mocks.dispatch).toHaveBeenCalledTimes(2)
    })
  })

  it("affiche une notification en cas d'erreur lors de la suppression", async () => {
    mocks.state.fichiers.fichiers = [
      createFile({ id: 12, name: "rapport.pdf" }),
    ]

    mocks.remove.mockRejectedValue(
      new Error("Impossible de supprimer le fichier")
    )

    render(<DashboardPage />)

    fireEvent.click(
      screen.getByRole("button", { name: "Supprimer rapport.pdf" })
    )

    expect(
      await screen.findByText("Impossible de supprimer le fichier")
    ).toBeInTheDocument()

    expect(screen.getByRole("alert")).toBeInTheDocument()
  })

  it("filtre les fichiers actifs", () => {
    mocks.state.fichiers.fichiers = [
      createFile({ id: 1, name: "actif.pdf", isExpired: false }),
      createFile({ id: 2, name: "expire.pdf", isExpired: true }),
    ]

    render(<DashboardPage />)

    fireEvent.click(screen.getByRole("radio", { name: "Actifs" }))

    expect(screen.getByText("actif.pdf")).toBeInTheDocument()
    expect(screen.queryByText("expire.pdf")).not.toBeInTheDocument()
  })

  it("filtre les fichiers expirés", () => {
    mocks.state.fichiers.fichiers = [
      createFile({ id: 1, name: "actif.pdf", isExpired: false }),
      createFile({ id: 2, name: "expire.pdf", isExpired: true }),
    ]

    render(<DashboardPage />)

    fireEvent.click(screen.getByRole("radio", { name: "Expiré" }))

    expect(screen.getByText("expire.pdf")).toBeInTheDocument()
    expect(screen.queryByText("actif.pdf")).not.toBeInTheDocument()
  })

  it("affiche tous les fichiers avec le filtre Tous", () => {
    mocks.state.fichiers.fichiers = [
      createFile({ id: 1, name: "actif.pdf", isExpired: false }),
      createFile({ id: 2, name: "expire.pdf", isExpired: true }),
    ]

    render(<DashboardPage />)

    fireEvent.click(screen.getByRole("radio", { name: "Expiré" }))
    fireEvent.click(screen.getByRole("radio", { name: "Tous" }))

    expect(screen.getByText("actif.pdf")).toBeInTheDocument()
    expect(screen.getByText("expire.pdf")).toBeInTheDocument()
  })

  it("ajoute les tags comme options de filtre", () => {
    mocks.state.fichiers.fichiers = [
      createFile({
        tags: [
          { name: "Travail" },
          { name: "Personnel" },
        ],
      }),
    ]

    render(<DashboardPage />)

    expect(screen.getByRole("radio", { name: "Travail" }))
      .toBeInTheDocument()
    expect(screen.getByRole("radio", { name: "Personnel" }))
      .toBeInTheDocument()
  })

  it("supprime les doublons dans les options de tags", () => {
    mocks.state.fichiers.fichiers = [
      createFile({
        id: 1,
        tags: [{ name: "Travail" }],
      }),
      createFile({
        id: 2,
        tags: [{ name: "Travail" }],
      }),
    ]

    render(<DashboardPage />)

    expect(screen.getAllByRole("radio", { name: "Travail" }))
      .toHaveLength(1)
  })

  it("filtre les fichiers par tag", () => {
    mocks.state.fichiers.fichiers = [
      createFile({
        id: 1,
        name: "rapport.pdf",
        tags: [{ name: "Travail" }],
      }),
      createFile({
        id: 2,
        name: "photo.png",
        tags: [{ name: "Personnel" }],
      }),
    ]

    render(<DashboardPage />)

    fireEvent.click(screen.getByRole("radio", { name: "Travail" }))

    expect(screen.getByText("rapport.pdf")).toBeInTheDocument()
    expect(screen.queryByText("photo.png")).not.toBeInTheDocument()
  })
})