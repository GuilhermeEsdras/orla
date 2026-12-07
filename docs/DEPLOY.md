# Guia de Build e Deploy — ORLA

O **ORLA** utiliza **TanStack Start + Vite 8 + Nitro** e está pronto para deploy imediato na **Vercel** (região `gru1` — São Paulo) com SSR nativo e cache imutável para assets estáticos.

---

## 1. Build local e pré-visualização

```bash
# Instalar dependências com lockfile travado
bun install --frozen-lockfile

# Validar todos os gates (tipos, lint, formatação, testes e build)
bun run check

# Pré-visualizar o build de produção localmente
bun run preview
```

O build gera:

- `.output/public/` — ativos estáticos otimizados (fontes `.woff2`, 33 imagens `.webp` com hash, CSS e chunks JS com code-splitting).
- `.output/server/` — servidor SSR empacotado pelo Nitro.

---

## 2. Deploy na Vercel

O arquivo [`vercel.json`](../vercel.json) na raiz já configura:

| Propriedade      | Valor                           | Motivo                                                                                                        |
| :--------------- | :------------------------------ | :------------------------------------------------------------------------------------------------------------ |
| `framework`      | `tanstack-start`                | Detecção nativa do ciclo de vida TanStack Start + Nitro                                                       |
| `installCommand` | `bun install --frozen-lockfile` | Instalação determinística e rápida com Bun                                                                    |
| `buildCommand`   | `bun run build`                 | Compila cliente, SSR e saída Build Output API v3                                                              |
| `regions`        | `["gru1"]`                      | Execução em São Paulo para baixa latência no Brasil                                                           |
| `headers`        | Segurança + cache imutável      | `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` e `max-age=31536000, immutable` em `/assets/*` |

### Via Vercel CLI

```bash
# 1. Autenticar na sua conta Vercel (apenas na primeira vez)
npx vercel login

# 2. Vincular ou criar o projeto na Vercel
npx vercel link

# 3. Deploy de produção
npx vercel --prod
```

### Via integração GitHub ↔ Vercel (recomendado)

1. Acesse [vercel.com/new](https://vercel.com/new) e importe o repositório `GuilhermeEsdras/orla`.
2. A Vercel detectará automaticamente `vercel.json` e o framework TanStack Start.
3. Nenhuma variável de ambiente obrigatória é necessária para execução em produção.
4. Clique em **Deploy**.

---

## 3. Integração opcional com `lab.esdras.tech`

Assim como outros projetos de vitrine da Esdras Tech Solutions (ex.: Ledgerly e Waitless), o ORLA pode ser acessado diretamente no seu domínio dedicado da Vercel (`https://orla-esdras.vercel.app` ou domínio customizado `orla.esdras.tech`) ou publicado como destaque no portal [lab.esdras.tech](https://lab.esdras.tech).

---

## 4. Checklist pós-deploy

- [ ] A página inicial (`/`) carrega via SSR com status `200` e exibe o título **Zero açúcar.** imediatamente.
- [ ] A lata 3D WebGL renderiza com os 3 rótulos (`Maracujá`, `Limão & Hortelã`, `Açaí`) e responde ao arraste e às teclas `1`, `2`, `3`.
- [ ] Os botões **Pedir agora** e **Revendedores** apontam para o WhatsApp oficial da Esdras Tech Solutions.
- [ ] Os painéis **Botânicos**, **Onde Encontrar** e **Sobre** abrem com animação suave e fecham com `Escape`.
- [ ] A imagem Open Graph `/og-cover.png` responde com status `200`.
- [ ] Os headers de segurança e `Cache-Control` estão presentes nas respostas HTTP.
