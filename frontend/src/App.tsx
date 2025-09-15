import { useEffect, useState } from "react"
import { fetchHealth } from "./api/client"

type MenuItem = { key: string; label: string }

const menuItems: MenuItem[] = [
  { key: "noticias", label: "Notícias" },
  { key: "campeonatos", label: "Campeonatos" },
  { key: "vencedores", label: "Vencedores" },
  { key: "como-comecar", label: "Como começar no Kart" },
  { key: "seja-socio", label: "Seja sócio" },
]

export default function App() {
  const [health, setHealth] = useState<string>("verificando...")
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchHealth()
      .then((h) => setHealth(h.status))
      .catch((e) => setError(e.message))
  }, [])

  return (
    <div style={{ fontFamily: "system-ui, Arial, sans-serif", padding: 24 }}>
      <header style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0 }}>Sistema ASK</h1>
        <small>Backend: {error ? `erro (${error})` : health}</small>
      </header>

      <nav>
        <ul style={{ listStyle: "none", padding: 0, display: "flex", gap: 16, flexWrap: "wrap" }}>
          {menuItems.map((item) => (
            <li key={item.key} style={{ border: "1px solid #ddd", borderRadius: 8, padding: "8px 12px" }}>
              <a href="#" style={{ textDecoration: "none", color: "#0a58ca" }}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
