"use client"
import { useEffect } from "react"
import Link from "next/link"

import Header from "@/components/Header/Header"
import "@/styles/home.css"

declare global {
  interface Window {
    watsonAssistantChatOptions: {
      integrationID: string
      region: string
      serviceInstanceID: string
      onLoad: (instance: WatsonAssistantInstance) => Promise<void>
      clientVersion?: string
    }
  }
}

interface WatsonAssistantInstance {
  render: () => Promise<void>
}

const recursos = [
  {
    icone: "🩺",
    cor: "bg-blue-600/20 text-blue-600 dark:text-blue-400",
    titulo: "Autodiagnóstico",
    texto: "Converse com o nosso assistente e descubra o que pode estar acontecendo com o seu veículo.",
  },
  {
    icone: "🚗",
    cor: "bg-emerald-600/20 text-emerald-600 dark:text-emerald-400",
    titulo: "Seus veículos",
    texto: "Cadastre carros, motos e caminhões e acompanhe tudo em um só lugar.",
  },
  {
    icone: "💬",
    cor: "bg-orange-600/20 text-orange-600 dark:text-orange-400",
    titulo: "Feedbacks",
    texto: "Avalie oficinas e serviços de manutenção para melhorar as recomendações.",
  },
]

export default function Home() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (window.watsonAssistantChatOptions) return

      window.watsonAssistantChatOptions = {
        integrationID: "d410df2d-ab85-40d5-98e5-2e4a60274a5d",
        region: "us-south",
        serviceInstanceID: "198a297c-9be0-4faa-a3c1-a4a3ccd3f138",
        onLoad: async (instance: WatsonAssistantInstance) => {
          await instance.render()
        },
      }

      const script = document.createElement("script")
      script.src =
        "https://web-chat.global.assistant.watson.appdomain.cloud/versions/" +
        (window.watsonAssistantChatOptions.clientVersion || "latest") +
        "/WatsonAssistantChatEntry.js"

      document.head.appendChild(script)

      return () => {
        document.head.removeChild(script)
      }
    }
  }, [])

  return (
    <main className="min-h-screen bg-fundo text-texto">
      <div className="cd-root">
        <Header />

        {/* Hero */}
        <section className="home-hero">
          <div className="max-w-6xl mx-auto px-4 py-14 md:py-20 flex flex-col-reverse md:flex-row items-center gap-10 relative z-10">
            <div className="flex-1 text-center md:text-left fade-in">
              <p className="tag text-blue-600 dark:text-blue-400 flex items-center justify-center md:justify-start gap-2 mb-4">
                <span className="w-4 h-4 rounded bg-blue-600/30 flex items-center justify-center text-[9px]">▶</span>
                Saúde do seu veículo
              </p>
              <h1 className="heading-font home-title-gradient text-5xl md:text-7xl font-bold tracking-wide leading-none">
                Car Doctor
              </h1>
              <p className="text-texto/60 text-lg mt-5 max-w-lg mx-auto md:mx-0 leading-relaxed">
                Saiba tudo sobre a saúde do seu carro com o CarDoctor. Faça um
                autodiagnóstico sem sair de casa, de qualquer lugar do Brasil.
              </p>

              <div className="mt-8 flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/veiculos" className="btn-primary">
                  Meus veículos →
                </Link>
                <Link href="/veiculos/cadastroVeiculo" className="btn-ghost">
                  + Cadastrar veículo
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 justify-center md:justify-start">
                <span className="tag px-3 py-1.5 rounded-full bg-blue-600/20 text-blue-600 dark:text-blue-400 border border-blue-500/30">
                  ✦ Autodiagnóstico
                </span>
                <span className="tag px-3 py-1.5 rounded-full bg-texto/5 text-texto/40 border border-texto/10">
                  100% Digital
                </span>
                <span className="tag px-3 py-1.5 rounded-full bg-texto/5 text-texto/40 border border-texto/10">
                  Todo o Brasil
                </span>
              </div>
            </div>

            <div className="flex-1 flex justify-center md:justify-end">
              <img
                className="home-car w-4/5 md:w-full max-w-xl"
                src="/carro_azul.png"
                alt="Carro azul"
              />
            </div>
          </div>
        </section>

        {/* Recursos */}
        <section className="max-w-6xl mx-auto px-4 pb-16">
          <div className="card-glass glow rounded-2xl overflow-hidden fade-in">
            <div className="h-1 accent-line w-full" />
            <div className="p-6 sm:p-8">
              <p className="tag text-emerald-600 dark:text-emerald-400 flex items-center gap-2 mb-6">
                <span className="w-4 h-4 rounded bg-emerald-600/30 flex items-center justify-center text-[9px]">▶</span>
                O que você encontra aqui
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {recursos.map((r) => (
                  <div
                    key={r.titulo}
                    className="feature-card rounded-xl border border-texto/8 bg-texto/[0.02] p-5"
                  >
                    <div className={`feature-icon ${r.cor} mb-4`}>{r.icone}</div>
                    <h2 className="heading-font text-xl font-bold tracking-wide">{r.titulo}</h2>
                    <p className="text-texto/50 text-sm mt-1 leading-relaxed">{r.texto}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
