import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const IMAGENS = ["/1.webp", "/2.webp", "/3.webp", "/4.webp", "/5.webp"];
const INTERVALO_MS = 3500;

export function ProvaSocial() {
  const [ativo, setAtivo] = useState(0);
  const [pausado, setPausado] = useState(false);
  const toqueInicial = useRef<number | null>(null);

  const avancar = (direcao: number) => {
    setAtivo((atual) => (atual + direcao + IMAGENS.length) % IMAGENS.length);
  };

  useEffect(() => {
    if (pausado) return;
    const timer = window.setInterval(() => {
      setAtivo((atual) => (atual + 1) % IMAGENS.length);
    }, INTERVALO_MS);
    return () => window.clearInterval(timer);
  }, [pausado]);

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div
        className="relative mx-auto h-[370px] w-full overflow-hidden sm:h-[470px] md:h-[560px]"
        aria-label="Carrossel de depoimentos de alunos"
        aria-roledescription="carrossel"
        onMouseEnter={() => setPausado(true)}
        onMouseLeave={() => setPausado(false)}
        onTouchStart={(evento) => {
          toqueInicial.current = evento.touches[0]?.clientX ?? null;
          setPausado(true);
        }}
        onTouchEnd={(evento) => {
          const inicio = toqueInicial.current;
          const fim = evento.changedTouches[0]?.clientX;
          if (inicio !== null && fim !== undefined && Math.abs(fim - inicio) > 35) {
            avancar(fim < inicio ? 1 : -1);
          }
          toqueInicial.current = null;
          setPausado(false);
        }}
      >
        {IMAGENS.map((imagem, indice) => {
          let distancia = (indice - ativo + IMAGENS.length) % IMAGENS.length;
          if (distancia > Math.floor(IMAGENS.length / 2)) distancia -= IMAGENS.length;
          const central = distancia === 0;
          const vizinho = Math.abs(distancia) === 1;

          return (
            <div
              key={imagem}
              aria-hidden={!central}
              className={`absolute left-1/2 top-1/2 w-[52%] max-w-[350px] transition-[transform,opacity] duration-500 ease-in-out motion-reduce:transition-none ${central ? "z-20" : vizinho ? "z-10" : "pointer-events-none z-0"}`}
              style={{
                transform: `translate(calc(-50% + ${distancia * 104}%), -50%) scale(${central ? 1 : vizinho ? 0.96 : 0.88})`,
                opacity: central ? 1 : vizinho ? 0.7 : 0,
              }}
            >
              <img
                src={imagem}
                alt={central ? `Depoimento de aluno ${indice + 1} de ${IMAGENS.length}` : ""}
                width={600}
                height={1000}
                loading="lazy"
                decoding="async"
                className="block max-h-[350px] w-full rounded-xl border border-border bg-white object-contain shadow-lg sm:max-h-[450px] md:max-h-[530px]"
              />
            </div>
          );
        })}
        <button
          type="button"
          onClick={() => avancar(-1)}
          aria-label="Ver depoimento anterior"
          className="absolute left-1 top-1/2 z-30 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-border bg-white/95 text-foreground shadow-md sm:left-5"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => avancar(1)}
          aria-label="Ver próximo depoimento"
          className="absolute right-1 top-1/2 z-30 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-border bg-white/95 text-foreground shadow-md sm:right-5"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-2 flex justify-center gap-2" aria-label="Selecionar depoimento">
        {IMAGENS.map((imagem, indice) => (
          <button
            key={imagem}
            type="button"
            aria-label={`Exibir depoimento ${indice + 1}`}
            aria-current={ativo === indice ? "true" : undefined}
            onClick={() => setAtivo(indice)}
            className={`h-2 rounded-full transition-all ${ativo === indice ? "w-7 bg-primary" : "w-2 bg-slate-300"}`}
          />
        ))}
      </div>
    </div>
  );
}
