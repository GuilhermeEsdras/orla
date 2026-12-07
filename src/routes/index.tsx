import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { EMPRESA, IMG, MSG_REVENDA, SABORES, linkWhats, msgPedido } from "../sabores.js";

const TITULO = "ORLA · Refrigerante botânico zero açúcar";
const DESC =
  "ORLA é o refrigerante botânico zero açúcar feito com extrato natural de frutas brasileiras: Maracujá, Limão & Hortelã e Açaí. Experiência interativa 3D por Esdras Tech Solutions.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESC },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "ORLA · Esdras Tech Solutions" },
      { property: "og:image", content: "/og-cover.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITULO },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: "/og-cover.png" },
    ],
  }),
  component: Index,
});

function Marca() {
  return (
    <svg className="marca-simbolo" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M5 21a11 11 0 0 1 22 0" />
      <path d="M11 21a5 5 0 0 1 10 0" />
    </svg>
  );
}

function IconeAnel() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.8c3.4 0 6 2.5 6 6v6.4c0 3.5-2.6 6-6 6s-6-2.5-6-6V8.8c0-3.5 2.6-6 6-6z" />
      <ellipse cx="12" cy="15.2" rx="2.6" ry="3" />
      <circle cx="12" cy="7.6" r="1.3" />
    </svg>
  );
}

const NAV = [
  ["inicio", "Início"],
  ["sabores", "Sabores"],
  ["botanicos", "Botânicos"],
  ["onde", "Onde Encontrar"],
  ["sobre", "Sobre"],
] as const;

