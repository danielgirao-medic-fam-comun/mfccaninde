
import { Link } from "@tanstack/react-router";

import logoEstacio from "@/assets/logo-estacio.png.asset.json";
import logoResidencia from "@/assets/logo-residencia-600.png.asset.json";

const linkClass = "text-sm text-foreground underline-offset-4 hover:text-teal-strong hover:underline";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-lg font-semibold text-brand">Residência MFC Canindé</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Residência Médica em Medicina de Família e Comunidade
            <br />
            Canindé - Ceará
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <img
              src={logoResidencia.url}
              alt="Logomarca da Residência MFC Canindé"
              width={554}
              height={600}
              loading="lazy"
              className="h-20 w-auto"
            />
            <img
              src={logoEstacio.url}
              alt="Logomarca da Estácio"
              width={738}
              height={186}
              loading="lazy"
              className="h-8 w-auto"
            />
          </div>
        </div>

        <nav aria-label="Rodapé" className="flex flex-col items-start gap-3">
          <p className="text-sm font-semibold text-brand">Plataforma</p>
          <Link to="/sobre" className={linkClass}>
            Sobre a Residência
          </Link>
          <Link to="/referencias" className={linkClass}>
            Referências
          </Link>
          <Link to="/privacidade" className={linkClass}>
            Privacidade
          </Link>
          <Link to="/termos" className={linkClass}>
            Termos de uso
          </Link>
          <Link to="/sobre" hash="contato" className={linkClass}>
            Contato institucional
          </Link>
        </nav>

        <div>
          <p className="text-sm font-semibold text-brand">Aviso</p>
          <p className="mt-3 text-sm text-muted-foreground">
            Ferramentas de apoio à prática clínica. Não substituem a avaliação profissional, o
            julgamento clínico ou os protocolos institucionais aplicáveis.
          </p>
        </div>
      </div>
    </footer>
  );
}
