import Header from "@/components/Header/Header"

const membros = [
  { nome: "Gustavo Souto", rm: "RM558595", foto: "shrek 3.png" },
  { nome: "Michele Souza", rm: "RM558596", foto: "shrek 2.png" },
  { nome: "Luiza Danielle", rm: "RM558597", foto: "shrek 4.png" },
]

export default function Sobre() {
  return (
    <main className="min-h-screen bg-fundo text-texto font-sans">

      <div className="cd-root">
        <Header />

        {/* Hero banner — mesmo padrão do perfil */}
        <div className="hero-banner">
        </div>

        <div className="max-w-4xl mx-auto px-4 -mt-28 pb-16 relative z-10 space-y-4 fade-in">

          {/* Card sobre o projeto */}
          <div className="card-glass glow rounded-2xl overflow-hidden">
            <div className="h-1 accent-line w-full" />
            <div className="p-6 sm:p-8">

              <p className="tag text-blue-600 dark:text-blue-400 flex items-center gap-2 mb-4">
                <span className="w-4 h-4 rounded bg-blue-600/30 flex items-center justify-center text-[9px]">▶</span>
                Sobre o projeto
              </p>

              <h1 className="heading-font text-4xl sm:text-5xl font-bold tracking-wide text-texto leading-none mb-4">
                CarDoctor
              </h1>

              <p className="text-texto/60 text-base leading-relaxed max-w-2xl">
                CarDoctor é uma plataforma digital que oferece a opção de realizar
                um autodiagnóstico do seu veículo sem a necessidade de ir até uma
                oficina mecânica, visando a praticidade e podendo ser acessado de
                qualquer lugar do Brasil.
              </p>


              <div className="mt-6 flex flex-wrap gap-3">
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
          </div>

          {/* Card da equipe */}
          <div className="card-glass rounded-2xl overflow-hidden">
            <div className="h-1 accent-line w-full" />
            <div className="p-6 sm:p-8">

              <p className="tag text-emerald-600 dark:text-emerald-400 flex items-center gap-2 mb-6">
                <span className="w-4 h-4 rounded bg-emerald-600/30 flex items-center justify-center text-[9px]">▶</span>
                Equipe
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {membros.map((m) => (
                  <div
                    key={m.rm}
                    className="flex flex-col items-center gap-3 rounded-xl border border-texto/8 bg-texto/[0.02] p-5"
                  >
                    <div className="member-ring p-[2px] rounded-full">
                      <div className="w-16 h-16 rounded-full overflow-hidden bg-superficie">
                        <img
                          src={m.foto}
                          alt={`Foto de ${m.nome}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="text-center">
                      <p className="text-texto font-semibold text-sm">{m.nome}</p>
                      <div className="flex items-center justify-center gap-1.5 mt-1">
                        <img src="git_icon.png" alt="GitHub" className="w-4 h-4 opacity-50" />
                        <span className="tag text-texto/35">{m.rm}</span>
                      </div>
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
