import Header from "@/components/Header/Header"
import Image from "next/image"
import "@/styles/feedbacks.css"

const categorias = [
  {
    titulo: "Serviço de Manutenção",
    texto:
      "Conte-nos e avalie algum serviço de manutenção feito no seu veículo. Essas informações enriquecerão nosso serviço de autodiagnóstico.",
    imagem: "bg-[url('/manutencao.png')]",
    cor: "text-blue-600 dark:text-blue-400",
  },
  {
    titulo: "Auto Diagnóstico",
    texto: "Conte-nos e avalie nosso serviço de autodiagnóstico.",
    imagem: "bg-[url('/auto-diagnostico.png')]",
    cor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    titulo: "Oficinas",
    texto:
      "Conte-nos sobre as oficinas que você já visitou e avalie sua experiência. Isso nos ajuda a recomendar as melhores opções para você.",
    imagem: "bg-[url('/oficina.png')]",
    cor: "text-orange-600 dark:text-orange-400",
  },
]

export default function Feedbacks() {
  return (
    <main className="min-h-screen bg-fundo text-texto">
      <div className="cd-root">
        <Header />

        {/* Hero banner */}
        <div className="hero-banner">
          <div className="hero-img opacity-20 bg-[url('/estrada.png')]" />
        </div>

        <div className="max-w-6xl mx-auto px-4 -mt-28 pb-16 relative z-10 space-y-4">
          <div className="card-glass glow rounded-2xl overflow-hidden fade-in">
            <div className="h-1 accent-line w-full" />

            <div className="p-6 sm:p-8">
              <p className="tag text-blue-600 dark:text-blue-400 flex items-center gap-2 mb-3">
                <span className="w-4 h-4 rounded bg-blue-600/30 flex items-center justify-center text-[9px]">▶</span>
                Pesquisa de satisfação
              </p>
              <h1 className="heading-font text-3xl sm:text-4xl font-bold tracking-wide leading-none">
                Feedbacks
              </h1>
              <p className="text-texto/35 text-sm mt-2">Escolha sobre o que você quer nos contar.</p>

              {/* Aviso */}
              <div className="aviso-box rounded-xl px-4 py-4 mt-6 flex flex-col sm:flex-row items-center gap-4">
                <Image src="/aviso.png" alt="Ícone de aviso" width={40} height={40} />
                <p className="text-texto/65 text-sm leading-relaxed text-center sm:text-left">
                  Os dados coletados a partir desta pesquisa de satisfação serão utilizados
                  exclusivamente para aprimorar os serviços oferecidos pela CarDoctor. Sua
                  opinião é essencial para nós!
                </p>
              </div>

              <div className="h-px bg-texto/5 my-6" />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {categorias.map((c) => (
                  <div key={c.titulo} className="feedback-card card-glass">
                    <div className={`feedback-img ${c.imagem}`} />
                    <div className="p-5 flex flex-col flex-1">
                      <h2 className={`heading-font text-2xl font-bold tracking-wide ${c.cor}`}>{c.titulo}</h2>
                      <p className="text-texto/50 text-sm mt-2 leading-relaxed flex-1">{c.texto}</p>
                      <span className="tag mt-4 self-start px-3 py-1 rounded-full bg-texto/5 text-texto/40 border border-texto/10">
                        Em breve
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
