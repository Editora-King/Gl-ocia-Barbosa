import { createFileRoute } from "@tanstack/react-router";

import glaucia from "@/assets/glaucia.png";
import amazon from "@/assets/amazon.png";
import {
  audiencePro,
  books,
  links,
  mentorship,
  pillars,
} from "@/components/glaucia/data";

export const Route = createFileRoute("/pro")({
  head: () => ({
    meta: [
      { title: "Gláucia Barbosa | Mentoria Exclusiva — Pro" },
      {
        name: "description",
        content:
          "Mentoria high-ticket com Gláucia Barbosa: método Superando em AÇÃO, palestras e livros para quem está pronta para se reposicionar.",
      },
      { property: "og:title", content: "Gláucia Barbosa | Mentoria Exclusiva — Pro" },
      {
        property: "og:description",
        content:
          "Acolher, conhecer, superar. Uma história real — e um acompanhamento exclusivo para quem escolheu atravessar o processo com profundidade.",
      },
    ],
  }),
  component: ProPage,
});

function Cta({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "light";
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5";
  const styles =
    variant === "solid"
      ? "bg-primary text-primary-foreground elevated hover:bg-primary/90"
      : variant === "light"
        ? "bg-white text-primary elevated hover:bg-white/90"
        : "border border-primary/35 text-primary hover:border-primary hover:bg-primary/8";
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`${base} ${styles}`}>
      {children}
    </a>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/** Cópia da landing original, evoluída para high-ticket profissional */
function ProPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* HERO */}
      <section className="hero-mesh relative min-h-[100svh] overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] md:block">
          <div className="deep-gradient absolute inset-x-[8%] bottom-0 top-[12%] rounded-t-[3rem] opacity-90" />
        </div>

        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col px-5 pt-12 pb-0 md:grid md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-8 md:px-6 md:pt-10">
          <div className="animate-rise z-10 flex flex-col items-center text-center md:items-start md:pb-16 md:text-left">
            <p className="text-[0.65rem] font-semibold tracking-[0.28em] text-muted-foreground uppercase sm:text-xs sm:tracking-[0.32em]">
              Escritora · Palestrante · Mentora
            </p>
            <h1 className="mt-4 whitespace-nowrap text-[clamp(1.85rem,8.5vw,4.75rem)] leading-none font-semibold tracking-tight text-foreground md:mt-5">
              Gláucia <span className="script text-primary">Barbosa</span>
            </h1>
            <p className="mt-5 max-w-[24rem] text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg md:mt-7 md:max-w-md md:text-xl">
              De rótulos e diagnósticos a uma voz que transforma. Mentoria exclusiva para quem
              decidiu parar de se esconder — e se tornar quem nasceu para ser.
            </p>
            <div className="mt-7 flex w-full max-w-sm flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center md:mt-9 md:justify-start">
              <Cta href={links.mentoria}>Solicitar mentoria exclusiva</Cta>
              <Cta href="#livros" variant="outline">
                Conhecer as obras
              </Cta>
            </div>
            <p className="mt-5 text-xs tracking-wide text-muted-foreground">
              Entrada por conversa prévia · Vagas limitadas
            </p>
          </div>

          <div className="animate-fade-up relative mt-auto flex items-end justify-center md:mt-0 md:self-end [animation-delay:180ms]">
            <div
              aria-hidden
              className="stage-backdrop pointer-events-none absolute inset-x-0 bottom-0 h-[82%] overflow-hidden rounded-t-[2.5rem] shadow-[inset_0_40px_80px_oklch(0.15_0.03_175_/_0.45)] md:hidden"
            >
              <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/35 to-transparent" />
              <div className="absolute top-[12%] -left-6 h-40 w-24 rotate-12 rounded-full bg-accent/25 blur-2xl" />
              <div className="absolute top-[18%] -right-6 h-36 w-24 -rotate-12 rounded-full bg-primary/30 blur-2xl" />
              <div className="absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
            </div>
            <img
              src={glaucia}
              alt="Retrato de Gláucia Barbosa, escritora e palestrante"
              className="relative z-10 mx-auto mb-0 block h-[min(70vh,640px)] w-auto max-w-[min(100vw,480px)] object-contain object-bottom md:animate-float md:h-auto md:max-h-[min(85vh,740px)] md:max-w-none"
            />
          </div>
        </div>
      </section>

      {/* HISTÓRIA */}
      <section className="mx-auto max-w-3xl px-6 py-24 md:py-28">
        <p className="text-xs font-semibold tracking-[0.32em] text-muted-foreground uppercase">
          A trajetória
        </p>
        <h2 className="mt-4 text-4xl leading-tight font-semibold md:text-5xl">
          Uma história real.
          <span className="mt-1 block text-primary">Sem filtros. Sem atalhos.</span>
        </h2>
        <div className="mt-10 space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            Até os 10 anos, Gláucia não conseguia pronunciar corretamente o próprio nome. O “Gla”
            soava como “Ga”.
          </p>
          <p>
            Na escola, isso não virou acolhimento. Virou bullying. Virou apelidos cruéis. Virou
            dependência emocional. Virou medo de falar. Virou síndrome do pânico e fobia social. Mais
            tarde, vieram os diagnósticos: TDAH e Dislexia.
          </p>
          <p>
            Para muitos, isso seria o fim da linha. Para Gláucia, foi o início de um processo profundo
            de reconstrução. Hoje ela é escritora, palestrante e mentora — levando um método vivo,
            nascido da própria travessia.
          </p>
        </div>
        <blockquote className="border-primary mt-14 border-l-[3px] pl-7 text-2xl leading-snug font-semibold text-foreground italic md:text-3xl">
          “Superar não é apagar o passado. É ressignificar a própria história.”
        </blockquote>
      </section>

      {/* MÉTODO */}
      <section className="deep-gradient text-primary-foreground">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.32em] uppercase opacity-75">O método</p>
            <h2 className="mt-3 text-4xl font-semibold md:text-5xl">Superando em AÇÃO</h2>
            <p className="mt-5 text-lg opacity-90">
              Três movimentos que transformam rótulo em propósito — e propósito em prática. A base
              de cada palestra, obra e mentoria.
            </p>
          </div>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {pillars.map((p, i) => (
              <li key={p.title} className="relative">
                <span className="script text-5xl text-white/35">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-2xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-90">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PARA QUEM */}
      <section className="surface-gradient">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <p className="text-xs font-semibold tracking-[0.32em] text-muted-foreground uppercase">
            Ideal para
          </p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold md:text-4xl">
            Esta mentoria não é para todo mundo.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            É para quem reconhece o peso da própria história — e está pronta para um trabalho sério
            de reposicionamento.
          </p>
          <ul className="mt-12 grid gap-x-12 gap-y-5 md:grid-cols-2">
            {audiencePro.map((item) => (
              <li key={item} className="flex items-baseline gap-4 border-b border-border/70 pb-4">
                <span className="bg-accent size-2 shrink-0 rounded-full" />
                <span className="text-lg text-foreground/85">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-14 max-w-2xl text-xl leading-relaxed text-foreground">
            Gláucia prova, com a própria história, que limitação não define destino.{" "}
            <span className="font-semibold text-primary">
              Reconhecê-la é o primeiro passo. A mentoria é o caminho.
            </span>
          </p>
        </div>
      </section>

      {/* MENTORIA — high-ticket */}
      <section id="mentoria" className="bg-background">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-start">
            <div>
              <p className="text-xs font-semibold tracking-[0.32em] text-muted-foreground uppercase">
                {mentorship.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{mentorship.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                {mentorship.subtitle}
              </p>
              <ul className="mt-10 space-y-4">
                {mentorship.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-foreground/90">
                    <span className="bg-primary mt-2 size-1.5 shrink-0 rounded-full" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="deep-gradient rounded-[2rem] p-8 text-primary-foreground md:p-10">
              <p className="script text-3xl">Próximo passo</p>
              <p className="mt-4 text-sm leading-relaxed opacity-90">{mentorship.note}</p>
              <a
                href={links.mentoria}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-semibold text-primary transition-all hover:-translate-y-0.5 hover:bg-white/90"
              >
                <WhatsAppIcon className="size-5" />
                {mentorship.cta}
              </a>
              <p className="mt-4 text-center text-xs opacity-70">WhatsApp · resposta personalizada</p>
            </div>
          </div>
        </div>
      </section>

      {/* LIVROS */}
      <section id="livros" className="surface-gradient">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.32em] text-muted-foreground uppercase">
                Biblioteca
              </p>
              <h2 className="mt-3 text-4xl font-semibold md:text-5xl">As obras</h2>
              <p className="mt-3 max-w-lg text-muted-foreground">
                Para quem quer começar pelo conteúdo — antes ou durante a mentoria.
              </p>
            </div>
            <a
              href={links.amazon}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Disponíveis também na
              <img src={amazon} alt="Amazon" className="h-4 w-auto" loading="lazy" />
            </a>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((book) => (
              <article key={book.title} className="group flex flex-col">
                <div className="bg-card/80 flex h-72 items-center justify-center rounded-2xl p-6 transition-transform duration-500 group-hover:-translate-y-1">
                  <img
                    src={book.cover}
                    alt={`Capa do livro ${book.title}`}
                    loading="lazy"
                    className="max-h-full w-auto object-contain drop-shadow-md"
                  />
                </div>
                <div className="flex flex-1 flex-col pt-5">
                  <h3 className="text-xl font-semibold leading-snug">{book.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {book.blurb}
                  </p>
                  <a
                    href={book.buyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-primary text-primary-foreground mt-5 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:bg-primary/90"
                  >
                    Adquirir
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CHAMADO */}
      <section className="deep-gradient relative overflow-hidden text-primary-foreground">
        <div className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 size-64 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-6 py-28 text-center">
          <p className="text-xs font-semibold tracking-[0.32em] uppercase opacity-75">Convite</p>
          <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
            Essa página não é um convite comum.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg opacity-90">
            É um chamado. Para quem decidiu parar de se esconder. Para quem entendeu que o passado
            não é prisão. Para quem escolheu se tornar quem nasceu para ser.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Cta href={links.mentoria} variant="light">
              Solicitar mentoria exclusiva
            </Cta>
            <a
              href={links.loja}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10"
            >
              Ir para a loja
            </a>
          </div>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="border-t border-border bg-background">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <div className="flex flex-wrap items-start justify-between gap-10">
            <div>
              <p className="script text-4xl text-primary">Gláucia Barbosa</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Escritora · Palestrante · Mentora
              </p>
            </div>
            <nav className="flex flex-col gap-2.5 text-sm">
              <p className="mb-1 text-xs font-semibold tracking-[0.28em] text-muted-foreground uppercase">
                Contato
              </p>
              <a
                className="text-foreground/80 transition-colors hover:text-primary"
                href={links.whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp (21) 96969-9417
              </a>
              <a
                className="text-foreground/80 transition-colors hover:text-primary"
                href={links.mentoria}
                target="_blank"
                rel="noreferrer"
              >
                Mentorias (62) 98320-0863
              </a>
              <a
                className="text-foreground/80 transition-colors hover:text-primary"
                href={links.instagram}
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
              <a
                className="text-foreground/80 transition-colors hover:text-primary"
                href={links.email}
              >
                adriananarcisoelias@gmail.com
              </a>
            </nav>
          </div>
          <p className="mt-14 text-xs text-muted-foreground">
            Uma criação da Editora King. Todos os direitos reservados, 2026.
          </p>
        </div>
      </footer>

      <a
        href={links.mentoria}
        target="_blank"
        rel="noreferrer"
        aria-label="Solicitar mentoria no WhatsApp"
        className="deep-gradient fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full text-primary-foreground shadow-[0_12px_32px_oklch(0.35_0.05_175_/_0.45)] transition-transform duration-300 hover:scale-105"
      >
        <WhatsAppIcon className="size-7" />
      </a>
    </main>
  );
}
