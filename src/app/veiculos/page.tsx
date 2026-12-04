"use client"
import Header from "@/components/Header/Header"
import { AutomovelUsuario } from "@/types"
import Link from "next/link"
import { useEffect, useState } from "react"
import "@/styles/veiculos.css"

const tipos = [
  {
    tipo: "MOTO",
    titulo: "Motos",
    descricao: "Veja as suas motos cadastradas!",
    href: "/veiculos/motos",
    icone: "🏍️",
    imagem: "bg-[url('/moto.png')] bg-[80%_20%]",
  },
  {
    tipo: "CARRO",
    titulo: "Carros",
    descricao: "Veja os seus carros cadastrados!",
    href: "/veiculos/carros",
    icone: "🚗",
    imagem: "bg-[url('/carro.png')] bg-[center_bottom]",
  },
  {
    tipo: "CAMINHAO",
    titulo: "Caminhões",
    descricao: "Veja os seus caminhões cadastrados!",
    href: "/veiculos/caminhoes",
    icone: "🚛",
    imagem: "bg-[url('/caminhao.png')] bg-[70%_30%]",
  },
]

export default function Veiculos() {
  const [contagem, setContagem] = useState<Record<string, number> | null>(null)

  useEffect(() => {
    const buscarContagem = async () => {
      try {
        const res = await fetch("/api/automoveis")
        const data: AutomovelUsuario[] = await res.json()
        const total: Record<string, number> = {}
        data.forEach((v) => {
          total[v.TP_AUTOMOVEL] = (total[v.TP_AUTOMOVEL] || 0) + 1
        })
        setContagem(total)
      } catch (error) {
        console.error("Erro ao buscar veículos:", error)
      }
    }
    buscarContagem()
  }, [])

  return (
    <main className="min-h-screen bg-fundo text-texto">
      <div className="cd-root">
        <Header />

        {/* Hero banner */}
        <div className="hero-banner">
          <div className="hero-img opacity-20 bg-[url('/wallpaper_carro_paisagem.jpg')]" />
        </div>

        <div className="max-w-6xl mx-auto px-4 -mt-28 pb-16 relative z-10">
          <div className="card-glass glow rounded-2xl overflow-hidden fade-in">
            <div className="h-1 accent-line w-full" />

            <div className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="tag text-blue-600 dark:text-blue-400 flex items-center gap-2 mb-3">
                    <span className="w-4 h-4 rounded bg-blue-600/30 flex items-center justify-center text-[9px]">▶</span>
                    Minha garagem
                  </p>
                  <h1 className="heading-font text-3xl sm:text-4xl font-bold tracking-wide leading-none">
                    Veículos
                  </h1>
                  <p className="text-texto/35 text-sm mt-2">Escolha uma categoria para ver os veículos cadastrados.</p>
                </div>
                <Link href="/veiculos/cadastroVeiculo" className="btn-primary self-start sm:self-auto">
                  + Cadastrar veículo
                </Link>
              </div>

              <div className="h-px bg-texto/5 my-6" />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {tipos.map((t) => (
                  <Link key={t.tipo} href={t.href} className="tipo-card group">
                    <div className={`tipo-card-img ${t.imagem}`} />
                    <div className="tipo-card-overlay" />
                    <div className="tipo-card-body">
                      <span className="tag px-2.5 py-1 rounded-full bg-blue-600/20 text-blue-600 dark:text-blue-400 border border-blue-500/30">
                        {contagem === null
                          ? "..."
                          : `${contagem[t.tipo] || 0} cadastrado${(contagem[t.tipo] || 0) === 1 ? "" : "s"}`}
                      </span>
                      <h2 className="heading-font text-3xl font-bold tracking-wide mt-3 flex items-center gap-2">
                        <span>{t.icone}</span> {t.titulo}
                      </h2>
                      <p className="text-texto/55 text-sm mt-1">{t.descricao}</p>
                      <p className="tipo-card-cta tag text-blue-600 dark:text-blue-400 mt-3">Ver {t.titulo.toLowerCase()} →</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
