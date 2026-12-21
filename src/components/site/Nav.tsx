import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SSOrb } from "@/components/site/SSOrb";
import { especialistaHref } from "@/lib/site-config";

type Leaf = { label: string; to?: string; href?: string; desc?: string };
type NavEntry = { label: string; to?: string; href?: string; items?: Leaf[] };

/**
 * Menu das páginas internas, na identidade 2026 (mesma da página inicial):
 * barra branca, orb + "Telemática", links discretos e CTA verde em pílula.
 * Os grupos abrem um painel ao passar o mouse ou focar pelo teclado; no
 * mobile (Sheet) aparecem já expandidos.
 */
const NAV: NavEntry[] = [
  { label: "Início", to: "/" },
  {
    label: "Plataforma",
    items: [
      { label: "Plataforma", href: "/#plataforma", desc: "Telemetria que mostra o que fazer" },
      { label: "Módulos", href: "/#modulos", desc: "Pneus, câmeras, EURO 6 e mais" },
      { label: "Inteligência artificial", href: "/#ia", desc: "Análises e alertas que decidem" },
      { label: "Videotelemetria", href: "/#video", desc: "Câmeras com IA na cabine e na via" },
      { label: "Copiloto do Motorista", to: "/copiloto", desc: "A Selma acompanha o motorista" },
      { label: "Selo Verde", to: "/selo-verde", desc: "Certificação de redução de CO₂" },
    ],
  },
  {
    label: "Planos",
    items: [
      { label: "SS Start", to: "/produtos/ss-start", desc: "O essencial para começar" },
      { label: "SS Performance", to: "/produtos/ss-performance", desc: "Copiloto de IA" },
      { label: "SS Evolution", to: "/produtos/ss-evolution", desc: "Gestão completa da frota" },
      { label: "Comparar planos", href: "/#planos", desc: "Os três lado a lado" },
    ],
  },
  {
    label: "A Empresa",
    items: [
      { label: "Quem Somos", to: "/quem-somos", desc: "História, propósito e valores" },
      { label: "Blog", to: "/blog", desc: "Ideias sobre frota, IA e decisão" },
      { label: "Programa de Indicação", to: "/indicacao", desc: "Ganhe indicando a SS" },
      { label: "Contato", to: "/contato", desc: "Fale com o time comercial" },
    ],
  },
];

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const openNow = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenGroup(label);
  };
  // Pequeno atraso ao sair: dá tempo de o mouse cruzar até o painel.
  const closeSoon = () => {
    closeTimer.current = setTimeout(() => setOpenGroup(null), 120);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex h-[66px] max-w-[1140px] items-center gap-7 px-6">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-[19px] font-bold tracking-[-0.02em] text-brand-navy"
        >
          <SSOrb size={38} />
          Telemática
        </Link>

        <nav className="ml-auto hidden items-center gap-6 text-[14.5px] font-medium text-muted-foreground lg:flex">
          {NAV.map((entry) =>
            entry.items ? (
              <div
                key={entry.label}
                className="relative"
                onMouseEnter={() => openNow(entry.label)}
                onMouseLeave={closeSoon}
                onFocusCapture={() => openNow(entry.label)}
                onBlurCapture={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenGroup(null);
                }}
              >
                <button
                  type="button"
                  aria-expanded={openGroup === entry.label}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1 border-b-2 py-1 transition-colors hover:text-brand-blue ${
                    openGroup === entry.label
                      ? "border-brand-sky text-brand-blue"
                      : "border-transparent"
                  }`}
                >
                  {entry.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${openGroup === entry.label ? "rotate-180" : ""}`}
                  />
                </button>

                {openGroup === entry.label && (
                  // pt-3 forma uma "ponte" invisível: o mouse não cai num vão.
                  <div className="absolute left-0 top-full z-50 pt-3">
                    <div className="w-[300px] border border-border bg-white">
                      {entry.items.map((leaf) => (
                        <LeafLink
                          key={leaf.label}
                          leaf={leaf}
                          onNavigate={() => setOpenGroup(null)}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={entry.label}
                to={entry.to}
                activeOptions={{ exact: true }}
                className="border-b-2 border-transparent py-1 transition-colors hover:border-brand-sky hover:text-brand-blue [&.active]:text-brand-blue"
              >
                {entry.label}
              </Link>
            ),
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <a
            href={especialistaHref()}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center rounded-full bg-gradient-to-br from-[#6ab344] to-brand-green px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:from-[#5a9a3c] hover:to-[#5a9a3c] sm:inline-flex"
          >
            Fale com a gente
          </a>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Abrir menu"
                className="inline-flex h-10 w-10 items-center justify-center border border-border text-brand-navy lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px] overflow-y-auto sm:w-[380px]">
              <SheetHeader>
                <SheetTitle className="text-left font-mono text-xs font-normal uppercase tracking-[0.12em] text-muted-foreground">
                  Navegação
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-6">
                {NAV.map((entry) =>
                  entry.items ? (
                    <div key={entry.label}>
                      <div className="px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-brand-blue">
                        {entry.label}
                      </div>
                      <div className="mt-2 flex flex-col border-t border-border">
                        {entry.items.map((leaf) => (
                          <LeafLink
                            key={leaf.label}
                            leaf={leaf}
                            onNavigate={() => setMobileOpen(false)}
                          />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      key={entry.label}
                      to={entry.to}
                      onClick={() => setMobileOpen(false)}
                      className="px-3 py-2.5 text-base font-semibold text-brand-navy transition-colors hover:bg-secondary"
                    >
                      {entry.label}
                    </Link>
                  ),
                )}
              </nav>
              <a
                href={especialistaHref()}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-br from-[#6ab344] to-brand-green px-5 py-3.5 text-sm font-semibold text-white"
              >
                Fale com a gente
              </a>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

/** Item de submenu: âncora (#) ou rota interna, com título e descrição. */
function LeafLink({ leaf, onNavigate }: { leaf: Leaf; onNavigate: () => void }) {
  const className =
    "block border-b border-border px-4 py-3 transition-colors last:border-b-0 hover:bg-secondary [&.active]:bg-secondary";
  const inner = (
    <>
      <div className="text-sm font-semibold text-brand-navy">{leaf.label}</div>
      {leaf.desc && <div className="mt-0.5 text-xs text-muted-foreground">{leaf.desc}</div>}
    </>
  );

  return leaf.to ? (
    <Link to={leaf.to} onClick={onNavigate} className={className}>
      {inner}
    </Link>
  ) : (
    <a href={leaf.href} onClick={onNavigate} className={className}>
      {inner}
    </a>
  );
}
