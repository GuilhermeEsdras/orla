/**
 * Renderiza uma página HTML estática de fallback para falhas catastróficas de SSR,
 * mantendo a identidade visual escura/botânica da ORLA sem depender de assets externos.
 */
export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <title>ORLA · Erro temporário</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#120701" />
    <style>
      body {
        font: 15px/1.6 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        background: radial-gradient(ellipse 82% 96% at 50% 50%, #4a2204 0%, #120701 100%);
        color: #f5efe6;
        display: grid;
        place-items: center;
        min-height: 100vh;
        margin: 0;
        padding: 1.5rem;
      }
      .card {
        max-width: 28rem;
        width: 100%;
        text-align: center;
        padding: 2.5rem 2rem;
        border-radius: 1.75rem;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.14);
        backdrop-filter: blur(20px);
      }
      .tag {
        font-size: 0.72rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        color: #ffb830;
        font-weight: 600;
        margin: 0 0 0.75rem;
      }
      h1 { font-size: 1.5rem; margin: 0 0 0.65rem; letter-spacing: -0.02em; }
      p { color: rgba(245, 239, 230, 0.8); margin: 0 0 1.75rem; }
      .actions { display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; }
      a, button {
        padding: 0.65rem 1.35rem;
        border-radius: 999px;
        font: inherit;
        font-weight: 600;
        cursor: pointer;
        text-decoration: none;
        border: 1px solid transparent;
      }
      .primary { background: #f5efe6; color: #14110f; }
      .secondary { background: transparent; color: #f5efe6; border-color: rgba(255, 255, 255, 0.25); }
    </style>
  </head>
  <body>
    <div class="card">
      <p class="tag">ORLA · Esdras Tech Solutions</p>
      <h1>Não foi possível carregar esta página</h1>
      <p>Ocorreu uma falha temporária no servidor. Tente recarregar ou retornar ao início.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Tentar novamente</button>
        <a class="secondary" href="/">Voltar ao início</a>
      </div>
    </div>
  </body>
</html>`;
}
