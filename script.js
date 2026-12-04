// Renderiza o portfólio a partir de data.js / data.en.js (sem frameworks)
(() => {
  const lang = window.PAGE_LANG === "en" ? "en" : "pt";
  const d = lang === "en" ? PORTFOLIO_EN : PORTFOLIO;

  // Textos fixos da interface, nos dois idiomas
  const UI = {
    pt: {
      title: "Vitor Santos, desenvolvedor front-end",
      description: "Portfólio de Vitor Santos, desenvolvedor front-end: interfaces web com React, TypeScript e SAP UI5.",
      skip: "Pular para o conteúdo",
      navLabel: "Principal",
      work: "Trabalho",
      experience: "Experiência",
      contact: "Contato",
      education: "Formação",
      available: "Disponível para novas oportunidades",
      seeProjects: "Ver projetos",
      sendEmail: "Enviar e-mail",
      allSteps: "Em todas as etapas:",
      mainFocus: "Foco principal",
      stepTech: (name) => `Tecnologias da etapa ${name}`,
      introAll: "Projetos pessoais com código aberto. Os que rodam no navegador têm demo ao vivo.",
      introSome: (ready, total) =>
        `${ready} de ${total} projetos prontos, com código aberto e demo. Os demais estão em construção e entram aqui quando forem publicados.`,
      building: "Em construção",
      openDemo: "Abrir a demo",
      seeCode: "Ver o código no GitHub",
      resume: "Baixar currículo (PDF)",
      footerDefault: "Site feito com HTML, CSS e JavaScript, sem frameworks.",
      toLight: "Alternar para o tema claro",
      toDark: "Alternar para o tema escuro",
      otherLang: { code: "en", label: "EN", aria: "Read this page in English" },
    },
    en: {
      title: "Vitor Santos, front-end developer",
      description: "Portfolio of Vitor Santos, front-end developer: web interfaces with React, TypeScript and SAP UI5.",
      skip: "Skip to content",
      navLabel: "Main",
      work: "Work",
      experience: "Experience",
      contact: "Contact",
      education: "Education",
      available: "Open to new opportunities",
      seeProjects: "See projects",
      sendEmail: "Send an email",
      allSteps: "Across every step:",
      mainFocus: "Main focus",
      stepTech: (name) => `Technologies for the ${name} step`,
      introAll: "Personal open-source projects. The ones that run in the browser have a live demo.",
      introSome: (ready, total) =>
        `${ready} of ${total} projects ready, with open source code and a demo. The others are in progress and will be added once published.`,
      building: "In progress",
      openDemo: "Open the demo",
      seeCode: "See the code on GitHub",
      resume: "Download résumé (PDF)",
      footerDefault: "Site built with HTML, CSS and JavaScript, no frameworks.",
      toLight: "Switch to light theme",
      toDark: "Switch to dark theme",
      otherLang: { code: "pt", label: "PT", aria: "Ler esta página em português" },
    },
  }[lang];
  const $ = (sel) => document.querySelector(sel);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  // Cria elementos com segurança (textContent evita injeção de HTML)
  const el = (tag, attrs = {}, ...children) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (v === undefined || v === null || v === false) return;
      if (k === "class") node.className = v;
      else node.setAttribute(k, v);
    });
    children.flat().forEach((c) => c !== "" && node.append(c instanceof Node ? c : document.createTextNode(c)));
    return node;
  };
  const externalLink = (href, text) => el("a", { href, target: "_blank", rel: "noopener" }, text);

  // ---------- Idioma ----------
  document.title = UI.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", UI.description);
  document.querySelectorAll("[data-i18n]").forEach((n) => (n.textContent = UI[n.dataset.i18n]));
  document.querySelectorAll("[data-i18n-aria]").forEach((n) => n.setAttribute("aria-label", UI[n.dataset.i18nAria]));
  const langToggle = $("#langToggle");
  const otherUrl = new URL(location.href);
  otherUrl.searchParams.set("lang", UI.otherLang.code);
  Object.assign(langToggle, { href: otherUrl.pathname + otherUrl.search + otherUrl.hash, textContent: UI.otherLang.label });
  langToggle.setAttribute("hreflang", UI.otherLang.code);
  langToggle.setAttribute("lang", UI.otherLang.code === "en" ? "en" : "pt-BR");
  langToggle.setAttribute("aria-label", UI.otherLang.aria);

  // ---------- Textos simples ----------
  document.querySelectorAll("[data-bind]").forEach((n) => (n.textContent = d[n.dataset.bind]));
  $("#ano").textContent = new Date().getFullYear();
  $("#footerNote").textContent = d.apoioIA?.rodape ?? UI.footerDefault;
  $("#disponivel").hidden = !d.disponivel;
  $("#heroEmail").href = `mailto:${d.contato.email}`;

  // ---------- Fluxo do pedido ----------
  const camadas = d.fluxo.camadas;
  const stepsList = $("#flowSteps");
  const panel = $("#flowPanel");
  const packet = $("#packet");
  const line = $(".flow-line");
  const lineFill = $(".flow-line-fill");
  packet.querySelector(".packet-label").textContent = d.fluxo.pacote;
  $("#flow-legenda").textContent = d.fluxo.legenda;
  const focusIndex = Math.max(0, camadas.findIndex((c) => c.foco));
  $("#flowBase").textContent = d.fluxo.base.join(", ");

  const buttons = camadas.map((c, i) => {
    const btn = el(
      "button",
      { type: "button", class: "flow-step-btn", "aria-pressed": "false", "aria-controls": "flowPanel" },
      el("span", { class: "node-dot", "aria-hidden": "true" }),
      el("span", { class: "node-name" }, c.nome),
      el("span", { class: "node-meta" }, c.resumo),
      c.foco ? el("span", { class: "node-focus" }, UI.mainFocus) : ""
    );
    btn.addEventListener("click", () => select(i));
    stepsList.append(el("li", { class: c.foco ? "flow-step is-focus" : "flow-step" }, btn));
    return btn;
  });

  const renderPanel = (camada) => {
    if (!camada) {
      panel.replaceChildren(
        el("h3", { class: "panel-title" }, d.fluxo.visaoGeral.titulo),
        el("p", { class: "panel-text" }, d.fluxo.visaoGeral.texto)
      );
      return;
    }
    panel.replaceChildren(
      el("h3", { class: "panel-title" }, camada.titulo),
      el("p", { class: "panel-text" }, camada.texto),
      el("ul", { class: "tech-list", "aria-label": UI.stepTech(camada.nome) }, camada.tecnologias.map((t) => el("li", {}, t)))
    );
  };

  // Geometria: centro de cada ponto em relação à trilha
  const track = $(".flow-track");
  let points = [];
  let current = 0; // posição do pacote (índice; pode ser fracionário durante a animação)
  let animation = null;

  const measure = () => {
    const box = track.getBoundingClientRect();
    points = [...stepsList.querySelectorAll(".node-dot")].map((dot) => {
      const r = dot.getBoundingClientRect();
      return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
    });
    const first = points[0];
    const last = points[points.length - 1];
    const vertical = Math.abs(last.y - first.y) > Math.abs(last.x - first.x);
    track.dataset.vertical = vertical;
    Object.assign(line.style, vertical
      ? { left: `${first.x - 1}px`, top: `${first.y}px`, width: "2px", height: `${last.y - first.y}px` }
      : { left: `${first.x}px`, top: `${first.y - 1}px`, width: `${last.x - first.x}px`, height: "2px" });
  };

  // Converte um índice (0..n-1, fracionário) em ponto na trilha
  const pointAt = (raw) => {
    const t = Math.max(0, Math.min(raw, points.length - 1));
    const i = Math.min(Math.floor(t), points.length - 2);
    const f = t - i;
    const a = points[i];
    const b = points[i + 1];
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
  };

  const paint = (t) => {
    const p = pointAt(t);
    packet.style.transform = `translate(${p.x}px, ${p.y}px)`;
    const progress = t / (points.length - 1);
    lineFill.style.transform = track.dataset.vertical === "true" ? `scaleY(${progress})` : `scaleX(${progress})`;
    stepsList.querySelectorAll(".flow-step").forEach((li, i) => li.classList.toggle("is-reached", i <= t + 0.001));
  };

  // Move o pacote até um índice; o movimento responde à ação de quem clicou
  const travelTo = (target, msPerStep = 420, onDone) => {
    cancelAnimationFrame(animation);
    if (reduceMotion.matches) {
      current = target;
      paint(current);
      onDone?.();
      return;
    }
    const start = current;
    const duration = Math.max(250, Math.abs(target - start) * msPerStep);
    const t0 = performance.now();
    const ease = (x) => 1 - Math.pow(1 - x, 3);
    const tick = (now) => {
      // o horário do quadro pode ser anterior a t0; limita o progresso a 0..1
      const k = Math.max(0, Math.min(1, (now - t0) / duration));
      current = start + (target - start) * ease(k);
      paint(current);
      if (k < 1) animation = requestAnimationFrame(tick);
      else onDone?.();
    };
    animation = requestAnimationFrame(tick);
  };

  let userChose = false;
  const select = (i, fromUser = true) => {
    if (fromUser) userChose = true;
    buttons.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
    renderPanel(camadas[i]);
    travelTo(i);
  };

  renderPanel(null);
  // Espera a fonte para medir as posições corretas
  (document.fonts?.ready ?? Promise.resolve()).then(() => {
    measure();
    paint(0);
    // O único momento animado sem interação: o pedido vai até os dados e a
    // resposta volta para a tela, que fica aberta no painel (é o foco do trabalho)
    if (reduceMotion.matches) return select(focusIndex, false);
    setTimeout(() => {
      if (userChose) return;
      travelTo(camadas.length - 1, 550, () => {
        if (!userChose) select(focusIndex, false);
      });
    }, 500);
  });
  new ResizeObserver(() => {
    measure();
    paint(current);
  }).observe(track);

  // ---------- Projetos ----------
  const prontos = d.projetos.filter((p) => p.status === "pronto").length;
  $("#trabalhoIntro").textContent =
    prontos === d.projetos.length ? UI.introAll : UI.introSome(prontos, d.projetos.length);

  // Transparência sobre o uso de IA
  if (d.apoioIA) {
    $("#aiNoteTitle").textContent = d.apoioIA.titulo;
    $("#aiNote .ai-note-text").textContent = d.apoioIA.texto;
  } else {
    $("#aiNote").hidden = true;
  }

  $("#projects").append(
    ...d.projetos.map((p, i) => {
      const id = `projeto-${i}`;
      const ready = p.status === "pronto";
      const links = el("div", { class: "actions" });
      if (ready && p.demo) links.append(Object.assign(externalLink(p.demo, UI.openDemo), { className: "btn btn-primary" }));
      if (ready && p.repo) links.append(Object.assign(externalLink(p.repo, UI.seeCode), { className: "btn btn-quiet" }));
      return el(
        "article",
        { class: ready ? "feature" : "feature is-building", "aria-labelledby": id },
        el(
          "div",
          { class: "feature-text" },
          ready ? "" : el("p", { class: "build-status" }, UI.building),
          el("h3", { id, class: "feature-title" }, p.titulo),
          el("p", { class: "feature-sub" }, p.subtitulo),
          el("p", { class: "feature-body" }, p.texto),
          links.childElementCount ? links : ""
        ),
        el("dl", { class: "spec" }, p.ficha.map(([k, v]) => el("div", {}, el("dt", {}, k), el("dd", {}, v))))
      );
    })
  );

  // ---------- Experiência ----------
  $("#sobreTexto").append(...d.sobre.map((p) => el("p", {}, p)));
  $("#timeline").append(
    ...d.experiencia.map((x) =>
      el(
        "li",
        {},
        el("p", { class: "period" }, x.periodo),
        el(
          "div",
          {},
          el("h3", {}, `${x.cargo}, `, el("span", { class: "company" }, x.empresa)),
          el("ul", {}, x.itens.map((i) => el("li", {}, i)))
        )
      )
    )
  );
  $("#education").append(
    ...d.formacao.map((x) => el("li", {}, el("strong", {}, x.curso), ", ", el("span", {}, x.instituicao)))
  );

  // ---------- Contato ----------
  const c = d.contato;
  $("#contactText").textContent = c.texto;
  Object.assign($("#contactEmail"), { href: `mailto:${c.email}`, textContent: c.email });
  const links = [
    c.linkedin && externalLink(c.linkedin, "LinkedIn"),
    c.github && externalLink(c.github, "GitHub"),
    c.curriculo && el("a", { href: c.curriculo, download: "" }, UI.resume),
  ].filter(Boolean);
  $("#contactLinks").append(...links.map((a) => el("li", {}, a)));

  // ---------- Tema ----------
  const root = document.documentElement;
  const toggle = $("#themeToggle");
  const isDark = () =>
    root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  const syncToggle = () =>
    toggle.setAttribute("aria-label", isDark() ? UI.toLight : UI.toDark);
  syncToggle();
  toggle.addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    localStorage.setItem("tema", root.dataset.theme);
    syncToggle();
  });

  // ---------- Menu: marca a seção visível ----------
  const navLinks = [...document.querySelectorAll(".nav-links a")];
  const navObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        navLinks.forEach((a) => a.setAttribute("aria-current", String(a.getAttribute("href") === `#${e.target.id}`)));
      }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((s) => navObserver.observe(s));
})();
