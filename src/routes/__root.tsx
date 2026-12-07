import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import geistCss from "@fontsource-variable/geist/index.css?url";
import syneCss from "@fontsource/syne/700.css?url";
import { EMPRESA } from "../sabores.js";
import orlaCss from "../style.css?url";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#120701] px-6 text-[#f5efe6]">
      <div className="max-w-md rounded-3xl border border-white/15 bg-white/5 p-10 text-center backdrop-blur-xl">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#ffb830] uppercase">Erro 404</p>
        <h1 className="mt-3 font-[Syne,sans-serif] text-5xl font-bold tracking-tight">
          Página não encontrada
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/80">
          O endereço que você tentou acessar não existe ou foi movido. Volte para a experiência
          principal da ORLA.
        </p>
        <div className="mt-7 flex justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-[#f5efe6] px-6 py-3 text-sm font-semibold text-[#14110f] transition-opacity hover:opacity-90"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#120701] px-6 text-[#f5efe6]">
      <div className="max-w-md rounded-3xl border border-white/15 bg-white/5 p-10 text-center backdrop-blur-xl">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#ffb830] uppercase">
          Erro inesperado
        </p>
        <h1 className="mt-3 font-[Syne,sans-serif] text-3xl font-bold tracking-tight">
          Não foi possível carregar esta página
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/80">
          Ocorreu uma falha temporária durante a renderização. Você pode tentar novamente ou voltar
          para a página inicial.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#f5efe6] px-6 py-3 text-sm font-semibold text-[#14110f] transition-opacity hover:opacity-90"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-[#f5efe6] transition-colors hover:bg-white/10"
          >
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#4a2204" },
      { title: "ORLA · Refrigerante botânico zero açúcar" },
      {
        name: "description",
        content:
          "Refrigerante botânico zero açúcar com extrato natural de frutas brasileiras. Experiência interativa 3D por Esdras Tech Solutions.",
      },
      { name: "author", content: `${EMPRESA.autor} · ${EMPRESA.nome}` },
      { property: "og:title", content: "ORLA · Refrigerante botânico zero açúcar" },
      {
        property: "og:description",
        content: "Refrigerante botânico zero açúcar com extrato natural de frutas brasileiras.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: syneCss },
      { rel: "stylesheet", href: geistCss },
      { rel: "stylesheet", href: orlaCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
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
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
