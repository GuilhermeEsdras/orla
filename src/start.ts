import { createCsrfMiddleware, createMiddleware, createStart } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";

/**
 * Middleware global de tratamento de erros SSR.
 * Preserva erros HTTP estruturados (`statusCode`) e converte falhas inesperadas
 * em uma página HTML amigável com a identidade visual da ORLA.
 */
const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

/**
 * Proteção CSRF explícita para server functions do TanStack Start.
 * Reinstalada manualmente porque a presença de `src/start.ts` substitui o preset padrão.
 */
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware, csrfMiddleware],
}));
