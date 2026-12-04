"use client"
import Header from "@/components/Header/Header"
import { AutomovelUsuario } from "@/types"
import Link from "next/link"
import { useEffect, useState } from "react"
import "@/styles/veiculos.css"

type ListaVeiculosProps = {
  /** Valor de TP_AUTOMOVEL usado no filtro (CARRO, MOTO ou CAMINHAO) */
  tipo: "CARRO" | "MOTO" | "CAMINHAO"
  titulo: string
  icone: string
  imagem: string
  mensagemVazia: string
}

export default function ListaVeiculos({ tipo, titulo, icone, imagem, mensagemVazia }: ListaVeiculosProps) {
  const [veiculos, setVeiculos] = useState<AutomovelUsuario[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    const buscarVeiculos = async () => {
      try {
        const res = await fetch("/api/automoveis")
        const data: AutomovelUsuario[] = await res.json()
        setVeiculos(data.filter((v) => v.TP_AUTOMOVEL === tipo))
      } catch (error) {
        console.error(`Erro ao buscar veículos (${tipo}):`, error)
        setErro("Não foi possível carregar os veículos.")
      } finally {
        setCarregando(false)
      }
    }
    buscarVeiculos()
  }, [tipo])

  const handleDelete = async (id: number) => {
    if (!confirm("Deseja realmente excluir este veículo?")) return
    try {
      const res = await fetch(`/api/automoveis/${id}`, { method: "DELETE" })
      if (res.ok) {
        setVeiculos((prev) => prev.filter((v) => v.ID_AUTOMOVEL !== id))
      }
    } catch (error) {
      console.error("Erro ao excluir:", error)
    }
  }

  return (
    <main className="min-h-screen bg-[#0a0d14] text-white">
      <div className="cd-root">
        <Header />

        {/* Hero banner */}
        <div className="hero-banner">
          <div className="hero-img opacity-25" style={{ backgroundImage: `url('${imagem}')` }} />
        </div>

        <div className="max-w-6xl mx-auto px-4 -mt-28 pb-16 relative z-10">
          <div className="card-glass glow rounded-2xl overflow-hidden fade-in">
            <div className="h-1 accent-line w-full" />

            <div className="p-6 sm:p-8">
              {/* Cabeçalho */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <Link href="/veiculos" className="tag text-white/40 hover:text-blue-400 transition-colors">
                    ← Voltar para veículos
                  </Link>
                  <h1 className="heading-font text-3xl sm:text-4xl font-bold tracking-wide leading-none mt-3 flex items-center gap-3">
                    <span>{icone}</span> {titulo}
                  </h1>
                  {!carregando && !erro && (
                    <p className="text-white/35 text-sm mt-2">
                      {veiculos.length} {veiculos.length === 1 ? "veículo encontrado" : "veículos encontrados"}
                    </p>
                  )}
                </div>
                <Link href="/veiculos/cadastroVeiculo" className="btn-primary self-start sm:self-auto">
                  + Novo veículo
                </Link>
              </div>

              <div className="h-px bg-white/5 my-6" />

              {erro && (
                <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-red-400 text-sm mb-4">
                  {erro}
                </div>
              )}

              {carregando ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="rounded-xl border border-white/8 p-5 space-y-3">
                      <div className="skeleton h-5 w-2/3 rounded" />
                      <div className="skeleton h-3 w-1/3 rounded" />
                      <div className="skeleton h-4 w-full rounded" />
                      <div className="skeleton h-4 w-3/4 rounded" />
                    </div>
                  ))}
                </div>
              ) : veiculos.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {veiculos.map((v) => (
                    <div
                      key={v.ID_AUTOMOVEL}
                      className="veiculo-card rounded-xl border border-white/8 bg-white/[0.02] p-5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="heading-font text-2xl font-bold tracking-wide leading-tight">
                            {v.DS_MARCA} {v.DS_MODELO}
                          </h3>
                          {v.DS_HISTORICO_AUTOMOVEL && (
                            <span
                              className={`tag px-2.5 py-1 rounded-full border flex-shrink-0 ${
                                v.DS_HISTORICO_AUTOMOVEL === "NOVO"
                                  ? "bg-emerald-600/15 text-emerald-400 border-emerald-500/30"
                                  : "bg-white/5 text-white/40 border-white/10"
                              }`}
                            >
                              {v.DS_HISTORICO_AUTOMOVEL}
                            </span>
                          )}
                        </div>

                        <span className="placa mt-3">{v.DS_PLACA}</span>

                        <div className="grid grid-cols-2 gap-3 mt-4">
                          <Campo label="Ano" valor={String(v.NR_ANO)} />
                          <Campo
                            label="Quilometragem"
                            valor={`${Number(v.NR_QUILOMETRAGEM || 0).toLocaleString("pt-BR")} km`}
                          />
                        </div>
                        {v.DS_AUTOMOVEL && (
                          <div className="mt-3">
                            <Campo label="Descrição" valor={v.DS_AUTOMOVEL} />
                          </div>
                        )}
                      </div>

                      <div className="mt-5 pt-4 border-t border-white/5 flex justify-end">
                        <button onClick={() => handleDelete(v.ID_AUTOMOVEL)} className="delete-btn">
                          Excluir
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                !erro && (
                  <div className="flex flex-col items-center justify-center py-14 text-center">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 text-3xl">
                      {icone}
                    </div>
                    <p className="text-white/50 font-medium">{mensagemVazia}</p>
                    <p className="text-white/25 text-sm mt-1 mb-6">Cadastre o seu primeiro para começar.</p>
                    <Link href="/veiculos/cadastroVeiculo" className="btn-primary">
                      Cadastrar veículo →
                    </Link>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function Campo({ label, valor }: { label: string; valor: string }) {
  return (
    <div>
      <span className="block text-[10px] font-semibold tracking-widest uppercase text-white/30 mb-0.5">{label}</span>
      <span className="text-sm text-white/80 font-medium">{valor || "—"}</span>
    </div>
  )
}
