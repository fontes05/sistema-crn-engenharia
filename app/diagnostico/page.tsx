"use client";

import { useState } from "react";
import Link from "next/link";

type EfficiencyLevel = "Baixa" | "Média" | "Alta" | "";

export default function DiagnosticoPage() {
  const totalSteps = 4;

  const [step, setStep] = useState(1);
  const [showResult, setShowResult] = useState(false);

  // ETAPA 1
  const [sector, setSector] = useState("");
  const [revenue, setRevenue] = useState("");
  const [employees, setEmployees] = useState("");

  // ETAPA 2
  const [operationalCost, setOperationalCost] = useState("");
  const [maintenanceCost, setMaintenanceCost] = useState("");
  const [logisticsCost, setLogisticsCost] = useState("");

  // ETAPA 3
  const [maintenanceEfficiency, setMaintenanceEfficiency] =
    useState<EfficiencyLevel>("");

  const [idleAssets, setIdleAssets] = useState("");

  const [processEfficiency, setProcessEfficiency] =
    useState<EfficiencyLevel>("");

  // ETAPA 4
  const [companyName, setCompanyName] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const progress = (step / totalSteps) * 100;

  /*
   * Converte valores como:
   *
   * 25.000.000
   * R$ 25.000.000
   *
   * para número.
   */
  function parseMoney(value: string) {
    const normalized = value
      .replace(/\s/g, "")
      .replace("R$", "")
      .replace(/\./g, "")
      .replace(",", ".");

    const number = Number(normalized);

    return Number.isFinite(number) ? number : 0;
  }

  /*
   * Cálculo inicial.
   *
   * Essa fórmula é propositalmente simples neste primeiro momento.
   * Depois podemos substituir por uma metodologia mais sofisticada.
   */
  function calculateResult() {
    const operational = parseMoney(operationalCost);
    const maintenance = parseMoney(maintenanceCost);
    const logistics = parseMoney(logisticsCost);

    let baseCost = operational;

    if (baseCost <= 0) {
      baseCost = maintenance + logistics;
    }

    if (baseCost <= 0) {
      baseCost = 1000000;
    }

    let percentage = 0.08;

    // Eficiência da manutenção
    if (maintenanceEfficiency === "Baixa") {
      percentage += 0.05;
    }

    if (maintenanceEfficiency === "Média") {
      percentage += 0.02;
    }

    // Ativos ociosos
    if (idleAssets === "Sim") {
      percentage += 0.04;
    }

    // Eficiência dos processos
    if (processEfficiency === "Baixa") {
      percentage += 0.05;
    }

    if (processEfficiency === "Média") {
      percentage += 0.02;
    }

    const potential = baseCost * percentage;

    return {
      potential,
      percentage,
      maintenance,
      logistics,
      baseCost,
    };
  }

  const result = calculateResult();

  function formatCurrency(value: number) {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0,
    });
  }

  function handleNext() {
    if (step < totalSteps) {
      setStep(step + 1);
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }

  function handleBack() {
    if (step > 1) {
      setStep(step - 1);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }

  function handleCalculate() {
    setShowResult(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handleRestart() {
    setStep(1);
    setShowResult(false);

    setSector("");
    setRevenue("");
    setEmployees("");

    setOperationalCost("");
    setMaintenanceCost("");
    setLogisticsCost("");

    setMaintenanceEfficiency("");
    setIdleAssets("");
    setProcessEfficiency("");

    setCompanyName("");
    setName("");
    setEmail("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  /*
   * CARD DE SELEÇÃO
   */
  function SelectionButton({
    label,
    selected,
    onClick,
  }: {
    label: string;
    selected: boolean;
    onClick: () => void;
  }) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`
          rounded-xl border px-4 py-3 text-sm font-medium
          transition-all duration-200
          ${
            selected
              ? "border-[#d6490b] bg-[#d6490b] text-white shadow-md shadow-[#d6490b]/20"
              : "border-black/10 bg-white text-black hover:border-[#d6490b]/40 hover:bg-[#d6490b]/5"
          }
        `}
      >
        <span className="flex items-center justify-center gap-2">
          {selected && <span>✓</span>}
          {label}
        </span>
      </button>
    );
  }

  /*
   * RESULTADO
   */
  if (showResult) {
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

        {/* RESULTADO */}
        <section className="relative overflow-hidden px-6 py-16 sm:py-20">

          <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-[#d6490b]/10 blur-3xl" />

          <div className="relative mx-auto max-w-5xl">

            {/* CABEÇALHO */}
            <div className="text-center">

              <div className="mx-auto inline-flex rounded-full border border-[#d6490b]/20 bg-[#d6490b]/10 px-4 py-2 text-sm font-medium text-[#d6490b]">
                Diagnóstico concluído
              </div>

              <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-5xl">
                Seu potencial de economia
              </h1>

              <p className="mx-auto mt-4 max-w-2xl leading-7 text-black/55">
                Com base nas informações fornecidas, identificamos um
                potencial inicial de redução de custos na sua operação.
              </p>

            </div>


            {/* VALOR PRINCIPAL */}
            <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-[#d6490b]/20 bg-[#d6490b]/5 p-8 text-center shadow-sm sm:p-12">

              <p className="text-sm font-medium uppercase tracking-wider text-black">
                <b>Economia potencial</b> estimada por ano
              </p>

              <p className="mt-4 text-5xl font-bold tracking-tight text-[#d6490b] sm:text-6xl">
                {formatCurrency(result.potential)}
              </p>

              <p className="mt-4 text-sm text-black/50">
                Potencial estimado de aproximadamente{" "}
                <strong className="text-black">
                  {Math.round(result.percentage * 100)}%
                </strong>{" "}
                sobre a base de custos informada.
              </p>

            </div>


            {/* INDICADORES */}
            <div className="mt-8 grid gap-5 md:grid-cols-3">

              {/* MANUTENÇÃO */}
              <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">

                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">
                    Manutenção
                  </p>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d6490b]/10 text-[#d6490b]">
                    %
                  </span>
                </div>

                <p className="mt-5 text-2xl font-bold">
                  {maintenanceEfficiency || "Não informado"}
                </p>

                <p className="mt-2 text-sm leading-6 text-black/45">
                  Avaliação informada para a eficiência da manutenção.
                </p>

              </div>


              {/* ATIVOS */}
              <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">

                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">
                    Ativos ociosos
                  </p>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d6490b]/10 text-[#d6490b]">
                    +
                  </span>
                </div>

                <p className="mt-5 text-2xl font-bold">
                  {idleAssets === "Sim"
                    ? "Identificado"
                    : "Não identificado"}
                </p>

                <p className="mt-2 text-sm leading-6 text-black/45">
                  Presença de ativos ou equipamentos sem utilização.
                </p>

              </div>


              {/* PROCESSOS */}
              <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">

                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">
                    Processos
                  </p>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d6490b]/10 text-[#d6490b]">
                    ↑
                  </span>
                </div>

                <p className="mt-5 text-2xl font-bold">
                  {processEfficiency || "Não informado"}
                </p>

                <p className="mt-2 text-sm leading-6 text-black/45">
                  Avaliação informada sobre a eficiência dos processos.
                </p>

              </div>

            </div>


            {/* OPORTUNIDADES */}
            <div className="mt-8 rounded-2xl border border-black/10 bg-white p-7 shadow-sm sm:p-8">

              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#d6490b]">
                  Principais oportunidades
                </p>

                <h2 className="mt-2 text-2xl font-bold">
                  Onde pode existir maior potencial de melhoria
                </h2>
              </div>


              <div className="mt-7 space-y-4">

                {maintenanceEfficiency === "Baixa" && (
                  <div className="flex gap-4 rounded-xl bg-[#d6490b]/5 p-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d6490b] text-sm font-bold text-white">
                      1
                    </div>

                    <div>
                      <h3 className="font-semibold">
                        Manutenção
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-black/50">
                        A baixa eficiência informada pode indicar
                        oportunidades de redução de custos de manutenção,
                        paradas e intervenções não planejadas.
                      </p>
                    </div>
                  </div>
                )}


                {idleAssets === "Sim" && (
                  <div className="flex gap-4 rounded-xl bg-[#d6490b]/5 p-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d6490b] text-sm font-bold text-white">
                      2
                    </div>

                    <div>
                      <h3 className="font-semibold">
                        Ativos ociosos
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-black/50">
                        A existência de ativos ociosos pode representar
                        capital imobilizado e custos operacionais sem retorno
                        proporcional.
                      </p>
                    </div>
                  </div>
                )}


                {processEfficiency === "Baixa" && (
                  <div className="flex gap-4 rounded-xl bg-[#d6490b]/5 p-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d6490b] text-sm font-bold text-white">
                      3
                    </div>

                    <div>
                      <h3 className="font-semibold">
                        Processos operacionais
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-black/50">
                        Processos com baixa eficiência podem indicar
                        desperdícios, retrabalho, gargalos e oportunidades de
                        otimização.
                      </p>
                    </div>
                  </div>
                )}


                {maintenanceEfficiency !== "Baixa" &&
                  idleAssets !== "Sim" &&
                  processEfficiency !== "Baixa" && (
                    <div className="rounded-xl bg-[#d6490b]/5 p-5">

                      <p className="font-semibold">
                        Sua operação apresenta bons indicadores iniciais.
                      </p>

                      <p className="mt-2 text-sm leading-6 text-black/50">
                        Mesmo assim, uma análise mais aprofundada pode
                        identificar oportunidades que não aparecem apenas
                        através deste diagnóstico inicial.
                      </p>

                    </div>
                  )}

              </div>

            </div>


            {/* CTA */}
            <div className="mt-10 text-center">

              <p className="text-sm text-black/50">
                Este resultado é uma estimativa inicial e não substitui uma
                análise operacional detalhada.
              </p>

              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">

                <button
                  type="button"
                  onClick={handleRestart}
                  className="rounded-xl border border-black/15 px-7 py-3.5 text-sm font-medium transition hover:bg-black/5"
                >
                  Refazer diagnóstico
                </button>

                <Link
                  href="/"
                  className="rounded-xl bg-[#d6490b] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#b83e09]"
                >
                  Voltar para o início
                </Link>

              </div>

            </div>

          </div>

        </section>


        {/* FOOTER */}
        <footer className="border-t border-black/10">
          <div className="mx-auto max-w-5xl px-6 py-8 text-center text-sm text-black/40">
            <p>CRN Engenharia</p>

            <p className="mt-1">
              Diagnóstico de Eficiência Operacional
            </p>
          </div>
        </footer>

      </main>
    );
  }


  /*
   * FORMULÁRIO
   */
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


      {/* CONTEÚDO */}
      <section className="px-6 py-12 sm:py-16">

        <div className="mx-auto max-w-3xl">

          {/* TÍTULO */}
          <div className="text-center">

            <div className="mx-auto inline-flex rounded-full border border-[#d6490b]/20 bg-[#d6490b]/10 px-4 py-2 text-sm font-medium text-[#d6490b]">
              Diagnóstico de Eficiência Operacional
            </div>

            <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
              Descubra o potencial de economia da sua operação
            </h1>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-black/55">
              Responda algumas perguntas sobre sua operação. A partir dessas
              informações, calcularemos uma estimativa inicial do potencial
              de economia.
            </p>

          </div>


          {/* PROGRESSO */}
          <div className="mt-10">

            <div className="mb-3 flex items-center justify-between text-xs">

              <span className="font-medium text-black/60">
                Etapa {step} de {totalSteps}
              </span>

              <span className="text-black/40">
                {Math.round(progress)}%
              </span>

            </div>

            <div className="h-2 overflow-hidden rounded-full bg-black/10">

              <div
                className="h-full rounded-full bg-[#d6490b] transition-all duration-500"
                style={{ width: `${progress}%` }}
              />

            </div>

          </div>


          {/* CARD */}
          <div className="mt-8 rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-8">


            {/* ETAPA 1 */}
            {step === 1 && (
              <div>

                <div className="mb-8">

                  <span className="text-sm font-semibold text-[#d6490b]">
                    ETAPA 01
                  </span>

                  <h2 className="mt-2 text-2xl font-bold">
                    Sobre sua empresa
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-black/50">
                    Essas informações nos ajudam a entender o porte da
                    operação analisada.
                  </p>

                </div>


                <div className="space-y-6">

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Setor da empresa
                    </label>

                    <select
                      value={sector}
                      onChange={(e) => setSector(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#d6490b] focus:ring-2 focus:ring-[#d6490b]/10"
                    >
                      <option value="">
                        Selecione o setor
                      </option>

                      <option>Óleo e Gás</option>
                      <option>Energia</option>
                      <option>Engenharia</option>
                      <option>Indústria</option>
                      <option>Outro</option>
                    </select>
                  </div>


                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Faturamento anual aproximado
                    </label>

                    <select
                      value={revenue}
                      onChange={(e) => setRevenue(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#d6490b] focus:ring-2 focus:ring-[#d6490b]/10"
                    >
                      <option value="">
                        Selecione uma faixa
                      </option>

                      <option>Até R$ 10 milhões</option>
                      <option>R$ 10 milhões a R$ 50 milhões</option>
                      <option>R$ 50 milhões a R$ 100 milhões</option>
                      <option>R$ 100 milhões a R$ 500 milhões</option>
                      <option>Acima de R$ 500 milhões</option>
                    </select>
                  </div>


                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Número aproximado de colaboradores
                    </label>

                    <select
                      value={employees}
                      onChange={(e) => setEmployees(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#d6490b] focus:ring-2 focus:ring-[#d6490b]/10"
                    >
                      <option value="">
                        Selecione uma faixa
                      </option>

                      <option>Até 50</option>
                      <option>51 a 200</option>
                      <option>201 a 500</option>
                      <option>501 a 1.000</option>
                      <option>Mais de 1.000</option>
                    </select>
                  </div>

                </div>

              </div>
            )}


            {/* ETAPA 2 */}
            {step === 2 && (
              <div>

                <div className="mb-8">

                  <span className="text-sm font-semibold text-[#d6490b]">
                    ETAPA 02
                  </span>

                  <h2 className="mt-2 text-2xl font-bold">
                    Custos operacionais
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-black/50">
                    Agora vamos estimar o tamanho dos custos envolvidos na
                    operação.
                  </p>

                </div>


                <div className="space-y-6">

                  <div>

                    <label className="mb-2 block text-sm font-medium">
                      Custo operacional anual aproximado
                    </label>

                    <div className="relative">

                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-black/40">
                        R$
                      </span>

                      <input
                        type="text"
                        value={operationalCost}
                        onChange={(e) =>
                          setOperationalCost(e.target.value)
                        }
                        placeholder="Ex.: 25.000.000"
                        className="w-full rounded-xl border border-black/15 bg-white py-3 pl-12 pr-4 text-sm outline-none transition focus:border-[#d6490b] focus:ring-2 focus:ring-[#d6490b]/10"
                      />

                    </div>

                  </div>


                  <div>

                    <label className="mb-2 block text-sm font-medium">
                      Gastos anuais com manutenção
                    </label>

                    <div className="relative">

                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-black/40">
                        R$
                      </span>

                      <input
                        type="text"
                        value={maintenanceCost}
                        onChange={(e) =>
                          setMaintenanceCost(e.target.value)
                        }
                        placeholder="Ex.: 5.000.000"
                        className="w-full rounded-xl border border-black/15 bg-white py-3 pl-12 pr-4 text-sm outline-none transition focus:border-[#d6490b] focus:ring-2 focus:ring-[#d6490b]/10"
                      />

                    </div>

                  </div>


                  <div>

                    <label className="mb-2 block text-sm font-medium">
                      Gastos anuais com logística
                    </label>

                    <div className="relative">

                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-black/40">
                        R$
                      </span>

                      <input
                        type="text"
                        value={logisticsCost}
                        onChange={(e) =>
                          setLogisticsCost(e.target.value)
                        }
                        placeholder="Ex.: 3.000.000"
                        className="w-full rounded-xl border border-black/15 bg-white py-3 pl-12 pr-4 text-sm outline-none transition focus:border-[#d6490b] focus:ring-2 focus:ring-[#d6490b]/10"
                      />

                    </div>

                  </div>

                </div>

              </div>
            )}


            {/* ETAPA 3 */}
            {step === 3 && (
              <div>

                <div className="mb-8">

                  <span className="text-sm font-semibold text-[#d6490b]">
                    ETAPA 03
                  </span>

                  <h2 className="mt-2 text-2xl font-bold">
                    Eficiência da operação
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-black/50">
                    Indique como você avalia atualmente alguns aspectos da
                    sua operação.
                  </p>

                </div>


                <div className="space-y-8">

                  {/* MANUTENÇÃO */}
                  <div>

                    <label className="mb-3 block text-sm font-medium">
                      Como você avalia a eficiência da manutenção?
                    </label>

                    <div className="grid grid-cols-3 gap-3">

                      <SelectionButton
                        label="Baixa"
                        selected={maintenanceEfficiency === "Baixa"}
                        onClick={() =>
                          setMaintenanceEfficiency("Baixa")
                        }
                      />

                      <SelectionButton
                        label="Média"
                        selected={maintenanceEfficiency === "Média"}
                        onClick={() =>
                          setMaintenanceEfficiency("Média")
                        }
                      />

                      <SelectionButton
                        label="Alta"
                        selected={maintenanceEfficiency === "Alta"}
                        onClick={() =>
                          setMaintenanceEfficiency("Alta")
                        }
                      />

                    </div>

                  </div>


                  {/* ATIVOS OCIOSOS */}
                  <div>

                    <label className="mb-3 block text-sm font-medium">
                      Existem ativos ou equipamentos ociosos?
                    </label>

                    <div className="grid grid-cols-2 gap-3">

                      <SelectionButton
                        label="Sim"
                        selected={idleAssets === "Sim"}
                        onClick={() => setIdleAssets("Sim")}
                      />

                      <SelectionButton
                        label="Não"
                        selected={idleAssets === "Não"}
                        onClick={() => setIdleAssets("Não")}
                      />

                    </div>

                  </div>


                  {/* PROCESSOS */}
                  <div>

                    <label className="mb-3 block text-sm font-medium">
                      Como você avalia seus processos operacionais?
                    </label>

                    <div className="grid grid-cols-3 gap-3">

                      <SelectionButton
                        label="Baixa"
                        selected={processEfficiency === "Baixa"}
                        onClick={() =>
                          setProcessEfficiency("Baixa")
                        }
                      />

                      <SelectionButton
                        label="Média"
                        selected={processEfficiency === "Média"}
                        onClick={() =>
                          setProcessEfficiency("Média")
                        }
                      />

                      <SelectionButton
                        label="Alta"
                        selected={processEfficiency === "Alta"}
                        onClick={() =>
                          setProcessEfficiency("Alta")
                        }
                      />

                    </div>

                  </div>

                </div>

              </div>
            )}


            {/* ETAPA 4 */}
            {step === 4 && (
              <div>

                <div className="mb-8">

                  <span className="text-sm font-semibold text-[#d6490b]">
                    ETAPA 04
                  </span>

                  <h2 className="mt-2 text-2xl font-bold">
                    Últimas informações
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-black/50">
                    Estamos quase lá. Essas informações serão utilizadas
                    para apresentar sua estimativa.
                  </p>

                </div>


                <div className="space-y-6">

                  <div>

                    <label className="mb-2 block text-sm font-medium">
                      Nome da empresa
                    </label>

                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) =>
                        setCompanyName(e.target.value)
                      }
                      placeholder="Digite o nome da empresa"
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#d6490b] focus:ring-2 focus:ring-[#d6490b]/10"
                    />

                  </div>


                  <div>

                    <label className="mb-2 block text-sm font-medium">
                      Seu nome
                    </label>

                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Digite seu nome"
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#d6490b] focus:ring-2 focus:ring-[#d6490b]/10"
                    />

                  </div>


                  <div>

                    <label className="mb-2 block text-sm font-medium">
                      E-mail corporativo
                    </label>

                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nome@empresa.com.br"
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#d6490b] focus:ring-2 focus:ring-[#d6490b]/10"
                    />

                  </div>

                </div>

              </div>
            )}


            {/* NAVEGAÇÃO */}
            <div className="mt-10 flex items-center justify-between border-t border-black/10 pt-6">

              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="rounded-xl border border-black/15 px-6 py-3 text-sm font-medium text-black transition hover:bg-black/5"
                >
                  ← Voltar
                </button>
              ) : (
                <Link
                  href="/"
                  className="rounded-xl border border-black/15 px-6 py-3 text-sm font-medium text-black transition hover:bg-black/5"
                >
                  ← Início
                </Link>
              )}


              {step < totalSteps ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="rounded-xl bg-[#d6490b] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#b83e09]"
                >
                  Continuar →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCalculate}
                  className="rounded-xl bg-[#d6490b] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#b83e09]"
                >
                  Calcular meu potencial →
                </button>
              )}

            </div>

          </div>


          {/* SEGURANÇA */}
          <div className="mt-6 text-center">

            <p className="text-xs text-black/40">
              🔒 Seus dados são utilizados exclusivamente para esta análise.
            </p>

          </div>

        </div>

      </section>


      {/* FOOTER */}
      <footer className="border-t border-black/10">

        <div className="mx-auto max-w-5xl px-6 py-8 text-center text-sm text-black/40">

          <p>
            CRN Engenharia
          </p>

          <p className="mt-1">
            Diagnóstico de Eficiência Operacional
          </p>

        </div>

      </footer>

    </main>
  );
}