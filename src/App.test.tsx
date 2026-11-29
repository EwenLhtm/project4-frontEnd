import { fireEvent, render, screen } from "@testing-library/react"
import { App } from "./App"

test("shows the DataShare home screen and opens sign in", () => {
  render(<App />)

  expect(screen.getByText("Tu veux partager un fichier ?")).toBeInTheDocument()
  fireEvent.click(screen.getByRole("button", { name: "Se connecter" }))

  expect(screen.getByRole("heading", { name: "Connexion" })).toBeInTheDocument()
})

test("shows the upload flow after selecting a file", () => {
  render(<App />)

  const fileInput = screen.getByLabelText("Sélectionner un fichier")
  const file = new File(["contenu de test"], "document.txt", {
    type: "text/plain",
  })

  fireEvent.change(fileInput, { target: { files: [file] } })

  expect(
    screen.getByRole("heading", { name: "Ajouter un fichier" }),
  ).toBeInTheDocument()
  expect(screen.getByText("document.txt")).toBeInTheDocument()
})

test("completes the local upload preview", () => {
  render(<App />)

  const fileInput = screen.getByLabelText("Sélectionner un fichier")
  const file = new File(["contenu de test"], "document.txt", {
    type: "text/plain",
  })

  fireEvent.change(fileInput, { target: { files: [file] } })
  fireEvent.click(screen.getByRole("button", { name: /Téléverser/ }))

  expect(screen.getByText(/Félicitations/)).toBeInTheDocument()
  expect(
    screen.getByText(/aucun fichier n'a été envoyé à un serveur/),
  ).toBeInTheDocument()
})

test("opens the demo file dashboard after local sign in", () => {
  render(<App />)

  fireEvent.click(screen.getByRole("button", { name: "Se connecter" }))
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: "demo@example.com" },
  })
  fireEvent.change(screen.getByLabelText("Mot de passe"), {
    target: { value: "password123" },
  })
  fireEvent.click(screen.getByRole("button", { name: "Connexion" }))

  expect(
    screen.getByRole("heading", { name: "Mes fichiers" }),
  ).toBeInTheDocument()
  expect(screen.getByText("vacances_ardeche.mp4")).toBeInTheDocument()
})

test("filters the dashboard to expired files", () => {
  render(<App />)

  fireEvent.click(screen.getByRole("button", { name: "Se connecter" }))
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: "demo@example.com" },
  })
  fireEvent.change(screen.getByLabelText("Mot de passe"), {
    target: { value: "password123" },
  })
  fireEvent.click(screen.getByRole("button", { name: "Connexion" }))
  fireEvent.click(screen.getByRole("radio", { name: "Expiré" }))

  expect(screen.getByText("vacances_ardeche.mp4")).toBeInTheDocument()
  expect(screen.queryByText("compo2.mp3")).not.toBeInTheDocument()
})