function Index() {
  useEffect(() => {
    let cancelado = false;
    let limpar: (() => void) | undefined;

    void import("../main.js").then(async (mod) => {
      const fn = await mod.iniciar();
      if (cancelado) {
        fn();
      } else {
        limpar = fn;
      }
    });

    return () => {
      cancelado = true;
      limpar?.();
    };
  }, []);

  const saborInicial = SABORES[0]!;
  const hrefPedidoInicial = linkWhats(msgPedido(saborInicial));
  const hrefRevenda = linkWhats(MSG_REVENDA);

  return (
    <div className="pagina">
      <a href="#sabores" id="pular" className="pular">
        Pular para os sabores
      </a>
      <div className="fundo" aria-hidden="true">
        <div className="fundo-brilho" />
        <div className="fundo-escuro" />
      </div>
      <div id="fundo-novo" className="fundo fundo-novo" aria-hidden="true" hidden>
        <div className="liq-bolhas" />
      </div>
      <div id="fundo-novo-linha" className="fundo-linha" aria-hidden="true" hidden>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div className="grao" aria-hidden="true" />

      <header id="topo" className="topo entra">
        <a href="/" className="marca" aria-label="ORLA, início">
          <Marca />
          <span>orla</span>
        </a>
        <button
          id="menu-btn"
          className="menu-btn vidro"
          aria-expanded="false"
          aria-controls="menu"
          aria-label="Abrir menu"
        >
          <span />
          <span />
        </button>
        <nav id="menu" className="menu vidro" aria-label="Principal">
          {NAV.map(([id, nome]) => (
            <a
              key={id}
              href={`#${id}`}
              data-nav={id}
              className={id === "inicio" ? "ativo" : undefined}
              aria-current={id === "inicio" ? "page" : undefined}
            >
              {nome}
            </a>
          ))}
        </nav>
        <a
          data-revenda
          className="revenda vidro"
          href={hrefRevenda}
          target="_blank"
          rel="noopener noreferrer"
        >
          Revendedores <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <div id="palco" className="palco">
          <div id="camada-folhas" className="camada camada-folhas" aria-hidden="true" />
          <div id="camada-fundo" className="camada camada-fundo" aria-hidden="true" />
          <div id="bolhas-tras" className="bolhas" aria-hidden="true" />
          <canvas
            id="lata"
            className="lata"
            tabIndex={0}
            aria-label="Lata de ORLA em 3D. Arraste ou use as setas para girar."
          />
          <img id="lata-foto" className="lata-foto" alt="Lata de ORLA Zero" hidden />
          <div id="camada-frente" className="camada camada-frente" aria-hidden="true" />
          <div id="bolhas-frente" className="bolhas bolhas-frente" aria-hidden="true" />
        </div>

        <section className="col-esq">
          <h1 className="titulo" data-livre>
            <span className="titulo-linha">
              <span>Zero</span>
            </span>
            <span className="titulo-linha">
              <span>açúcar.</span>
            </span>
          </h1>
          <p className="texto entra entra-seq" data-livre>
            Extrato natural de fruta brasileira, gaseificação fina e zero açúcar. Leveza botânica em
            cada gole.
          </p>
          <a
            id="cta"
            className="cta entra entra-seq"
            data-livre
            href={hrefPedidoInicial}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="cta-liq" aria-hidden="true">
              <svg className="cta-onda" viewBox="0 0 240 20" preserveAspectRatio="none">
                <path d="M0 10 Q 30 0 60 10 T 120 10 T 180 10 T 240 10 V20 H0z" />
              </svg>
              <span className="cta-bolhas" />
            </span>
            <span className="cta-icone">
              <IconeAnel />
            </span>
            <span className="cta-texto">Pedir agora</span>
            <span className="cta-seta" aria-hidden="true">
              ↗
            </span>
          </a>
          <div
            className="selo entra entra-seq"
            data-livre
            aria-label="Selo Botânico · Origem Brasil 2026"
            role="img"
          >
            <svg viewBox="0 0 120 120" className="selo-giro" aria-hidden="true">
              <defs>
                <path id="selo-circ" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
              </defs>
              <text>
                <textPath href="#selo-circ" textLength="272" lengthAdjust="spacing">
                  SELO BOTÂNICO · ORIGEM BRASIL 2026 ·
                </textPath>
              </text>
            </svg>
            <svg viewBox="0 0 24 24" className="selo-estrela" aria-hidden="true">
              <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
            </svg>
          </div>
        </section>

        <section className="col-dir">
          <div id="sabores" className="sabores entra entra-seq" data-livre>
            <p className="rotulinho" id="sabores-rot">
              ESCOLHA O SABOR
            </p>
            <div id="seletor" className="seletor" role="radiogroup" aria-labelledby="sabores-rot">
              {SABORES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  className={`op${i === 0 ? " ativa" : ""}`}
                  role="radio"
                  aria-checked={i === 0}
                  tabIndex={i === 0 ? 0 : -1}
                  data-i={i}
                  style={
                    { "--cor": s.contorno, "--fase": `${-i * 1.6}s` } as Record<string, string>
                  }
                >
                  <span className="op-halo" aria-hidden="true" />
                  <span className="op-vidro">
                    <img className="op-fruta" src={IMG[s.bolha]} alt="" />
                    <span className="op-brilho" aria-hidden="true" />
                  </span>
                  <span className="op-nome">{s.nome}</span>
                </button>
              ))}
            </div>
            <div className="destaque" aria-live="polite">
              <span className="destaque-linha" />
              <p id="d-num" className="destaque-num">
                <b>01</b> / 03
              </p>
              <p id="d-nome" className="destaque-nome">
                {saborInicial.nome}
              </p>
              <p id="d-preco" className="destaque-preco">
                {saborInicial.preco} · lata 350 ml
              </p>
            </div>
          </div>
          <h2 className="origem" data-livre>
            <span className="origem-linha">
              <span>Origem</span>
            </span>
            <span className="origem-linha">
              <span>do Brasil.</span>
            </span>
          </h2>
        </section>
      </main>

      <footer id="rodape" className="rodape entra" data-livre>
        © 2026 Orla Bebidas Botânicas · Experiência digital por{" "}
        <a href={EMPRESA.site} target="_blank" rel="noopener noreferrer">
          {EMPRESA.nome}
        </a>
      </footer>

      <div id="painel-fundo" className="painel-fundo" hidden />

      <div
        id="painel-botanicos"
        className="painel vidro"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pb-t"
        hidden
      >
        <button className="painel-fechar" aria-label="Fechar">
          ✕
        </button>
        <p className="painel-tag painel-anima">Botânicos</p>
        <h2 id="pb-t" className="painel-titulo painel-anima">
          Extrato real. Zero artifício.
        </h2>
        <p className="painel-sub painel-anima">
          Cada lata de ORLA combina infusão a frio de frutas brasileiras com água gaseificada de
          perlage fina. Sem açúcar, sem corantes artificiais e sem conservantes.
        </p>
        <div className="painel-cards">
          <div className="painel-card painel-anima">
            <h3>0 kcal · Zero Açúcar</h3>
            <p>Adoçado na medida certa com estévia de alta pureza, sem residual amargo.</p>
          </div>
          <div className="painel-card painel-anima">
            <h3>Infusão Botânica</h3>
            <p>
              Extratos naturais de maracujá-azedo, limão-taiti com hortelã fresca e açaí da
              Amazônia.
            </p>
          </div>
          <div className="painel-card painel-anima">
            <h3>Gaseificação Fina</h3>
            <p>
              Bolhas menores e mais persistentes, pensadas para realçar o aroma da fruta bem gelada.
            </p>
          </div>
        </div>
        <p className="painel-nota painel-anima">
          Não contém glúten · Vegano · Lata 100% reciclável (350 ml).
        </p>
      </div>

      <div
        id="painel-onde"
        className="painel vidro"
        role="dialog"
        aria-modal="true"
        aria-labelledby="po-t"
        hidden
      >
        <button className="painel-fechar" aria-label="Fechar">
          ✕
        </button>
        <p className="painel-tag painel-anima">Onde Encontrar</p>
        <h2 id="po-t" className="painel-titulo painel-anima">
          Gelada perto de você.
        </h2>
        <p className="painel-sub painel-anima">
          A ORLA está presente em empórios selecionados, cafés especiais, restaurantes e mercados
          gourmet nas principais capitais.
        </p>
        <dl className="painel-lista">
          <div className="painel-anima">
            <dt>Nordeste</dt>
            <dd>João Pessoa (sede), Recife, Natal, Fortaleza e Salvador.</dd>
          </div>
          <div className="painel-anima">
            <dt>Sudeste e Sul</dt>
            <dd>São Paulo, Rio de Janeiro, Belo Horizonte, Curitiba e Florianópolis.</dd>
          </div>
          <div className="painel-anima">
            <dt>Delivery Direto</dt>
            <dd>
              Caixa mista ou sabor único (packs com 6 e 12 unidades) com entrega expressa via
              WhatsApp comercial.
            </dd>
          </div>
        </dl>
        <a
          data-revenda
          className="painel-cta painel-anima"
          href={hrefRevenda}
          target="_blank"
          rel="noopener noreferrer"
        >
          Quero revender ORLA ↗
        </a>
      </div>

      <div
        id="painel-sobre"
        className="painel vidro"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ps-t"
        hidden
      >
        <button className="painel-fechar" aria-label="Fechar">
          ✕
        </button>
        <p className="painel-tag painel-anima">Sobre</p>
        <h2 id="ps-t" className="painel-titulo painel-anima">
          Nascida na costa, feita para o Brasil inteiro.
        </h2>
        <p className="painel-sub painel-anima">
          Fundada em João Pessoa (PB), a <strong>Orla Bebidas Botânicas</strong> nasceu da vontade
          de criar um refrigerante que respeitasse o paladar brasileiro sem recorrer ao excesso de
          açúcar ou aromatizantes sintéticos. Esta experiência interativa em WebGL e motion design
          faz parte da vitrine técnica da{" "}
          <a href={EMPRESA.site} target="_blank" rel="noopener noreferrer">
            <strong>{EMPRESA.nome}</strong>
          </a>
          .
        </p>
        <div className="painel-inst painel-anima">
          <span>{EMPRESA.nome}</span>
          <span>{EMPRESA.cidade}</span>
          <a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a>
          <a href={EMPRESA.lab} target="_blank" rel="noopener noreferrer">
            lab.esdras.tech ↗
          </a>
          <a href={EMPRESA.instagram} target="_blank" rel="noopener noreferrer">
            {EMPRESA.instagramHandle}
          </a>
          <a href={EMPRESA.github} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>
    </div>
  );
}
