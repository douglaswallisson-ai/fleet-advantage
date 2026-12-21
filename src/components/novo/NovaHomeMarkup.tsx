/* Gerado a partir do protótipo (prototipo-novo-site/index.html). A interatividade fica em nova-home-behaviors.ts. */
import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { CONTACT, especialistaHref } from "@/lib/site-config";

const WHATSAPP_HREF = especialistaHref();
const EMAIL_HREF = `mailto:${CONTACT.email}`;

export function NovaHomeMarkup() {
  return (
    <>
      <div id="prog"></div>
      {/* ============ NAV ============ */}
      <nav id="nav">
        <div className="nav-in">
          <a className="logo" href="#">
            <span className="orb">
              <svg viewBox="0 0 200 200">
                <defs>
                  <linearGradient
                    id="g1"
                    gradientUnits="userSpaceOnUse"
                    x1="18"
                    y1="18"
                    x2="182"
                    y2="182"
                  >
                    <stop offset="0%" stopColor="#5db6dd" />
                    <stop offset="50%" stopColor="#2651a6" />
                    <stop offset="100%" stopColor="#3f9fd0" />
                  </linearGradient>
                </defs>
                <g className="orb-ring">
                  <path
                    d="M 145.56 173.92 A 86 86 0 0 1 19.21 83.54"
                    fill="none"
                    stroke="url(#g1)"
                    strokeWidth="13"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 30.42 49.46 A 86 86 0 0 1 131.09 20.19"
                    fill="none"
                    stroke="url(#g1)"
                    strokeWidth="13"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 152.95 32.37 A 86 86 0 0 1 177.26 60.48"
                    fill="none"
                    stroke="#7fbf50"
                    strokeWidth="13"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 185.48 90.72 A 86 86 0 0 1 183.90 118.84"
                    fill="none"
                    stroke="#7fbf50"
                    strokeWidth="13"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 171.30 143.42 A 86 86 0 0 1 157.14 162.80"
                    fill="none"
                    stroke="#7fbf50"
                    strokeWidth="13"
                    strokeLinecap="round"
                  />
                </g>
              </svg>
              <img src="/novo/img/ss-orb.png" alt="" />
            </span>
            <b>Telemática</b>
          </a>
          <div className="nav-links" id="navLinks">
            <a href="#plataforma">Plataforma</a>
            <a href="#resultados">Resultados</a>
            <a href="#modulos">Módulos</a>
            <a href="#ia">IA</a>
            <a href="#video">Videotelemetria</a>
            <a href="#planos">Planos</a>
          </div>
          <a href="#contato" className="btn btn-green nav-cta">
            Fale com a gente
          </a>
          <button className="burger" id="burger" aria-label="Menu">
            ☰
          </button>
        </div>
      </nav>
      {/* ============ HERO ============ */}
      <div className="hero-frame">
        <header className="hero" id="hero">
          {/* Cada slide aceita uma imagem OU um vídeo. Para vídeo, troque o <img> por: <video src="video/arquivo.mp4" poster="img/capa.jpg" muted playsinline preload="metadata"></video> O slide de vídeo dura o tempo do próprio vídeo; o de imagem dura 6,5 s. */}
          <div className="hs-slide on" data-label="Mobilidade">
            <video
              src="/novo/video/hero-principal.mp4"
              poster="/novo/img/hero-principal-capa.jpg"
              muted
              playsInline
              preload="auto"
            ></video>
            <div className="hs-copy">
              <svg
                className="hs-ic"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="1.4"
              >
                <path d="M3 12h3l2.5-6 4 13 3-9 2 2H21" />
              </svg>
              <h1>
                Transformando dados
                <br />
                <b>em decisão</b>
              </h1>
              <a className="hs-btn" href="#plataforma">
                Conhecer a plataforma{" "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
          <div className="hs-slide" data-label="Segurança">
            <img
              src="/novo/img/familia.jpg"
              alt="Motorista abraçando a família ao chegar em casa"
            />
            <div className="hs-copy">
              <svg
                className="hs-ic"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="1.4"
              >
                <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />
                <path d="M8.5 12l2.5 2.5 4.5-5" />
              </svg>
              <h1>
                O destino de toda viagem
                <br />
                <b>é voltar para casa</b>
              </h1>
              <a className="hs-btn" href="#video">
                Conhecer a videotelemetria{" "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
          <div className="hs-slide" data-label="A estrada">
            <img
              src="/novo/img/onibus-particulas.jpg"
              alt="Ônibus em movimento envolto por um fluxo de dados"
            />
            <div className="hs-copy">
              <svg
                className="hs-ic"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="1.4"
              >
                <path d="M3 12h3l2.5-6 4 13 3-9 2 2H21" />
              </svg>
              <h1>
                Cada quilômetro rodado
                <br />
                <b>vira informação</b>
              </h1>
              <a className="hs-btn" href="#can">
                Ver os dados lidos{" "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
          <div className="hs-slide" data-label="A operação">
            <img src="/novo/img/ops-advisor2.jpg" alt="Central de operações monitorando a frota" />
            <div className="hs-copy">
              <svg
                className="hs-ic"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="1.4"
              >
                <rect x="3" y="4" width="18" height="12" />
                <path d="M8 20h8M12 16v4" />
              </svg>
              <h1>
                Decisão em tempo real,
                <br />
                <b>24 horas por dia</b>
              </h1>
              <a className="hs-btn" href="#plataforma">
                Conhecer a plataforma{" "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
          <div className="hs-slide" data-label="O motorista">
            <img src="/novo/img/app-motorista.jpg" alt="Motorista usando o aplicativo" />
            <div className="hs-copy">
              <svg
                className="hs-ic"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="1.4"
              >
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 20c1-4 3.8-6 7-6s6 2 7 6" />
              </svg>
              <h1>
                O motorista
                <br />
                <b>no centro da operação</b>
              </h1>
              <a className="hs-btn" href="#app">
                Conhecer o app{" "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
          <div className="hs-bars" id="hsBars"></div>
        </header>
      </div>
      {/* ============ NÚMEROS (contadores) ============ */}
      <div className="stats">
        <div className="wrap">
          <div className="stat rv">
            <b>
              <span className="count" data-to="12">
                0
              </span>{" "}
              <i>anos</i>
            </b>
            <span>de SS Telemática no mercado</span>
          </div>
          <div className="stat rv">
            <b>
              <span className="count" data-to="60">
                0
              </span>{" "}
              <i>países</i>
            </b>
            <span>em que o grupo Modaxo atua</span>
          </div>
          <div className="stat rv">
            <b>
              <span className="count" data-to="250">
                0
              </span>
              <i>+</i>
            </b>
            <span>empresas no grupo, referência global em mobilidade</span>
          </div>
          <div className="stat rv">
            <b>
              +
              <span className="count" data-to="100">
                0
              </span>{" "}
              <i>dados</i>
            </b>
            <span>lidos direto da rede CAN do veículo</span>
          </div>
        </div>
      </div>
      {/* ============ SEGMENTOS ============ */}
      <section id="segmentos">
        <div className="wrap">
          <div className="center sg2-head rv">
            <span className="kicker">Segmentos</span>
            <h2 className="sg2-title">
              Uma plataforma,
              <br />
              <b>três operações</b>
            </h2>
            <p className="sg2-sub">
              Do ônibus que cruza a cidade ao caminhão que cruza o país, a mesma telemetria lida
              direto do veículo.
            </p>
          </div>
          <div className="sg2-fan rv" id="sgFan">
            <article
              className="sg2-card"
              data-pos="l"
              tabIndex={0}
              aria-label="Transporte de carga"
            >
              <img
                src="/novo/img/seg-carga.jpg"
                alt="Caminhão com carreta identificada com a marca SS Telemática"
                style={{ objectPosition: "60% 50%" }}
              />
              <div className="sg2-txt">
                <span className="sg2-n">02 · Carga</span>
                <h3>Transporte de carga</h3>
              </div>
            </article>
            <article className="sg2-card" data-pos="c" tabIndex={0} aria-label="Transporte urbano">
              <img
                src="/novo/img/seg-urbano.jpg"
                alt="Ônibus urbano com a marca SS Telemática"
                style={{ objectPosition: "50% 50%" }}
              />
              <div className="sg2-txt">
                <span className="sg2-n">01 · Urbano</span>
                <h3>Transporte urbano</h3>
              </div>
            </article>
            <article className="sg2-card" data-pos="r" tabIndex={0} aria-label="Fretamento">
              <img
                src="/novo/img/seg-fretamento.jpg"
                alt="Ônibus rodoviário de fretamento ao entardecer"
                style={{ objectPosition: "55% 50%" }}
              />
              <div className="sg2-txt">
                <span className="sg2-n">03 · Fretamento</span>
                <h3>Fretamento</h3>
              </div>
            </article>
          </div>
          <div className="sg2-info" aria-live="polite">
            <div className="sg2-panel">
              <p>
                Do pátio à entrega: rota planejada com a GR, combustível cruzado com a telemetria,
                pneus e multas no mesmo painel.
              </p>
              <div className="sg2-chips">
                <span>Roteirização e GR</span>
                <span>Combustível</span>
                <span>Pneus</span>
              </div>
            </div>
            <div className="sg2-panel on">
              <p>
                Cada linha sob controle: condução por motorista, consumo, jornada e Euro 6, com a
                cidade inteira na tela da operação.
              </p>
              <div className="sg2-chips">
                <span>Condução</span>
                <span>Jornada</span>
                <span>Euro 6 · DPF</span>
              </div>
            </div>
            <div className="sg2-panel">
              <p>
                Viagens com rota aprovada, pausas da Lei do Motorista respeitadas e videotelemetria
                cuidando de quem está a bordo.
              </p>
              <div className="sg2-chips">
                <span>Rota</span>
                <span>Lei do Motorista</span>
                <span>Videotelemetria</span>
              </div>
            </div>
          </div>
          <div className="sg2-tabs rv" role="tablist" aria-label="Escolher segmento">
            <button type="button" data-go="0">
              Carga
            </button>
            <button type="button" data-go="1" className="on">
              Urbano
            </button>
            <button type="button" data-go="2">
              Fretamento
            </button>
          </div>
        </div>
      </section>
      {/* ============ RESULTADOS ============ */}
      <section className="dark dark-neural" id="resultados">
        <div className="wrap">
          <div className="res-top">
            <div className="rv">
              <span className="kicker">Prova de resultado</span>
              <div className="big-money">
                R$ 1,04M
                <small>de economia estimada por ano</small>
              </div>
              <p className="lead" style={{ margin: "26px 0 0" }}>
                Estimativa a partir de estudo do Instituto de Transporte e Logística (ITL) com 12
                empresas, 66% delas com frota de 11 a 50 veículos.
              </p>
            </div>
            <div className="res-pulse rv">
              <canvas
                id="pulse"
                role="img"
                aria-label="Gráfico animado: o custo de combustível cai até 8% e as partículas formam as barras dos indicadores medidos no estudo ITL"
              ></canvas>
            </div>
          </div>
          <div className="res-grid">
            <div className="res rv" style={{ "--w": "66%" } as CSSProperties}>
              <b>−66%</b>
              <h4>Acidentes com danos materiais</h4>
              <span>de 6 para 2 por mês</span>
              <div className="bar">
                <i></i>
              </div>
            </div>
            <div className="res rv" style={{ "--w": "100%" } as CSSProperties}>
              <b>−100%</b>
              <h4>Acidentes com vítimas</h4>
              <span>de 2 para 0 por mês</span>
              <div className="bar">
                <i></i>
              </div>
            </div>
            <div className="res rv" style={{ "--w": "50%" } as CSSProperties}>
              <b>−50%</b>
              <h4>Frenagens bruscas</h4>
              <span>de 126 para 63 por mês</span>
              <div className="bar">
                <i></i>
              </div>
            </div>
            <div className="res rv" style={{ "--w": "84%" } as CSSProperties}>
              <b>−84%</b>
              <h4>Excessos de velocidade</h4>
              <span>de 331 para 53 por mês</span>
              <div className="bar">
                <i></i>
              </div>
            </div>
            <div className="res rv" style={{ "--w": "69%" } as CSSProperties}>
              <b>−69%</b>
              <h4>Motoristas reincidentes</h4>
              <span>de 16 para 5 por mês</span>
              <div className="bar">
                <i></i>
              </div>
            </div>
          </div>
          <p className="fonte rv">
            Pesquisa:{" "}
            <a
              href="https://repositorio.itl.org.br/jspui/handle/123456789/566"
              target="_blank"
              rel="noopener"
            >
              repositorio.itl.org.br
            </a>
          </p>
        </div>
      </section>
      {/* ============ PLATAFORMA ============ */}
      <section id="plataforma">
        <div className="wrap">
          <div className="split">
            <div className="rv">
              <span className="kicker">A plataforma</span>
              <h2 className="h2">
                Uma plataforma,
                <br />
                <b>toda a operação</b>
              </h2>
              <p className="lead">
                Do rastreamento ao painel gerencial: tudo integrado, no navegador e no celular.
              </p>
              <ul className="check-list">
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>
                    <b>Integra todas as soluções</b> — telemetria, vídeo, manutenção e multas em um
                    só lugar.
                  </span>
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>
                    <b>Rastreamento, cercas e histórico</b> de cada veículo.
                  </span>
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>
                    <b>Ranking de motoristas</b> com nota de condução.
                  </span>
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>
                    <b>Dashboards e relatórios</b> para análise estratégica em tempo real.
                  </span>
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>
                    <b>Urbano e fretamento</b>, com linhas, rotas e configuração dos equipamentos.
                  </span>
                </li>
              </ul>
            </div>
            <div className="rv">
              <div className="img-frame">
                <img src="/novo/img/plataforma.webp" alt="Telas da plataforma SS" />
              </div>
            </div>
          </div>
          <div className="grid cols-2" style={{ marginTop: "56px" }}>
            <div className="card pc rv">
              <div className="pc-img">
                <img
                  src="/novo/img/pc-cco.jpg"
                  alt="Central de operações com o Painel CCO nas telas"
                  loading="lazy"
                  style={{ objectPosition: "50% 50%" }}
                />
              </div>
              <div className="pc-body">
                <span className="num">01</span>
                <h3>Painel CCO</h3>
                <p>
                  A operação inteira em uma tela, com os veículos no mapa por situação e alertas
                  críticos em tempo real.
                </p>
              </div>
            </div>
            <div className="card pc rv">
              <div className="pc-img">
                <img
                  src="/novo/img/pc-sinotico.jpg"
                  alt="Ônibus urbano identificado com a marca SS Telemática"
                  loading="lazy"
                  style={{ objectPosition: "50% 50%" }}
                />
              </div>
              <div className="pc-body">
                <span className="num">02</span>
                <h3>Sinótico urbano</h3>
                <p>
                  A linha desenhada, com a posição de cada veículo na ida e na volta — e quem saiu
                  do itinerário.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ============ REDE CAN ============ */}
      <section className="sec-canvas" id="can">
        <div className="wrap">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "end",
              gap: "32px",
              flexWrap: "wrap",
              marginBottom: "44px",
            }}
          >
            <div className="rv">
              <span className="kicker">O que lemos do veículo</span>
              <h2 className="h2">
                Direto da rede CAN
                <br />
                <b>do veículo</b>
              </h2>
              <p className="lead">
                A rede CAN é o “cabo de dados” que liga os computadores do veículo. É dela que saem
                as informações do motor — sem estimativa, sem digitação.
              </p>
            </div>
            <div className="rv" style={{ textAlign: "right" }}>
              <span className="can-badge">
                +
                <span className="count" data-to="100">
                  0
                </span>
              </span>
              <br />
              <span style={{ color: "var(--muted)", fontSize: "14px" }}>
                informações lidas do veículo —
                <br />
                abaixo, as 24 principais em quatro grupos
              </span>
            </div>
          </div>
          <div className="grid cols-4">
            <div className="can-group rv">
              <h4>
                <span className="dot" style={{ background: "var(--navy)" }}></span>
                Motor
              </h4>
              <ul>
                <li>RPM</li>
                <li>Torque</li>
                <li>Carga do motor</li>
                <li>Pressão do turbo</li>
                <li>Horímetro</li>
                <li>Códigos DTC</li>
              </ul>
            </div>
            <div className="can-group rv">
              <h4>
                <span className="dot"></span>
                Condução
              </h4>
              <ul>
                <li>Velocidade</li>
                <li>Marcha</li>
                <li>Modo de câmbio</li>
                <li>Posição do acelerador</li>
                <li>Pedal do freio</li>
                <li>Pedal da embreagem</li>
              </ul>
            </div>
            <div className="can-group rv">
              <h4>
                <span className="dot" style={{ background: "var(--blue)" }}></span>
                Fluidos
              </h4>
              <ul>
                <li>Nível do tanque</li>
                <li>Faixa de consumo</li>
                <li>Arla</li>
                <li>Pressão de óleo</li>
                <li>Nível de óleo</li>
                <li>Líquido de arrefecimento</li>
              </ul>
            </div>
            <div className="can-group rv">
              <h4>
                <span className="dot" style={{ background: "var(--sky-soft)" }}></span>
                Veículo
              </h4>
              <ul>
                <li>Pressão pneumática</li>
                <li>Freio de estacionamento</li>
                <li>Acionamento dos faróis</li>
                <li>Limpador</li>
                <li>Altitude</li>
                <li>Sensor de produção</li>
              </ul>
            </div>
          </div>
          <div className="center" style={{ margin: "72px 0 40px" }}>
            <span className="kicker">Eventos</span>
            <h2 className="h2">
              O dado vira alerta
              <br />
              <b>em três frentes</b>
            </h2>
          </div>
          <div className="frentes-open">
            <div className="fo rv">
              <b>
                <span id="cnt-m" className="count" data-to="38">
                  0
                </span>{" "}
                <i>manutenção</i>
              </b>
              <span className="fo-desc">alertas hoje — o veículo avisa antes de quebrar</span>
              <span className="fo-ev">
                Tensão da bateria · Sinal D+ · Temperatura de arrefecimento · Óleo do motor ·
                Sistema pneumático · Ar de admissão
              </span>
              <span className="fo-tip">
                <span className="fo-tip-head">
                  <i></i>
                  <b>Alerta · Manutenção</b>
                  <span>há 2 min</span>
                </span>
                <span className="fo-tip-veic">Caminhão MZK-4D21 · Frota 118</span>
                <span className="fo-tip-txt">
                  Tensão da bateria em 23,4 V — abaixo do mínimo de 24 V. Manutenção notificada
                  antes da falha.
                </span>
              </span>
            </div>
            <div className="fo rv">
              <b>
                <span id="cnt-c" className="count" data-to="117">
                  0
                </span>{" "}
                <i>consumo</i>
              </b>
              <span className="fo-desc">alertas hoje — o desperdício aparece no evento</span>
              <span className="fo-ev">
                Nível do Arla · Nível do combustível · Faixas de condução · Uso indevido do
                acelerador · Marcha lenta excessiva · Inércia e eco-roll
              </span>
              <span className="fo-tip">
                <span className="fo-tip-head">
                  <i></i>
                  <b>Alerta · Consumo</b>
                  <span>há 9 min</span>
                </span>
                <span className="fo-tip-veic">Carreta RTS-7B55 · Rota 402</span>
                <span className="fo-tip-txt">
                  Marcha lenta excessiva: 18 min com o motor ligado e veículo parado. Evento
                  registrado no perfil do motorista.
                </span>
              </span>
            </div>
            <div className="fo rv">
              <b>
                <span id="cnt-s" className="count" data-to="74">
                  0
                </span>{" "}
                <i>segurança</i>
              </b>
              <span className="fo-desc">alertas hoje — o risco é avisado na hora</span>
              <span className="fo-ev">
                Excesso de velocidade · Curva brusca · Aceleração brusca · Frenagem brusca ·
                Banguela · Faixa vermelha · Excesso de rotação
              </span>
              <span className="fo-tip">
                <span className="fo-tip-head">
                  <i></i>
                  <b>Alerta · Segurança</b>
                  <span>agora</span>
                </span>
                <span className="fo-tip-veic">Ônibus QNF-2C19 · Linha 85</span>
                <span className="fo-tip-txt">
                  Excesso de velocidade: 94 km/h em trecho de 80 km/h. Gestor avisado em tempo real
                  e motorista orientado.
                </span>
              </span>
            </div>
          </div>
          <div className="center" style={{ margin: "72px 0 40px" }}>
            <span className="kicker">Inteligências embarcadas</span>
            <h2 className="h2">
              A análise começa
              <br />
              <b>dentro do veículo</b>
            </h2>
            <p className="lead">
              Nosso algoritmo processa os dados lidos da rede do veículo e os transforma em análises
              — ainda a bordo.
            </p>
          </div>
          <div className="hl">
            <div className="rv">
              <span className="num">01</span>
              <h3>Controle da faixa de condução</h3>
            </div>
            <div className="rv">
              <span className="num">02</span>
              <h3>Estatísticas de viagem</h3>
            </div>
            <div className="rv">
              <span className="num">03</span>
              <h3>Identificação do condutor</h3>
            </div>
            <div className="rv">
              <span className="num">04</span>
              <h3>Controle de excessos e atuação tardia</h3>
            </div>
            <div className="rv">
              <span className="num">05</span>
              <h3>Instrutor virtual</h3>
            </div>
            <div className="rv">
              <span className="num">06</span>
              <h3>Combustível</h3>
            </div>
          </div>
        </div>
      </section>
      {/* ============ MÓDULOS ============ */}
      <section id="modulos">
        <div className="mx-wrap">
          <div className="mx-head rv">
            <span className="kicker">Módulos</span>
            <span className="mx-mono">12 módulos · uma plataforma</span>
          </div>
          <div className="mx-stage">
            <h2 className="mx-big">Tudo em um lugar só</h2>
            <div className="mx-grid">
              <div className="mx up rv" style={{ "--i": "0" } as CSSProperties} tabIndex={0}>
                <img
                  src="/novo/img/mod-motoristas.jpg"
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: "58% 50%" }}
                />
                <div className="mx-txt">
                  <span className="mx-n">01</span>
                  <h3>Motoristas</h3>
                  <div className="mx-desc">
                    <div>
                      <p>
                        Nota e ranking de condução, vencimento da CNH e do exame toxicológico, tudo
                        em um só lugar.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mx up rv" style={{ "--i": "1" } as CSSProperties} tabIndex={0}>
                <img
                  src="/novo/img/mod-premiacao.jpg"
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: "30% 50%" }}
                />
                <div className="mx-txt">
                  <span className="mx-n">02</span>
                  <h3>Premiação de motoristas</h3>
                  <div className="mx-desc">
                    <div>
                      <p>
                        Quem dirige melhor ganha mais: nota padronizada por rota, ranking, pódio e
                        extrato por ciclo.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mx up rv" style={{ "--i": "2" } as CSSProperties} tabIndex={0}>
                <img
                  src="/novo/img/mod-jornada.jpg"
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: "66% 50%" }}
                />
                <div className="mx-txt">
                  <span className="mx-n">03</span>
                  <h3>Jornada e ponto</h3>
                  <div className="mx-desc">
                    <div>
                      <p>
                        Escala e Lei do Motorista conferidas dia a dia, com ponto digital por
                        reconhecimento facial.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mx up rv" style={{ "--i": "3" } as CSSProperties} tabIndex={0}>
                <img
                  src="/novo/img/mod-multas.jpg"
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: "40% 50%" }}
                />
                <div className="mx-txt">
                  <span className="mx-n">04</span>
                  <h3>Multas</h3>
                  <div className="mx-desc">
                    <div>
                      <p>
                        Do aviso ao recurso: infrações do país todo, condutor identificado pela
                        telemetria e pagamento por Pix.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mx up rv" style={{ "--i": "4" } as CSSProperties} tabIndex={0}>
                <img
                  src="/novo/img/mod-combustivel.jpg"
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: "86% 50%" }}
                />
                <div className="mx-txt">
                  <span className="mx-n">05</span>
                  <h3>Gestão de combustível</h3>
                  <div className="mx-desc">
                    <div>
                      <p>
                        Cada abastecimento cruzado com a telemetria: furto, bomba oscilando,
                        odômetro errado e custo por km.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mx up rv" style={{ "--i": "5" } as CSSProperties} tabIndex={0}>
                <img
                  src="/novo/img/mod-manutencao.jpg"
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: "20% 50%" }}
                />
                <div className="mx-txt">
                  <span className="mx-n">06</span>
                  <h3>Painel de manutenção</h3>
                  <div className="mx-desc">
                    <div>
                      <p>
                        Saiba antes de quebrar: cada veículo em uma etapa, de preditiva a liberado,
                        com prazo e custo previsto.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mx rv" style={{ "--i": "6" } as CSSProperties} tabIndex={0}>
                <img
                  src="/novo/img/mod-dtc.jpg"
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: "28% 50%" }}
                />
                <div className="mx-txt">
                  <span className="mx-n">07</span>
                  <h3>Diagnóstico preditivo (DTC)</h3>
                  <div className="mx-desc">
                    <div>
                      <p>
                        +140 mil códigos de falha lidos direto das ECUs. O padrão que se repete vira
                        recomendação.
                      </p>
                      <span className="mx-tag">Exclusividade SS</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mx rv" style={{ "--i": "7" } as CSSProperties} tabIndex={0}>
                <img
                  src="/novo/img/mod-pneus.jpg"
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: "60% 50%" }}
                />
                <div className="mx-txt">
                  <span className="mx-n">08</span>
                  <h3>Módulo de pneus</h3>
                  <div className="mx-desc">
                    <div>
                      <p>
                        A vida de cada pneu, sem sensor: montagem, rodagem, ocorrências e recapagem,
                        com o km do veículo.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mx rv" style={{ "--i": "8" } as CSSProperties} tabIndex={0}>
                <img
                  src="/novo/img/mod-dpf.jpg"
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: "12% 50%" }}
                />
                <div className="mx-txt">
                  <span className="mx-n">09</span>
                  <h3>Regeneração do filtro (DPF)</h3>
                  <div className="mx-desc">
                    <div>
                      <p>Regenerar na hora certa evita a troca de um filtro de R$ 45 mil.</p>
                      <span className="mx-tag">Euro 6</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mx rv" style={{ "--i": "9" } as CSSProperties} tabIndex={0}>
                <img
                  src="/novo/img/mod-rota.jpg"
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: "26% 50%" }}
                />
                <div className="mx-txt">
                  <span className="mx-n">10</span>
                  <h3>Roteirização</h3>
                  <div className="mx-desc">
                    <div>
                      <p>
                        A rota certa antes da partida: pausas da lei, custo da viagem, áreas de
                        risco e relatório para a GR.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mx rv" style={{ "--i": "10" } as CSSProperties} tabIndex={0}>
                <img
                  src="/novo/img/mod-dash.jpg"
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: "38% 50%" }}
                />
                <div className="mx-txt">
                  <span className="mx-n">11</span>
                  <h3>Dashboards</h3>
                  <div className="mx-desc">
                    <div>
                      <p>
                        Frota, condução e eventos por dia e hora consolidados, com os melhores
                        insights para a sua análise.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mx rv" style={{ "--i": "11" } as CSSProperties} tabIndex={0}>
                <img
                  src="/novo/img/mod-esg.jpg"
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: "50% 50%" }}
                />
                <div className="mx-txt">
                  <span className="mx-n">12</span>
                  <h3>Selo verde · ESG</h3>
                  <div className="mx-desc">
                    <div>
                      <p>
                        Quanto CO₂ a frota emite e deixa de emitir quando a condução melhora.
                        Medido, não autodeclarado.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mx-foot rv">
            <p>
              Tudo o que a operação precisa, em um lugar só: do motorista ao pneu, da multa ao
              filtro DPF. Cada módulo conversa com a telemetria, sem planilha e sem retrabalho.
            </p>
            <span className="mx-mono">
              <span className="mx-hover">Passe o mouse sobre cada módulo</span>
              <span className="mx-tap">Toque em um módulo para ver os detalhes</span>
            </span>
          </div>
        </div>
      </section>
      {/* ============ DESTAQUE: REGENERAÇÃO DPF ============ */}
      <section className="dark" id="dpf">
        <div className="wrap">
          <div className="split">
            <div className="rv">
              <span className="kicker">Destaque · Frota Euro 6</span>
              <h2 className="h2">
                Regeneração
                <br />
                <b>do filtro DPF</b>
              </h2>
              <p className="lead">
                O DPF retém a fuligem do diesel. Sem regenerar na hora certa, ele satura — e a conta
                chega de uma vez.
              </p>
              <div className="big-money" style={{ marginTop: "30px" }}>
                R$ 45 mil
                <small>
                  é o preço de um filtro DPF trocado por falta de regeneração — por veículo
                </small>
              </div>
              <div className="tipos">
                <div className="tipo">
                  <b>Passiva</b>
                  <span>
                    acontece sozinha, quando o escapamento atinge a temperatura ideal em viagem
                  </span>
                </div>
                <div className="tipo">
                  <b>Ativa</b>
                  <span>o veículo injeta diesel para elevar a temperatura e queimar a fuligem</span>
                </div>
                <div className="tipo">
                  <b>Forçada</b>
                  <span>
                    feita com o veículo parado, pela manutenção, quando a saturação já está alta
                  </span>
                </div>
              </div>
            </div>
            <div className="rv">
              <div className="img-frame" style={{ borderColor: "rgba(255,255,255,.2)" }}>
                <img src="/novo/img/euro6.webp" alt="Veículo Euro 6 com filtro DPF monitorado" />
              </div>
              <div className="steps steps-dark" style={{ marginTop: "30px" }}>
                <div className="step">
                  <b>1</b>
                  <div>
                    <strong>A telemetria lê a saturação do filtro</strong>o nível de fuligem, direto
                    da rede CAN do veículo
                  </div>
                </div>
                <div className="step">
                  <b>2</b>
                  <div>
                    <strong>O sistema acompanha os ciclos</strong>e identifica regenerações
                    interrompidas no meio
                  </div>
                </div>
                <div className="step">
                  <b>3</b>
                  <div>
                    <strong>Avisa quem precisa regenerar agora</strong>
                    antes de a saturação virar parada de oficina
                  </div>
                </div>
                <div className="step">
                  <b>4</b>
                  <div>
                    <strong>O filtro dura o que deveria durar</strong>
                    sem troca antecipada e sem veículo parado
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ============ IA ============ */}
      <section className="sec-canvas" id="ia">
        <div className="wrap">
          <div className="ia-hero">
            <div className="rv">
              <span className="kicker">Inteligência artificial</span>
              <h2 className="h2">
                A IA diz
                <br />
                <b>o que fazer</b>
              </h2>
              <p className="lead">
                <strong>Ops Advisor:</strong> uma lista diária de motoristas e veículos que exigem
                atenção, por risco e impacto.
              </p>
              <div className="steps">
                <div className="step">
                  <b>1</b>
                  <div>
                    <strong>Prioriza</strong>
                    Quem exige atenção hoje, por risco e impacto.
                  </div>
                </div>
                <div className="step">
                  <b>2</b>
                  <div>
                    <strong>Explica</strong>
                    Cada item traz o motivo, o risco e o impacto estimado.
                  </div>
                </div>
                <div className="step">
                  <b>3</b>
                  <div>
                    <strong>Recomenda</strong>
                    Sugere a ação. A decisão final continua com o gestor.
                  </div>
                </div>
              </div>
            </div>
            <div className="rv sinais">
              <svg
                id="sinais"
                viewBox="0 0 720 620"
                role="img"
                aria-label="Simulação: sinais de velocidade e rotação, lidos da rede CAN e do GPS, combinados pela IA em três ações prioritárias"
              >
                <defs>
                  <pattern
                    id="sg-grid"
                    width="107"
                    height="107"
                    patternUnits="userSpaceOnUse"
                    x="-14"
                    y="-18"
                  >
                    <path d="M107 0H0V107" fill="none" stroke="#edf1f6" strokeWidth="1" />
                  </pattern>
                  <radialGradient
                    id="sg-glow"
                    cx="352"
                    cy="318"
                    r="270"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0" stopColor="#d9eefa" stopOpacity=".95" />
                    <stop offset=".55" stopColor="#e9f5fc" stopOpacity=".6" />
                    <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="sg-core" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#2651a6" />
                    <stop offset="1" stopColor="#152a52" />
                  </linearGradient>
                  <radialGradient
                    id="sg-core-glow"
                    cx="352"
                    cy="318"
                    r="110"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset=".45" stopColor="#32a9d9" stopOpacity=".28" />
                    <stop offset="1" stopColor="#32a9d9" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="720" height="620" fill="#fff" />
                <rect width="720" height="620" fill="url(#sg-grid)" />
                <circle className="sg-glow" cx="352" cy="318" r="270" fill="url(#sg-glow)" />
                <circle
                  className="sg-spin"
                  cx="352"
                  cy="318"
                  r="258"
                  fill="none"
                  stroke="#bcd7e2"
                  strokeWidth="2"
                  strokeDasharray="0.1 8"
                  strokeLinecap="round"
                />
                <circle cx="352" cy="318" r="200" fill="none" stroke="#d6dfeb" strokeWidth="1.6" />
                <circle
                  className="sg-spin sg-rev"
                  cx="352"
                  cy="318"
                  r="138"
                  fill="none"
                  stroke="#b5d9de"
                  strokeWidth="2"
                  strokeDasharray="0.1 7"
                  strokeLinecap="round"
                />
                <path
                  id="sg-path"
                  d="M145 392C185 370 200 330 245 322C290 314 295 345 310 370C325 395 340 400 360 400C385 400 395 370 405 330C415 290 430 268 470 268C510 268 520 282 560 278"
                  fill="none"
                  stroke="#cdd8ea"
                  strokeWidth="2"
                />
                <path
                  id="sg-hl"
                  d="M145 392C185 370 200 330 245 322C290 314 295 345 310 370C325 395 340 400 360 400C385 400 395 370 405 330C415 290 430 268 470 268C510 268 520 282 560 278"
                  fill="none"
                  stroke="#1aa6db"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
                <circle
                  className="sg-core-glow"
                  cx="352"
                  cy="318"
                  r="110"
                  fill="url(#sg-core-glow)"
                />
                <circle
                  className="sg-orbit"
                  cx="352"
                  cy="318"
                  r="72"
                  fill="none"
                  stroke="#32a9d9"
                  strokeWidth="1.6"
                  strokeDasharray="70 382"
                  strokeLinecap="round"
                />
                <circle
                  className="sg-orbit sg-orbit2"
                  cx="352"
                  cy="318"
                  r="72"
                  fill="none"
                  stroke="#7fbf50"
                  strokeWidth="1.6"
                  strokeDasharray="18 434"
                  strokeLinecap="round"
                />
                <circle
                  cx="352"
                  cy="318"
                  r="72"
                  fill="none"
                  stroke="#dbe5f1"
                  strokeWidth="1"
                  opacity=".9"
                />
                <circle cx="352" cy="318" r="60" fill="url(#sg-core)" />
                <text
                  x="352"
                  y="299"
                  textAnchor="middle"
                  className="sg-mono"
                  fontSize="9.5"
                  letterSpacing="2.6"
                  fill="#7cc9ea"
                >
                  SS / IA
                </text>
                <text
                  id="sg-acoes"
                  x="352"
                  y="342"
                  textAnchor="middle"
                  className="sg-num"
                  fontSize="42"
                  fill="#fff"
                >
                  03
                </text>
                <text
                  x="352"
                  y="358"
                  textAnchor="middle"
                  className="sg-mono"
                  fontSize="7.2"
                  letterSpacing="1.1"
                  fill="#b9cbe6"
                >
                  AÇÕES PRIORITÁRIAS
                </text>
                <g className="sg-node" data-at="0" transform="translate(145 392)">
                  <circle
                    className="sg-ping"
                    r="11"
                    fill="none"
                    stroke="#1aa6db"
                    strokeWidth="1.6"
                  />
                  <circle r="11" fill="#fff" stroke="#1aa6db" strokeWidth="1.6" />
                  <circle r="4" fill="#2651a6" />
                </g>
                <g className="sg-node" data-at="0.6" transform="translate(360 400)">
                  <circle
                    className="sg-ping"
                    r="11"
                    fill="none"
                    stroke="#1aa6db"
                    strokeWidth="1.6"
                  />
                  <circle r="11" fill="#fff" stroke="#1aa6db" strokeWidth="1.6" />
                  <circle r="4" fill="#2651a6" />
                </g>
                <g className="sg-node sg-end" data-at="1" transform="translate(560 278)">
                  <circle
                    className="sg-ping"
                    r="11"
                    fill="none"
                    stroke="#7fbf50"
                    strokeWidth="1.6"
                  />
                  <circle r="11" fill="#fff" stroke="#7fbf50" strokeWidth="1.6" />
                  <circle r="4" fill="#7fbf50" />
                </g>
                <circle className="sg-halo" cx="112" cy="54" r="11" fill="#7fbf50" opacity=".18" />
                <circle cx="112" cy="54" r="5" fill="#7fbf50" />
                <text
                  x="133"
                  y="59"
                  className="sg-mono"
                  fontSize="13.5"
                  letterSpacing="1.6"
                  fill="#27324a"
                >
                  SINAIS EM CONTEXTO
                </text>
                <line x1="40" y1="185" x2="176" y2="185" stroke="#2651a6" strokeWidth="1" />
                <text
                  x="40"
                  y="212"
                  className="sg-mono"
                  fontSize="11"
                  letterSpacing="2"
                  fill="#5b6579"
                >
                  VELOCIDADE
                </text>
                <text x="38" y="264" className="sg-num" fontSize="40" fill="#101828">
                  <tspan id="sg-vel">72</tspan>
                  <tspan className="sg-mono" fontSize="12.5" fill="#5b6579" dx="8">
                    km/h
                  </tspan>
                </text>
                <line x1="525" y1="366" x2="661" y2="366" stroke="#2651a6" strokeWidth="1" />
                <text
                  x="525"
                  y="393"
                  className="sg-mono"
                  fontSize="11"
                  letterSpacing="2"
                  fill="#5b6579"
                >
                  ROTAÇÃO
                </text>
                <text x="523" y="445" className="sg-num" fontSize="40" fill="#101828">
                  <tspan id="sg-rpm">1.480</tspan>
                  <tspan className="sg-mono" fontSize="12.5" fill="#5b6579" dx="8">
                    rpm
                  </tspan>
                </text>
                <text
                  x="352"
                  y="590"
                  textAnchor="middle"
                  className="sg-mono"
                  fontSize="12.5"
                  letterSpacing="2"
                  fill="#5b6579"
                >
                  CAN + GPS + IA · SIMULAÇÃO VISUAL
                </text>
              </svg>
            </div>
          </div>
          <div className="grid cols-3">
            <div className="card pc rv">
              <div className="pc-img">
                <img
                  src="/novo/img/pc-copilot.jpg"
                  alt="Motorista recebendo orientações do Copilot no painel do ônibus"
                  loading="lazy"
                  style={{ objectPosition: "40% 50%" }}
                />
              </div>
              <div className="pc-body">
                <span className="num">01</span>
                <h3>Copilot Motorista</h3>
                <p>
                  Analisa cada viagem e mostra ao motorista, no app SS Minhas Viagens, os acertos,
                  os pontos de melhoria e as orientações para a próxima condução.
                </p>
              </div>
            </div>
            <div className="card pc rv">
              <div className="pc-img">
                <img
                  src="/novo/img/pc-copilot-usuario.jpg"
                  alt="Dashboards da plataforma SS no notebook e no tablet"
                  loading="lazy"
                  style={{ objectPosition: "50% 50%" }}
                />
              </div>
              <div className="pc-body">
                <span className="num">02</span>
                <h3>Copilot Usuário</h3>
                <p>
                  Pergunte à plataforma em linguagem simples: “resuma a operação do último mês”,
                  “qual o custo de manutenção em aberto?”. A resposta sai dos dados do próprio
                  sistema.
                </p>
              </div>
            </div>
            <div className="card pc rv">
              <div className="pc-img">
                <img
                  src="/novo/img/pc-checklist.jpg"
                  alt="Inspeção pelo celular com a IA apontando avaria e desgaste do pneu"
                  loading="lazy"
                  style={{ objectPosition: "50% 50%" }}
                />
              </div>
              <div className="pc-body">
                <span className="num">03</span>
                <h3>Checklist digital, com IA na vistoria</h3>
                <p>
                  Fotos na inspeção, QR Code, medições e checklist personalizável. A IA identifica
                  avarias na carroceria e avalia o desgaste dos pneus pela foto.
                </p>
              </div>
            </div>
          </div>
          <div className="card selma-card rv" style={{ marginTop: "20px" }}>
            <img src="/novo/img/selma.webp" alt="Selma, a copiloto SS" />
            <div>
              <span className="num">04 · Suporte com IA</span>
              <h3>A Selma está pronta para ajudar</h3>
              <p>
                Tire dúvidas na hora, consulte as perguntas frequentes ou abra um chamado para o
                time SS, sem sair da tela.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* ============ VIDEOTELEMETRIA ============ */}
      <section className="dark video-dark" id="video">
        <div className="wrap">
          <div className="split" style={{ marginBottom: "56px" }}>
            <div className="rv">
              <span className="kicker">Videotelemetria</span>
              <h2 className="h2">
                Câmeras que
                <br />
                <b>previnem acidentes</b>
              </h2>
              <p className="lead">
                Um só equipamento olha para a via e para o motorista — e o vídeo de cada evento
                chega à plataforma.
              </p>
              <div className="pill-row">
                <span className="pill">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Playback de até 7 dias, sem retirar o cartão SD
                </span>
                <span className="pill">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Mais de 90% de assertividade nos alertas
                </span>
                <span className="pill">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Integrado ao Painel CCO
                </span>
              </div>
            </div>
            <div className="rv">
              <div className="img-frame" style={{ borderColor: "rgba(255,255,255,.2)" }}>
                <img src="/novo/img/videotelemetria.webp" alt="Videotelemetria SS" />
              </div>
            </div>
          </div>
          <div className="hl">
            <div className="rv">
              <span className="num">01</span>
              <h3>Olho no motorista · DMS</h3>
              <p>
                Sonolência, desvio de olhar, celular, cigarro, cinto e obstrução da câmera. Funciona
                com pouca luz.
              </p>
            </div>
            <div className="rv">
              <span className="num">02</span>
              <h3>Olho na via · ADAS</h3>
              <p>
                Risco de colisão frontal, aproximação perigosa, saída de faixa e distância insegura
                do veículo à frente.
              </p>
            </div>
            <div className="rv">
              <span className="num">03</span>
              <h3>Na hora e depois</h3>
              <p>
                Na hora: alerta sonoro para o motorista. Depois: o vídeo do evento chega ao gestor,
                que age antes da reincidência.
              </p>
            </div>
          </div>
          <div className="hl hl-4">
            <div className="rv">
              <span className="num">04</span>
              <h3>Tempo real</h3>
              <p>Eventos no mapa, com condutor, tipo e o vídeo do alerta.</p>
            </div>
            <div className="rv">
              <span className="num">05</span>
              <h3>Ao vivo</h3>
              <p>Câmeras do veículo sob demanda, para verificar eventos críticos.</p>
            </div>
            <div className="rv">
              <span className="num">06</span>
              <h3>Evidências</h3>
              <p>Consulta e download por período ou tipo de evento, para auditoria.</p>
            </div>
            <div className="rv">
              <span className="num">07</span>
              <h3>Relatórios</h3>
              <p>Eventos por condutor e por tipo, histórico por veículo e ranking.</p>
            </div>
          </div>
          {/* Destaque: contagem de passageiros por IA */}
          <div className="split" style={{ marginTop: "84px" }}>
            <div className="rv">
              <div
                className="img-frame contagem-frame"
                style={{ borderColor: "rgba(255,255,255,.2)" }}
              >
                <img
                  src="/novo/img/contagem.jpg"
                  alt="Visão computacional reconhecendo e contando os passageiros dentro do ônibus"
                />
                <div className="contagem-chip">
                  <span className="dot"></span>
                  IA embarcada · contando em tempo real
                </div>
              </div>
            </div>
            <div className="rv">
              <span className="kicker">Destaque · Visão computacional</span>
              <h2 className="h2">
                Contagem de passageiros
                <br />
                <b>por IA</b>
              </h2>
              <p className="lead">
                A câmera reconhece e conta cada pessoa que sobe e que desce — sem catraca e sem
                sensor extra. O embarque vira dado, viagem a viagem.
              </p>
              <div className="cont-stats">
                <div className="cont-stat">
                  <b>Superlotação</b>
                  <span>alerta quando a lotação passa do limite da linha</span>
                </div>
                <div className="cont-stat">
                  <b>Horários de pico</b>
                  <span>a demanda real por linha, trecho e horário</span>
                </div>
                <div className="cont-stat">
                  <b>Passageiros × pagantes</b>
                  <span>embarcados comparados com a catraca, viagem a viagem</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="familia rv">
          <img
            src="/novo/img/filho-abraco.jpg"
            alt="Filho correndo para abraçar o pai motorista na chegada em casa"
          />
          <div className="ov">
            <div className="ov-in">
              <span className="kicker">Segurança</span>
              <h3>
                Cada alerta existe
                <br />
                por causa deste abraço
              </h3>
              <p>
                A videotelemetria percebe sono, distração e risco de colisão a tempo de evitar o
                pior, para que o motorista volte inteiro para quem espera por ele.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* ============ APLICATIVO ============ */}
      <section id="app">
        <div className="wrap">
          <div className="split">
            <div className="rv">
              <span className="kicker">Aplicativo</span>
              <h2 className="h2">
                Um aplicativo,
                <br />
                <b>três níveis de acesso</b>
              </h2>
              <p className="lead">
                A frota na palma da mão: última posição, histórico de viagens, velocidade e vídeos.
              </p>
              <div className="steps" style={{ marginTop: "26px" }}>
                <div className="step">
                  <b>C</b>
                  <div>
                    <strong>Condutor</strong>
                    Entra com CNH e senha. Vê sua localização, seus eventos das últimas 24 horas e
                    sua condução.
                  </div>
                </div>
                <div className="step">
                  <b>I</b>
                  <div>
                    <strong>Instrutor ou supervisor</strong>
                    Acompanha a equipe: localização em tempo real e eventos de cada condutor.
                  </div>
                </div>
                <div className="step">
                  <b>G</b>
                  <div>
                    <strong>Gestor</strong>
                    Navega por garagens, instrutores e condutores e acompanha toda a operação.
                  </div>
                </div>
              </div>
            </div>
            <div className="rv">
              <div className="img-frame">
                <img
                  src="/novo/img/app-feedback.jpg"
                  alt="Motorista mostrando a tela de feedback da viagem no aplicativo SS, ao lado do caminhão"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ============ PLANOS ============ */}
      <section className="sec-canvas" id="planos">
        <div className="wrap">
          <div className="center" style={{ marginBottom: "48px" }}>
            <span className="kicker">Os três planos</span>
            <h2 className="h2">
              Um caminho <br />
              <b>de evolução</b>
            </h2>
            <p className="lead">
              Comece pelo essencial e evolua no seu ritmo — sem trocar de fornecedor no meio do
              caminho.
            </p>
          </div>
          <div className="grid cols-3">
            <div className="card plano rv">
              <span className="num">PLANO 1</span>
              <h3>Rastreamento Básico</h3>
              <p className="sub">Para saber onde a frota está</p>
              <ul>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Localização
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Identificação de motorista
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Aplicativo
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Cercas e rotograma
                </li>
              </ul>
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener" className="btn btn-ghost">
                Falar com um especialista
              </a>
            </div>
            <div className="card plano rv">
              <span className="num">PLANO 2</span>
              <h3>Telemetria Start</h3>
              <p className="sub">8 dados do veículo e os controles do dia a dia</p>
              <ul>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  8 dados do veículo (rede CAN): velocidade, RPM, acelerador, embreagem, odômetro,
                  Arla, marcha e pressão do turbo
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Consumo estimado
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Controle de faixas de condução
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Aceleração e freada
                </li>
              </ul>
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener" className="btn btn-ghost">
                Falar com um especialista
              </a>
            </div>
            <div className="card plano destaque rv">
              <span className="num">PLANO 3</span>
              <h3>Telemetria Performance</h3>
              <p className="sub">Tudo da Start, mais sete recursos</p>
              <span className="herda">✓ Tudo do plano Telemetria Start</span>
              <ul>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  CCO — centro de controle ao vivo
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Sinótico urbano em tempo real
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Diagnóstico do motor (DTC)
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Regeneração Euro 6 (DPF)
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Pneumática
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Manutenção preventiva
                </li>
                <li>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Ops Advisor + Copilot Motorista
                </li>
              </ul>
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener" className="btn btn-green">
                Falar com um especialista
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* ============ MÓDULOS ADICIONAIS ============ */}
      <section className="sec-canvas" id="adicionais">
        <div className="wrap">
          <div className="center" style={{ margin: "0 0 28px" }}>
            <span className="kicker">Módulos adicionais</span>
            <h3 className="pk-title">
              Monte do tamanho <b>da sua operação</b>
            </h3>
          </div>
          <div className="hl">
            <div className="rv">
              <span className="num">01</span>
              <h3>Urbano</h3>
              <p>Linhas, programação de viagens e sinótico em tempo real.</p>
            </div>
            <div className="rv">
              <span className="num">02</span>
              <h3>Fretamento</h3>
              <p>Viagens do dia, passageiros por cartão, assentos, turnos e centros de custo.</p>
            </div>
            <div className="rv">
              <span className="num">03</span>
              <h3>Multas</h3>
              <p>Infrações consultadas e acompanhadas em um só quadro.</p>
            </div>
            <div className="rv">
              <span className="num">04</span>
              <h3>Pneus</h3>
              <p>Vida útil, recapagens e histórico de cada pneu.</p>
            </div>
            <div className="rv">
              <span className="num">05</span>
              <h3>Ops Advisor + Copilot Motorista</h3>
              <p>A IA aponta a ação e orienta quem dirige.</p>
            </div>
            <div className="rv">
              <span className="num">06</span>
              <h3>Copilot Usuário</h3>
              <p>Pergunte à plataforma em linguagem simples.</p>
            </div>
          </div>
        </div>
      </section>
      {/* ============ SERVIÇOS ============ */}
      <section id="servicos">
        <div className="wrap">
          <div className="center" style={{ marginBottom: "48px" }}>
            <span className="kicker">Serviços</span>
            <h2 className="h2">
              Ao seu lado
              <br />
              <b>até o resultado</b>
            </h2>
            <p className="lead">
              A tecnologia é metade da entrega. A outra metade é gente acompanhando o seu indicador.
            </p>
          </div>
          <div className="tl">
            <div className="rv">
              <span className="num">01</span>
              <h3>Implantação</h3>
              <p>Instalação, configuração e manutenção dos equipamentos.</p>
            </div>
            <div className="rv">
              <span className="num">02</span>
              <h3>Suporte</h3>
              <p>Chamados por Zendesk e WhatsApp, e apoio a integrações.</p>
            </div>
            <div className="rv">
              <span className="num">03</span>
              <h3>Treinamento</h3>
              <p>Instrutores e motoristas, com foco em economia e segurança.</p>
            </div>
            <div className="rv">
              <span className="num">04</span>
              <h3>Acompanhamento</h3>
              <p>Metas, revisão periódica de indicadores e apresentação de resultados.</p>
            </div>
          </div>
        </div>
      </section>
      {/* ============ QUEM SOMOS / CLIENTES ============ */}
      <section className="sec-canvas" id="quem-somos" style={{ paddingBottom: "64px" }}>
        <div className="wrap">
          <div className="split">
            <div className="rv">
              <span className="kicker">Quem somos</span>
              <h2 className="h2">
                12 anos de estrada,
                <br />
                <b>parte do grupo Modaxo</b>
              </h2>
              <p className="lead">
                A SS Telemática é brasileira e faz parte da Modaxo, grupo canadense presente em 60
                países, com mais de 250 empresas — referência global em mobilidade.
              </p>
              <div
                style={{ display: "flex", alignItems: "center", gap: "14px", marginTop: "26px" }}
              >
                <img src="/novo/img/modaxo.svg" alt="Modaxo" style={{ height: "30px" }} />
                <span style={{ color: "var(--muted)", fontSize: "13.5px" }}>
                  Modaxo · Canadá • SS Telemática · Brasil
                </span>
              </div>
            </div>
            <div className="rv">
              <img
                src="/novo/img/frota.webp"
                alt="Frota completa: ônibus, caminhões, vans e utilitários"
              />
            </div>
          </div>
          <div className="center" style={{ marginTop: "64px" }}>
            <h3 style={{ fontSize: "17px", color: "var(--muted)", fontWeight: "600" }}>
              Quem já roda com a SS
            </h3>
          </div>
          <div className="marquee rv">
            <div className="mq-track">
              <div className="mq-set">
                <img src="/novo/img/clientes/saritur.webp" alt="Saritur" />
                <img src="/novo/img/clientes/turin.webp" alt="Turin" />
                <img src="/novo/img/clientes/aperam.webp" alt="Aperam" />
                <img src="/novo/img/clientes/consorcio-fenix.webp" alt="Consórcio Fênix" />
                <img src="/novo/img/clientes/csc.webp" alt="CSC" />
                <img src="/novo/img/clientes/fertran.webp" alt="Fertran" />
                <img src="/novo/img/clientes/presidente.webp" alt="Presidente" />
                <img src="/novo/img/clientes/rouxinol.webp" alt="Rouxinol" />
                <img src="/novo/img/clientes/santa-edwiges.webp" alt="Santa Edwiges" />
              </div>
              <div className="mq-set" aria-hidden="true">
                <img src="/novo/img/clientes/saritur.webp" alt="" />
                <img src="/novo/img/clientes/turin.webp" alt="" />
                <img src="/novo/img/clientes/aperam.webp" alt="" />
                <img src="/novo/img/clientes/consorcio-fenix.webp" alt="" />
                <img src="/novo/img/clientes/csc.webp" alt="" />
                <img src="/novo/img/clientes/fertran.webp" alt="" />
                <img src="/novo/img/clientes/presidente.webp" alt="" />
                <img src="/novo/img/clientes/rouxinol.webp" alt="" />
                <img src="/novo/img/clientes/santa-edwiges.webp" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ============ CTA FINAL ============ */}
      <section id="contato" style={{ paddingTop: "64px" }}>
        <div className="wrap">
          <div className="cta-fim rv">
            <span className="kicker" style={{ color: "#a7d987" }}>
              Próximo passo
            </span>
            <h2>Vamos conversar?</h2>
            <p>
              Dois jeitos simples de começar — escolha o que faz mais sentido para a sua operação.
            </p>
            <div className="cta-opcoes">
              <div className="cta-op">
                <b>Piloto</b>
                <span>
                  Um grupo de veículos por um período definido, com uma meta combinada antes de
                  começar.
                </span>
              </div>
              <div className="cta-op">
                <b>Diagnóstico da frota</b>
                <span>
                  Analisamos a sua operação e devolvemos um retrato claro de onde está o custo e o
                  risco.
                </span>
              </div>
            </div>
            <div className="cta-btns">
              <a
                href={EMAIL_HREF}
                className="btn btn-green"
                style={{ fontSize: "16px", padding: "15px 32px" }}
              >
                Agendar uma conversa
              </a>
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener" className="btn btn-wa">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.46 9.48-9.46a9.4 9.4 0 0 1 6.7 2.78 9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.52A11.32 11.32 0 0 0 12.04.64C5.76.64.65 5.75.65 12.03c0 2 .52 3.96 1.52 5.69L.55 23.64l6.05-1.59a11.37 11.37 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.34-8.07z" />
                </svg>
                Chamar no WhatsApp
              </a>
            </div>
            <div className="contato-row">
              <a href="https://sstelematica.com.br" target="_blank" rel="noopener">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                sstelematica.com.br
              </a>
              <a href={EMAIL_HREF}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                sales@sstelematica.com.br
              </a>
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.46 9.48-9.46a9.4 9.4 0 0 1 6.7 2.78 9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.52A11.32 11.32 0 0 0 12.04.64C5.76.64.65 5.75.65 12.03c0 2 .52 3.96 1.52 5.69L.55 23.64l6.05-1.59a11.37 11.37 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.34-8.07z" />
                </svg>
                (31) 98403-3906
              </a>
              <a href="tel:+553125681930">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                (31) 2568-1930
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* ============ FOOTER ============ */}
      <footer>
        <div className="wrap foot">
          <a className="logo" href="#" style={{ fontSize: "16px" }}>
            <img
              src="/novo/img/ss-orb.png"
              alt="SS Telemática"
              style={{ width: "28px", height: "28px" }}
            />
            <b>Telemática</b>
          </a>
          <small>© 2026 SS Telemática. Telemetria e gestão de frotas.</small>
          <nav className="foot-links" aria-label="Institucional">
            <Link to="/quem-somos">Quem somos</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/indicacao">Indicação</Link>
            <Link to="/contato">Contato</Link>
            <Link to="/politica-de-privacidade">Política de privacidade</Link>
          </nav>
          <span className="modaxo">
            parte do grupo <img src="/novo/img/modaxo.svg" alt="Modaxo" />
          </span>
        </div>
      </footer>
    </>
  );
}
