/**
 * Interatividade da página inicial nova (portada do protótipo HTML).
 * Opera direto no DOM renderizado por NovaHomeMarkup e devolve uma função de
 * limpeza que desfaz listeners, timers, observers e animações.
 */
export function initNovaHome(root: HTMLElement): () => void {
  const cleanups: Array<() => void> = [];
  const timeouts = new Set<number>();
  const intervals = new Set<number>();
  const rafs = new Set<number>();
  let alive = true;

  const $ = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T>(sel);
  const $$ = <T extends Element = HTMLElement>(sel: string) => [...root.querySelectorAll<T>(sel)];
  const on = <K extends keyof HTMLElementEventMap>(
    el: EventTarget,
    type: K | string,
    fn: (e: Event) => void,
    opts?: AddEventListenerOptions,
  ) => {
    el.addEventListener(type, fn, opts);
    cleanups.push(() => el.removeEventListener(type, fn, opts));
  };
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timeouts.delete(id);
      if (alive) fn();
    }, ms);
    timeouts.add(id);
    return id;
  };
  const every = (fn: () => void, ms: number) => {
    const id = window.setInterval(fn, ms);
    intervals.add(id);
    return id;
  };
  const frame = (fn: FrameRequestCallback) => {
    const id = requestAnimationFrame((t) => {
      rafs.delete(id);
      if (alive) fn(t);
    });
    rafs.add(id);
    return id;
  };
  const cancelFrame = (id: number | undefined) => {
    if (id === undefined) return;
    cancelAnimationFrame(id);
    rafs.delete(id);
  };
  const observe = (cb: IntersectionObserverCallback, opts: IntersectionObserverInit) => {
    const io = new IntersectionObserver(cb, opts);
    cleanups.push(() => io.disconnect());
    return io;
  };
  const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;

  // Menu mobile
  const nav = $("#nav");
  const burger = $("#burger");
  if (nav && burger) {
    on(burger, "click", () => nav.classList.toggle("nav-open"));
    $$("#navLinks a").forEach((a) => on(a, "click", () => nav.classList.remove("nav-open")));
  }

  // Barra de progresso de leitura
  const prog = $("#prog");
  if (prog) {
    on(
      window,
      "scroll",
      () => {
        const h = document.documentElement;
        prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
      },
      { passive: true },
    );
  }

  // Contadores
  const countUp = (el: HTMLElement) => {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    const to = Number(el.dataset.to);
    const dur = 1400;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min((t - t0) / dur, 1);
      el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) frame(tick);
    };
    frame(tick);
  };

  // Reveal com stagger: o atraso cresce entre irmãos do mesmo bloco
  const groups = new Map<Element | null, number>();
  const reveals = $$(".rv");
  reveals.forEach((el) => {
    const p = el.parentElement;
    const i = groups.get(p) || 0;
    el.style.transitionDelay = i * 80 + "ms";
    groups.set(p, i + 1);
  });
  const io = observe(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const t = e.target as HTMLElement;
        t.classList.add("on");
        t.querySelectorAll<HTMLElement>(".count").forEach(countUp);
        if (t.classList.contains("count")) countUp(t);
        io.unobserve(t);
      }),
    { threshold: 0.12 },
  );
  reveals.forEach((el) => io.observe(el));

  // Frentes ao vivo: os contadores de alertas sobem de tempos em tempos
  if ($("#cnt-m") && !reduce) {
    const pick = (s: string) => s[(Math.random() * s.length) | 0];
    const loop = () => {
      later(
        () => {
          const f = pick(Math.random() < 0.42 ? "ssc" : "mcs");
          const el = $("#cnt-" + f);
          if (el?.dataset.done) {
            el.textContent = String(Number(el.textContent) + 1);
            const b = el.closest("b");
            if (b) {
              b.classList.add("bump");
              later(() => b.classList.remove("bump"), 200);
            }
          }
          loop();
        },
        2600 + Math.random() * 3400,
      );
    };
    loop();
  }

  // Hero em carrossel: imagens duram IMG_MS; vídeos duram o próprio tempo
  const slides = $$(".hs-slide");
  const barsEl = $("#hsBars");
  if (slides.length && barsEl) {
    const IMG_MS = 6500;
    barsEl.innerHTML = "";
    const bars = slides.map((s, i) => {
      const b = document.createElement("button");
      b.className = "hs-bar";
      b.type = "button";
      b.setAttribute("aria-label", "Ir para o slide " + (i + 1) + ": " + s.dataset.label);
      b.innerHTML =
        "<span>" + String(i + 1).padStart(2, "0") + " · " + s.dataset.label + "</span><i></i>";
      b.onclick = () => go(i);
      barsEl.appendChild(b);
      return b;
    });
    cleanups.push(() => {
      barsEl.innerHTML = "";
    });
    const bar = (k: number) => bars[k].querySelector("i") as HTMLElement;
    let cur = 0;
    let start = 0;
    let dur = IMG_MS;
    let raf: number | undefined;
    let timer: number | undefined;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      bar(cur).style.setProperty("--p", String(p));
      if (p < 1) raf = frame(tick);
    };
    const runImage = () => {
      start = performance.now();
      dur = IMG_MS;
      if (reduce) return;
      raf = frame(tick);
      timer = later(() => go((cur + 1) % slides.length), IMG_MS);
    };
    const go = (i: number) => {
      const old = slides[cur].querySelector("video");
      if (old) old.pause();
      cur = i;
      slides.forEach((s, k) => s.classList.toggle("on", k === i));
      bars.forEach((b, k) => {
        b.classList.toggle("done", k < i);
        b.classList.toggle("cur", k === i);
        bar(k).style.setProperty("--p", "0");
      });
      cancelFrame(raf);
      if (timer !== undefined) {
        clearTimeout(timer);
        timeouts.delete(timer);
      }
      const v = slides[i].querySelector("video");
      if (v && !reduce) {
        v.muted = true;
        v.currentTime = 0;
        v.play().catch(() => {
          if (alive) runImage();
        }); // sem autoplay (ex.: modo economia): segue como imagem
        return;
      }
      runImage();
    };
    slides.forEach((s, k) => {
      const v = s.querySelector("video");
      if (!v) return;
      v.muted = true;
      on(v, "timeupdate", () => {
        if (k === cur && v.duration)
          bar(k).style.setProperty("--p", String(v.currentTime / v.duration));
      });
      on(v, "ended", () => {
        if (k === cur) go((cur + 1) % slides.length);
      });
    });
    cleanups.push(() => slides.forEach((s) => s.querySelector("video")?.pause()));
    go(0);
  }

  // Sinais em contexto: o trecho azul percorre os sinais até virar ação
  const svg = $<SVGSVGElement>("#sinais");
  if (svg) {
    const hl = $<SVGPathElement>("#sg-hl")!;
    const path = $<SVGPathElement>("#sg-path")!;
    const vel = $("#sg-vel")!;
    const rpm = $("#sg-rpm")!;
    const acoes = $("#sg-acoes")!;
    const L = path.getTotalLength();
    const SEG = 95;
    const CYCLE = 4200;
    const PAUSE = 900;
    hl.style.strokeDasharray = SEG + " " + (L + SEG);
    const nodes = [...svg.querySelectorAll<SVGGElement>(".sg-node")].map((g) => {
      const m = (g.getAttribute("transform") || "").match(/[\d.]+/g)!.map(Number);
      let best = 0;
      let bd = 1e9;
      for (let s = 0; s <= L; s += 2) {
        const p = path.getPointAtLength(s);
        const d = (p.x - m[0]) ** 2 + (p.y - m[1]) ** 2;
        if (d < bd) {
          bd = d;
          best = s;
        }
      }
      return { g, at: best, done: false };
    });
    const show = (head: number) => {
      hl.style.strokeDashoffset = String(-(head - SEG));
    };
    if (reduce) {
      show(L * 0.42);
    } else {
      let v = 72;
      let r = 1480;
      let vis = false;
      let raf: number | undefined;
      let t0: number | null = null;
      let lap = -1;
      const fmt = (n: number) => n.toLocaleString("pt-BR");
      every(() => {
        if (!vis) return;
        v = Math.max(58, Math.min(86, v + Math.round((Math.random() - 0.5) * 5)));
        r = Math.max(1300, Math.min(1720, r + Math.round(((Math.random() - 0.5) * 70) / 10) * 10));
        vel.textContent = String(v);
        rpm.textContent = fmt(r);
      }, 1100);
      const hit = (n: (typeof nodes)[number]) => {
        n.g.classList.remove("hit");
        void n.g.getBBox();
        n.g.classList.add("hit");
        if (n.g.classList.contains("sg-end")) {
          const box = svg.parentNode as HTMLElement;
          box.classList.remove("pulse");
          void box.offsetWidth;
          box.classList.add("pulse");
          acoes.style.opacity = "0";
          later(() => {
            acoes.textContent = "0" + (2 + Math.floor(Math.random() * 3));
            acoes.style.opacity = "1";
          }, 250);
        }
      };
      const step = (now: number) => {
        if (t0 === null) {
          t0 = now;
          lap = -1;
        }
        const lapNow = Math.floor((now - t0) / (CYCLE + PAUSE));
        if (lapNow !== lap) {
          lap = lapNow;
          nodes.forEach((n) => (n.done = false));
        }
        const e = (now - t0) % (CYCLE + PAUSE);
        const head = Math.min(1, e / CYCLE) * (L + SEG);
        show(head);
        nodes.forEach((n) => {
          if (!n.done && head >= n.at) {
            n.done = true;
            hit(n);
          }
        });
        if (vis) raf = frame(step);
      };
      observe(
        (es) => {
          const isOn = es[0].isIntersecting;
          if (isOn && !vis) {
            vis = true;
            t0 = null;
            cancelFrame(raf);
            raf = frame(step);
          } else if (!isOn) vis = false;
        },
        { threshold: 0.2 },
      ).observe(svg);
    }
  }

  // Pulso dos resultados: curva de custo que se transforma nos indicadores medidos
  const cv = $<HTMLCanvasElement>("#pulse");
  const ctx = cv?.getContext("2d");
  if (cv && ctx) {
    let w = 0;
    let h = 0;
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    on(window, "resize", size);

    const sig = (x: number) => 1 / (1 + Math.exp(-x));
    const curve = (x: number) =>
      0.24 +
      0.47 * sig((x - 0.46) * 7) +
      0.022 * Math.sin(x * 21 + 1.2) * (1 - 0.45 * x) +
      0.011 * Math.sin(x * 47);

    // Indicadores medidos (estudo ITL, os mesmos da seção de resultados)
    const IND = [
      { p: 66, l: ["Acidentes com", "danos materiais"] },
      { p: 100, l: ["Acidentes com", "vítimas"] },
      { p: 50, l: ["Frenagens", "bruscas"] },
      { p: 84, l: ["Excessos de", "velocidade"] },
      { p: 69, l: ["Motoristas", "reincidentes"] },
    ];

    const N = 1500;
    const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    const P = Array.from({ length: N }, () => ({
      t: Math.random(),
      o: gauss() * 0.06 * (0.35 + Math.random()),
      s: Math.random() * 1.9 + 0.9,
      a: Math.random() * 0.5 + 0.12,
      ph: Math.random() * 6.283,
      sp: Math.random() * 0.9 + 0.3,
      u: Math.random(),
      v: Math.random(),
    }));
    const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
    const col = (t: number, a: number) => {
      let r: number, gr: number, b: number;
      if (t < 0.55) {
        const k = t / 0.55;
        r = lerp(50, 124, k);
        gr = lerp(169, 201, k);
        b = lerp(217, 234, k);
      } else {
        const k = (t - 0.55) / 0.45;
        r = lerp(124, 127, k);
        gr = lerp(201, 191, k);
        b = lerp(234, 80, k);
      }
      return "rgba(" + (r | 0) + "," + (gr | 0) + "," + (b | 0) + "," + a + ")";
    };
    const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
    const ease = (x: number) => x * x * (3 - 2 * x);

    // Fases: o ponto percorre a curva → partículas viram barras → seguram → voltam
    const T1 = 8.5;
    const T2 = 1.2;
    const T3 = 6;
    const T4 = 1.2;
    const TT = T1 + T2 + T3 + T4;
    let t0p: number | null = null;
    let vis = false;
    let rafP: number | undefined;

    const draw = (now: number) => {
      if (t0p === null) t0p = now;
      const tm = (now - t0p) / 1000;
      const tc = reduce ? 0 : tm % TT;
      let k: number; // 0 = curva · 1 = barras
      if (tc < T1) k = 0;
      else if (tc < T1 + T2) k = ease((tc - T1) / T2);
      else if (tc < T1 + T2 + T3) k = 1;
      else k = ease(1 - (tc - T1 - T2 - T3) / T4);
      const ka = 1 - k;

      ctx.clearRect(0, 0, w, h);
      const base = h - 46;
      const maxH = h - 150;
      const slot = w / IND.length;
      const bw = slot * 0.52;

      ctx.textAlign = "left";
      ctx.font = '700 10.5px "DM Sans",sans-serif';
      const y0 = curve(0) * h;
      if (ka > 0.02) {
        ctx.fillStyle = "rgba(255,255,255," + 0.55 * ka + ")";
        ctx.fillText("C U S T O   D E   C O M B U S T Í V E L", 2, y0 - 12);
        ctx.strokeStyle = "rgba(255,255,255," + 0.2 * ka + ")";
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 7]);
        ctx.beginPath();
        ctx.moveTo(0, y0);
        ctx.lineTo(w, y0);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      if (k > 0.02) {
        ctx.fillStyle = "rgba(255,255,255," + 0.55 * k + ")";
        ctx.fillText("R E S U L T A D O S   M E D I D O S   ·   E S T U D O   I T L", 2, 16);
      }

      for (let i = 0; i < N; i++) {
        const p = P[i];
        const wob = reduce ? 0 : Math.sin(tm * p.sp + p.ph) * 0.012;
        const cx = p.t * w;
        const cy = (curve(p.t) + p.o + wob) * h;
        const bi = Math.min(IND.length - 1, Math.floor(p.t * IND.length));
        const bh = (IND[bi].p / 100) * maxH;
        const bx =
          bi * slot + (slot - bw) / 2 + p.u * bw + (reduce ? 0 : Math.sin(tm * p.sp + p.ph) * 2.6);
        const by = Math.min(
          base - 1,
          base - p.v * bh + (reduce ? 0 : Math.cos(tm * p.sp * 0.85 + p.ph) * 2.6),
        );
        const x = lerp(cx, bx, k);
        const y = lerp(cy, by, k);
        const tw = reduce ? 1 : 0.72 + 0.28 * Math.sin(tm * 1.7 + p.ph);
        const ct = reduce ? p.t : clamp01(p.t + 0.05 * Math.sin(tm * 0.8 + p.ph));
        ctx.fillStyle = col(ct, Math.min(1, p.a * tw * (1 + 0.8 * k)));
        ctx.fillRect(x, y, p.s, p.s);
      }

      if (ka > 0.02) {
        const gr = ctx.createLinearGradient(0, 0, w, 0);
        gr.addColorStop(0, "rgba(50,169,217,0)");
        gr.addColorStop(0.25, "rgba(50,169,217," + 0.9 * ka + ")");
        gr.addColorStop(0.6, "rgba(124,201,234," + 0.95 * ka + ")");
        gr.addColorStop(1, "rgba(127,191,80," + 0.85 * ka + ")");
        ctx.strokeStyle = gr;
        ctx.lineWidth = 2.2;
        ctx.shadowColor = "rgba(50,169,217," + 0.75 * ka + ")";
        ctx.shadowBlur = 14;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const t = x / w;
          const wob = reduce ? 0 : Math.sin(tm * 1.2 + t * 9) * 0.005;
          const y = (curve(t) + wob) * h;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
        const ye = curve(1) * h;
        ctx.fillStyle = "rgba(127,191,80," + ka + ")";
        ctx.fillRect(w - 7, ye - 3.5, 7, 7);
        ctx.font = '700 12.5px "DM Sans",sans-serif';
        ctx.textAlign = "right";
        ctx.fillText("redução de até 8% no consumo", w - 2, ye + 26);
        if (!reduce && tc < T1) {
          const tt = tc / T1;
          const yd = curve(tt) * h;
          ctx.fillStyle = "rgba(255,255,255," + 0.3 * ka + ")";
          ctx.fillRect(tt * w - 5, yd - 5, 10, 10);
          ctx.fillStyle = "rgba(255,255,255," + ka + ")";
          ctx.fillRect(tt * w - 2, yd - 2, 4, 4);
        }
      }

      if (k > 0.02) {
        const kt = clamp01((k - 0.55) / 0.45);
        ctx.strokeStyle = "rgba(255,255,255," + 0.22 * k + ")";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, base + 1);
        ctx.lineTo(w, base + 1);
        ctx.stroke();
        if (kt > 0) {
          ctx.textAlign = "center";
          for (let b2 = 0; b2 < IND.length; b2++) {
            const c = b2 * slot + slot / 2;
            const bh = (IND[b2].p / 100) * maxH;
            ctx.fillStyle = "rgba(255,255,255," + kt + ")";
            ctx.font = '800 21px "DM Sans",sans-serif';
            ctx.fillText("−" + IND[b2].p + "%", c, base - bh - 12);
            ctx.fillStyle = "rgba(255,255,255," + 0.62 * kt + ")";
            ctx.font = '600 10.5px "DM Sans",sans-serif';
            ctx.fillText(IND[b2].l[0], c, base + 17);
            ctx.fillText(IND[b2].l[1], c, base + 30);
          }
        }
      }

      if (!reduce && vis) rafP = frame(draw);
    };
    observe(
      (es) => {
        const isOn = es[0].isIntersecting;
        if (isOn && !vis) {
          vis = true;
          t0p = null;
          size();
          cancelFrame(rafP);
          rafP = frame(draw);
        } else if (!isOn) vis = false;
      },
      { threshold: 0.25 },
    ).observe(cv);
  }

  // Segmentos: cards em leque (clicar num card lateral traz para o centro)
  const fan = $("#sgFan");
  if (fan) {
    const cards = [...fan.querySelectorAll<HTMLElement>(".sg2-card")];
    const tabs = $$(".sg2-tabs button");
    const panels = $$(".sg2-panel");
    let active = 1;
    const show = (i: number) => {
      active = (i + cards.length) % cards.length;
      cards.forEach((c, k) => {
        const d = (k - active + cards.length) % cards.length;
        c.dataset.pos = d === 0 ? "c" : d === 1 ? "r" : "l";
      });
      tabs.forEach((t, k) => {
        t.classList.toggle("on", k === active);
        t.setAttribute("aria-selected", String(k === active));
      });
      panels.forEach((p, k) => p.classList.toggle("on", k === active));
    };
    cards.forEach((c, k) => {
      on(c, "click", () => {
        if (k !== active) show(k);
      });
      on(c, "keydown", (e) => {
        const ke = e as KeyboardEvent;
        if ((ke.key === "Enter" || ke.key === " ") && k !== active) {
          ke.preventDefault();
          show(k);
        }
      });
    });
    tabs.forEach((t, k) => on(t, "click", () => show(k)));
    let x0: number | null = null;
    on(fan, "touchstart", (e) => (x0 = (e as TouchEvent).touches[0].clientX), { passive: true });
    on(fan, "touchend", (e) => {
      if (x0 === null) return;
      const dx = (e as TouchEvent).changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(active + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  return () => {
    alive = false;
    cleanups.forEach((fn) => fn());
    timeouts.forEach((id) => clearTimeout(id));
    intervals.forEach((id) => clearInterval(id));
    rafs.forEach((id) => cancelAnimationFrame(id));
  };
}
