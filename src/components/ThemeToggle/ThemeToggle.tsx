"use client"
import { useEffect, useState } from "react"

type Tema = "dark" | "light"

const CHAVE_TEMA = "cd-tema"

/** Botão que alterna entre o tema escuro e o claro e salva a escolha no navegador */
export default function ThemeToggle() {
  const [tema, setTema] = useState<Tema>("dark")

  // O tema real já foi aplicado no <html> pelo script do layout; aqui só sincronizamos o estado
  useEffect(() => {
    const atual = document.documentElement.getAttribute("data-theme")
    setTema(atual === "light" ? "light" : "dark")
  }, [])

  const alternarTema = () => {
    const novo: Tema = tema === "dark" ? "light" : "dark"
    setTema(novo)
    document.documentElement.setAttribute("data-theme", novo)
    try {
      localStorage.setItem(CHAVE_TEMA, novo)
    } catch {
      // Sem acesso ao localStorage: o tema muda só nesta visita
    }
  }

  const proximo = tema === "dark" ? "claro" : "escuro"

  return (
    <button
      type="button"
      onClick={alternarTema}
      className="theme-toggle"
      aria-label={`Mudar para o tema ${proximo}`}
      title={`Mudar para o tema ${proximo}`}
    >
      {tema === "dark" ? (
        // Sol: clicar leva ao tema claro
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      ) : (
        // Lua: clicar leva ao tema escuro
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  )
}
