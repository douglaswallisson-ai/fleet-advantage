import { Link } from "@tanstack/react-router";
import { SSOrb } from "@/components/site/SSOrb";
import { CONTACT, SITE } from "@/lib/site-config";
import { OPEN_CONSENT_EVENT } from "@/lib/analytics";

const PLATAFORMA = [
  { label: "Plataforma", href: "/#plataforma" },
  { label: "Módulos", href: "/#modulos" },
  { label: "Inteligência artificial", href: "/#ia" },
  { label: "Videotelemetria", href: "/#video" },
  { label: "Copiloto do Motorista", href: "/copiloto" },
  { label: "Selo Verde SS", href: "/selo-verde" },
  { label: "Planos", href: "/#planos" },
];

const linkCls = "transition-colors hover:text-brand-blue";
const headCls = "font-mono text-[11px] uppercase tracking-[0.12em] text-brand-blue";

/** Rodapé das páginas internas, na identidade 2026: fundo branco e linhas finas. */
export function Footer() {
  return (
    <footer className="border-t border-border bg-white text-sm text-muted-foreground">
      <div className="mx-auto max-w-[1140px] px-6 pb-10 pt-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-[17px] font-bold tracking-[-0.02em] text-brand-navy"
            >
              <SSOrb size={34} still />
              Telemática
            </Link>
            <p className="mt-4 max-w-xs">{SITE.tagline}.</p>
            <span className="mt-5 flex items-center gap-2.5 text-[13px]">
              parte do grupo
              <img src="/novo/img/modaxo.svg" alt="Modaxo" className="h-[22px] w-auto" />
            </span>
          </div>

          <div>
            <h4 className={headCls}>Plataforma</h4>
            <ul className="mt-4 space-y-2">
              {PLATAFORMA.map((p) => (
                <li key={p.label}>
                  <a href={p.href} className={linkCls}>
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={headCls}>Empresa</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/quem-somos" className={linkCls}>
                  Quem Somos
                </Link>
              </li>
              <li>
                <Link to="/blog" className={linkCls}>
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/indicacao" className={linkCls}>
                  Programa de Indicação
                </Link>
              </li>
              <li>
                <Link to="/contato" className={linkCls}>
                  Contato
                </Link>
              </li>
              <li>
                <Link to="/politica-de-privacidade" className={linkCls}>
                  Política de Privacidade
                </Link>
              </li>
              <li>
                {/* Reabre o painel de consentimento. A LGPD exige que revogar
                    seja tão fácil quanto consentir — por isso fica no rodapé,
                    visível em todas as páginas. */}
                <button
                  onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
                  className={`text-left ${linkCls}`}
                >
                  Preferências de cookies
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className={headCls}>Contato</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <a href={`mailto:${CONTACT.email}`} className={linkCls}>
                  {CONTACT.email}
                </a>
              </li>
              {CONTACT.phone && (
                <li>
                  <a href={`tel:${CONTACT.phone.replace(/\D/g, "")}`} className={linkCls}>
                    {CONTACT.phone}
                  </a>
                </li>
              )}
              {CONTACT.address && <li>{CONTACT.address}</li>}
              <li>{CONTACT.supportHours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs md:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.legalName}. Todos os direitos reservados.
            {CONTACT.cnpj && ` · CNPJ ${CONTACT.cnpj}`}
          </p>
          <Link to="/politica-de-privacidade" className={linkCls}>
            Política de Privacidade
          </Link>
        </div>
      </div>
    </footer>
  );
}
