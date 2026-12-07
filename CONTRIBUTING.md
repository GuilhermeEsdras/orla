# Contribuindo com o ORLA

Obrigado pelo interesse em contribuir com o **ORLA**, projeto Open Source mantido pela [Esdras Tech Solutions](https://esdras.tech).

## Pré-requisitos

- [Bun](https://bun.sh) v1.2+ (gerenciador de pacotes e executor de scripts)
- Node.js v22+

## Preparando o ambiente local

```bash
git clone https://github.com/GuilhermeEsdras/orla.git
cd orla
bun install --frozen-lockfile
bun run dev
```

A aplicação estará disponível em `http://localhost:3000`.

## Fluxo de contribuição

1. Crie uma branch descritiva a partir de `main` usando prefixos semânticos:
   - `feat/<assunto>` para novas funcionalidades
   - `fix/<assunto>` para correções de bugs
   - `refactor/<assunto>` para melhorias estruturais sem mudança de comportamento
   - `docs/<assunto>` para documentação
   - `chore/<assunto>` para manutenção de build, CI ou dependências
2. Escreva commits seguindo [Conventional Commits](https://www.conventionalcommits.org/).
3. Mantenha os módulos de movimento e 3D (`src/main.js`, `src/lata.js`, `src/rotulo.js`, `src/frutas.js`, `src/bolhas.js`) independentes de framework e com limpeza completa de recursos (`destruir()`).
4. Preserve o atributo `data-livre` nos blocos de texto/UI que não podem ser sobrepostos pela lata 3D ou pelas frutas em primeiro plano.
5. Antes de abrir o Pull Request, valide todos os gates de qualidade:

```bash
bun run check
```

Esse comando executa verificação de tipos (`tsc`), linting (`eslint`), checagem de formatação (`prettier`), suíte de testes (`vitest`) e build de produção (`vite build`).

## Pull Requests

Ao abrir um PR, descreva claramente:

- O problema resolvido ou melhoria proposta;
- Como validar visualmente ou via testes automatizados;
- Capturas de tela ou vídeos curtos quando houver mudanças visuais ou de animação.

## Contato

Dúvidas ou sugestões? Fale conosco em [contato@esdras.tech](mailto:contato@esdras.tech) ou abra uma [issue](https://github.com/GuilhermeEsdras/orla/issues).
