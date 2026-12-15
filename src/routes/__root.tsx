import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl items-center justify-center px-5 py-16 text-center">
      <div>
        <p className="font-semibold uppercase tracking-[0.18em] text-primary">Chama Viva</p>
        <h1 className="mt-3 font-serif text-6xl font-bold">404</h1>
        <h2 className="mt-3 font-serif text-2xl font-semibold">Não encontramos esta página</h2>
        <p className="mx-auto mt-3 max-w-lg text-muted-foreground">O endereço pode ter mudado. Volte aos artigos para continuar sua leitura.</p>
        <Link to="/" className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:brightness-110">Ir para a página inicial</Link>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl items-center justify-center px-5 py-16 text-center">
      <div>
        <p className="font-semibold uppercase tracking-[0.18em] text-primary">Chama Viva</p>
        <h1 className="mt-3 font-serif text-3xl font-semibold">Esta página não carregou</h1>
        <p className="mx-auto mt-3 max-w-lg text-muted-foreground">Tente novamente. Se o problema continuar, volte ao início e escolha outro artigo.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="min-h-11 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:brightness-110">Tentar novamente</button>
          <a href="/" className="inline-flex min-h-11 items-center rounded-full border px-6 py-3 font-semibold transition hover:bg-accent">Página inicial</a>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Chama Viva" },
      { name: "description", content: "Artigos bíblicos e guias práticos para uma fé cristã pentecostal vivida no dia a dia." },
      { name: "author", content: "Chama Viva" },
      { property: "og:title", content: "Chama Viva" },
      { property: "og:description", content: "Artigos bíblicos e guias práticos para uma fé cristã pentecostal vivida no dia a dia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500;0,700;1,500&family=Inter:wght@400;500;600;700&display=swap" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1484964522261613" crossOrigin="anonymous"></script>
      </head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" className="brand" aria-label="Chama Viva, página inicial">Chama <span>Viva</span></Link>
          <p className="brand-note">Palavra · Espírito · Esperança</p>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-controls="site-nav"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
          <nav id="site-nav" className={`site-nav${mobileMenuOpen ? " is-open" : ""}`} aria-label="Navegação principal">
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>Início</Link>
            <a href="/#artigos" onClick={() => setMobileMenuOpen(false)}>Artigos</a>
            <Link to="/sobre" onClick={() => setMobileMenuOpen(false)}>Sobre</Link>
            <Link to="/privacidade" onClick={() => setMobileMenuOpen(false)}>Privacidade</Link>
          </nav>
        </div>
      </header>
      <Outlet />
      <footer className="site-footer">
        <p className="footer-verse">“Não por força nem por violência, mas pelo meu Espírito.” <span>— Zacarias 4:6</span></p>
        <nav aria-label="Navegação do rodapé">
          <Link to="/">Início</Link>
          <a href="/#artigos">Artigos</a>
          <Link to="/sobre">Sobre o Chama Viva</Link>
          <Link to="/privacidade">Política de Privacidade</Link>
        </nav>
        <p className="footer-copy">Conteúdo bíblico para estudo e edificação. © {new Date().getFullYear()} Chama Viva.</p>
      </footer>
    </QueryClientProvider>
  );
}
