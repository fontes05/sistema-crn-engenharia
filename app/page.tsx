import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      {/* HEADER */}
      <header className="border-b border-black/10 bg-[#d6490b]">
  <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-2">
    <Link href="/" className="group">
      <img
        src="https://i.ibb.co/WNPWKXxy/logo-crn.png"
        alt="CRN Engenharia"
        className="h-10 w-auto"
      />
    </Link>

    <div className="text-sm text-white">
      Diagnóstico de Eficiência
    </div>
  </div>
</header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* Brilho laranja ao fundo */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(214,73,11,0.10),transparent_35%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-28">

          {/* TEXTO */}
          <div>
            <div className="mb-6 inline-flex rounded-full border border-[#d6490b]/25 bg-[#d6490b]/10 px-4 py-2 text-sm font-medium text-[#d6490b]">
              Diagnóstico de Eficiência Operacional
            </div>

            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Descubra o potencial de{" "}
              <span className="text-[#d6490b]">
                economia da sua operação
              </span>
              .
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-black/65">
              Faça uma análise inicial dos seus custos, ativos e processos
              operacionais e descubra oportunidades de redução de custos e
              aumento da eficiência.
            </p>

            <p className="mt-4 text-sm text-black/45">
              Desenvolvido para empresas dos setores de Óleo, Gás e Energia.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/diagnostico"
                className="inline-flex items-center justify-center rounded-xl bg-[#d6490b] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#b83e09]"
              >
                Iniciar diagnóstico
                <span className="ml-2 text-lg">→</span>
              </Link>

              <a
                href="#como-funciona"
                className="inline-flex items-center justify-center rounded-xl border border-black/15 px-7 py-4 text-sm font-medium text-black transition hover:border-[#d6490b]/40 hover:bg-[#d6490b]/5"
              >
                Como funciona
              </a>
            </div>

            {/* BENEFÍCIOS */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                "Análise rápida",
                "Resultado imediato",
                "Sem compromisso",
                "100% online",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs text-black/50"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#d6490b]/10 text-[#d6490b]">
                    ✓
                  </span>

                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* CARD VISUAL */}
          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-[#d6490b]/10 blur-3xl" />

            <div className="relative rounded-3xl border border-black/10 bg-black/[0.02] p-5 shadow-2xl">
              <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-black/40">
                      Diagnóstico
                    </p>

                    <p className="mt-1 text-lg font-semibold">
                      Eficiência Operacional
                    </p>
                  </div>

                  <div className="rounded-lg bg-[#d6490b]/10 px-3 py-2 text-xs font-medium text-[#d6490b]">
                    Análise
                  </div>
                </div>

                <div className="mt-8">
                  <p className="text-sm text-black/50">
                    Economia potencial estimada
                  </p>

                  <p className="mt-2 text-4xl font-bold tracking-tight">
                    R$ 1.280.000
                  </p>

                  <p className="mt-1 text-sm text-black/40">
                    por ano
                  </p>
                </div>

                {/* BARRAS */}
                <div className="mt-8 space-y-5">

                  {/* MANUTENÇÃO */}
                  <div>
                    <div className="mb-2 flex justify-between text-xs">
                      <span className="text-black/50">
                        Manutenção
                      </span>

                      <span className="text-black">
                        42%
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-black/10">
                      <div className="h-full w-[42%] rounded-full bg-[#d6490b]" />
                    </div>
                  </div>

                  {/* ATIVOS OCIOSOS */}
                  <div>
                    <div className="mb-2 flex justify-between text-xs">
                      <span className="text-black/50">
                        Ativos ociosos
                      </span>

                      <span className="text-black">
                        27%
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-black/10">
                      <div className="h-full w-[27%] rounded-full bg-[#d6490b]/80" />
                    </div>
                  </div>

                  {/* OPERAÇÃO */}
                  <div>
                    <div className="mb-2 flex justify-between text-xs">
                      <span className="text-black/50">
                        Operação
                      </span>

                      <span className="text-black">
                        19%
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-black/10">
                      <div className="h-full w-[19%] rounded-full bg-[#d6490b]/60" />
                    </div>
                  </div>

                  {/* OUTROS */}
                  <div>
                    <div className="mb-2 flex justify-between text-xs">
                      <span className="text-black/50">
                        Outros
                      </span>

                      <span className="text-black">
                        12%
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-black/10">
                      <div className="h-full w-[12%] rounded-full bg-black/30" />
                    </div>
                  </div>
                </div>

                {/* INDICADORES */}
                <div className="mt-8 grid grid-cols-2 gap-3">

                  <div className="rounded-xl border border-black/10 bg-black/[0.02] p-4">
                    <p className="text-xs text-black/40">
                      Eficiência atual
                    </p>

                    <p className="mt-1 text-xl font-semibold">
                      78%
                    </p>
                  </div>

                  <div className="rounded-xl border border-black/10 bg-[#d6490b]/5 p-4">
                    <p className="text-xs text-black/40">
                      Potencial
                    </p>

                    <p className="mt-1 text-xl font-semibold text-[#d6490b]">
                      +18%
                    </p>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section
        id="como-funciona"
        className="border-t border-black/10 bg-black/[0.02]"
      >
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#d6490b]">
              Como funciona
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Uma análise simples para identificar oportunidades.
            </h2>

            <p className="mt-4 leading-7 text-black/55">
              Em poucos passos, a ferramenta analisa informações básicas da
              operação e apresenta uma estimativa do potencial de economia.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">

            {[
              {
                number: "01",
                title: "Informe os dados",
                text: "Responda algumas perguntas sobre sua operação, ativos, manutenção e custos.",
              },
              {
                number: "02",
                title: "Analisamos",
                text: "Os dados são processados para identificar possíveis fontes de desperdício e oportunidades.",
              },
              {
                number: "03",
                title: "Veja o resultado",
                text: "Receba uma estimativa visual do potencial de economia da sua operação.",
              },
            ].map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-black/10 bg-white p-7 shadow-sm transition hover:border-[#d6490b]/30 hover:shadow-md"
              >
                <span className="text-sm font-semibold text-[#d6490b]">
                  {item.number}
                </span>

                <h3 className="mt-5 text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-black/50">
                  {item.text}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-black/10">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center lg:py-24">

          <p className="text-sm font-semibold uppercase tracking-wider text-[#d6490b]">
            Comece agora
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Quanto sua operação pode economizar?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-black/50">
            Faça uma simulação inicial e descubra onde podem existir
            oportunidades de melhoria.
          </p>

          <Link
            href="/diagnostico"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-[#d6490b] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#b83e09]"
          >
            Iniciar diagnóstico
            <span className="ml-2 text-lg">→</span>
          </Link>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-black/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-black/40 sm:flex-row sm:items-center sm:justify-between lg:px-8">

          <p>
            CRN Engenharia
          </p>

          <p>
            Diagnóstico de Eficiência Operacional
          </p>

        </div>
      </footer>
    </main>
  );
}