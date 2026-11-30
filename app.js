/* =========================================================
   Portfolio — Franck Youmbi
   ========================================================= */
(() => {
  "use strict";

  /* ---------- Utilitaires ---------- */
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)",
  ).matches;

  const escapeHTML = (str = "") =>
    String(str).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );

  const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";
  const dev = (name, v = "original") => `${DEVICON}${name}/${name}-${v}.svg`;

  /* =========================================================
     DONNÉES — modifiez ici vos compétences et projets
     ========================================================= */

  // Chaque compétence : name, img (une ou plusieurs URL de secours) ou fa (icône Font Awesome),
  // c = couleur de marque (halo au survol), anim = spin | wiggle | beat, tech:false = hors compteur
  const skillGroups = [
    {
      title: "Frontend",
      icon: "fa-solid fa-display",
      span: 12,
      items: [
        { name: "HTML5", img: dev("html5"), c: "#E34F26" },
        { name: "CSS3", img: dev("css3"), c: "#1572B6" },
        { name: "Tailwind CSS", img: dev("tailwindcss"), c: "#38BDF8" },
        { name: "JavaScript", img: dev("javascript"), c: "#F7DF1E" },
        { name: "TypeScript", img: dev("typescript"), c: "#3178C6" },
        {
          name: "Angular",
          img: [dev("angular"), dev("angularjs")],
          c: "#DD0031",
        },
        { name: "React.js", img: dev("react"), c: "#61DAFB", anim: "spin" },
        { name: "Next.js", img: dev("nextjs"), c: "#FFFFFF", invert: true },
        {
          name: "Interface utilisateur",
          fa: "fa-solid fa-wand-magic-sparkles",
          c: "#FF8A3D",
          anim: "wiggle",
          tech: false,
        },
      ],
    },
    {
      title: "Backend",
      icon: "fa-solid fa-server",
      span: 5,
      items: [
        { name: "Node.js", img: dev("nodejs"), c: "#5FA04E" },
        {
          name: "Nest.js",
          img: [dev("nestjs"), dev("nestjs", "plain")],
          c: "#E0234E",
        },
        { name: "Python", img: dev("python"), c: "#3776AB" },
        { name: "FastAPI", img: dev("fastapi"), c: "#009688" },
      ],
    },
    {
      title: "Bases de données & ORM",
      icon: "fa-solid fa-database",
      span: 7,
      items: [
        { name: "Prisma", img: dev("prisma"), c: "#A5B4FC", invert: true },
        {
          name: "Drizzle ORM",
          fa: "fa-solid fa-droplet",
          c: "#C5F74F",
          anim: "beat",
        },
        {
          name: "SQLAlchemy",
          img: [dev("sqlalchemy"), dev("sqlalchemy", "plain")],
          c: "#D71F00",
        },
        {
          name: "Firebase",
          img: [dev("firebase"), dev("firebase", "plain")],
          c: "#FFCA28",
        },
        { name: "Supabase", img: dev("supabase"), c: "#3ECF8E" },
        { name: "PostgreSQL", img: dev("postgresql"), c: "#4169E1" },
      ],
    },
    {
      title: "Outils & conception",
      icon: "fa-solid fa-screwdriver-wrench",
      span: 5,
      items: [
        { name: "GitHub", img: dev("github"), c: "#FFFFFF", invert: true },
        { name: "GitLab", img: dev("gitlab"), c: "#FC6D26" },
        {
          name: "Conception d'applications",
          fa: "fa-solid fa-diagram-project",
          c: "#FFB547",
          anim: "beat",
          tech: false,
        },
      ],
    },
    {
      title: "Savoir-être",
      icon: "fa-solid fa-heart",
      span: 7,
      items: [
        {
          name: "Résolution de problèmes",
          fa: "fa-solid fa-puzzle-piece",
          c: "#FF5A36",
          anim: "wiggle",
          tech: false,
        },
        {
          name: "Gestion de projet",
          fa: "fa-solid fa-list-check",
          c: "#FFB547",
          anim: "beat",
          tech: false,
        },
        {
          name: "Travail d'équipe",
          fa: "fa-solid fa-people-group",
          c: "#FF8A3D",
          anim: "beat",
          tech: false,
        },
        {
          name: "Adaptabilité",
          fa: "fa-solid fa-arrows-rotate",
          c: "#FF5A36",
          anim: "spin",
          tech: false,
        },
      ],
    },
  ];

  // Laissez demoLink / githubLink vides ("") pour masquer le bouton correspondant
  const projectsData = [
    {
      subtitle: "QR MENU",
      category: "Restauration · Web App",
      summary:
        "Menu digital par QR code pour restaurants : plats, catégories et langues gérés en temps réel.",
      description:
        "Durant cette période, un travail a été réalisé sur une application innovante de QR MENU destinée aux restaurants. Ce projet vise à digitaliser et simplifier l'expérience client en permettant aux utilisateurs de scanner un code QR pour accéder directement au menu, sans besoin de support papier. L'application intègre des fonctionnalités personnalisables pour les restaurateurs, comme la gestion des plats, des catégories, des langues et des mises à jour en temps réel. Le rôle a consisté à concevoir une interface intuitive et à développer des solutions performantes pour garantir une expérience fluide et efficace.",
      technologies: ["NextJS", "TailwindCss", "TypeScript","FastAPI", "Python","PostgreSQL"],
      image: "https://gitlab.com/kevmaxsarl/menuqreator/bessodi/-/raw/main/public/images/sign-up-background.jpg?ref_type=heads",
      demoLink: "",
      githubLink: "https://gitlab.com/kevmaxsarl/qr-menu/frontend.git",
    },
    {
      subtitle: "Koalizz Direction",
      category: "Petite enfance · Mobile & Web",
      summary:
        "Application de gestion pour crèches : présences, activités des enfants et communication avec les parents.",
      description:
        "KOALIZZ, une application dédiée aux crèches. Cette solution vise à améliorer la gestion quotidienne et la communication entre les crèches, les parents et le personnel éducatif. L'application inclut des fonctionnalités telles que le suivi des activités des enfants, la gestion des présences, des notifications en temps réel et des rapports personnalisés. Le rôle a consisté à concevoir et implémenter des outils performants et ergonomiques, permettant de répondre aux besoins spécifiques des crèches tout en facilitant l'expérience utilisateur.",
      technologies: ["React JS", "React Native", "TypeScript", "Redux", "FastAPI", "Python", "PostgreSQL"],
      image:
        "https://koalys-kids-learning-hub-c3b5.lovable.app/__l5e/assets-v1/4e66e689-1ae3-4cac-b6d1-e9b558a2488b/koalizz-logo.png",
      fit: "contain",
      demoLink: "",
      githubLink: "",
    },
    {
      subtitle: "Comii Helfer",
      category: "Plateforme d'entraide",
      summary:
        "Plateforme reliant bénévoles, seniors et organisations autour de trois modules dédiés.",
      description:
        "Application proposant trois modules principaux : 1.Application Helper (application bénévole) : pour les personnes qui souhaitent aider, les utilisateurs s'inscrivent d'abord en tant que bénévoles. Ils peuvent alors préciser dans leur profil si et comment ils souhaitent être rémunérés. 2.Application Senior : pour ceux qui recherchent de l'aide, y compris les personnes âgées, les proches attentionnés et les tuteurs légaux. 3.Organisation : pour les coordinateurs de services ambulatoires, les réseaux de quartier, les propriétaires d'entreprise et les organisations.",
      technologies: ["NextJS", "React Native", "Material UI", "FastAPI",, "Python", "PostgreSQL"],
      image: "https://i.ytimg.com/vi/YtZSQZN3gXQ/hqdefault.jpg",
      demoLink: "https://comii.de/",
      githubLink: "",
    },
    {
      subtitle: "POS (Point Of Sales)",
      category: "Retail · Logiciel métier",
      summary:
        "Logiciel de caisse complet : stocks, facturation, ventes en temps réel et paiements multiples.",
      description:
        "Conçu pour optimiser la gestion des ventes en magasin. Ce projet vise à fournir une solution complète aux commerçants, avec des fonctionnalités telles que la gestion des stocks, la création de factures, le suivi des ventes en temps réel et l'intégration de différents modes de paiement. Une contribution est apportée au développement d'interfaces intuitives et à l'implémentation d'outils robustes pour répondre aux besoins variés des utilisateurs tout en garantissant une expérience utilisateur fluide.",
      technologies: ["NextJs", "TailwindCss", "TypeScript", "PostgreSQL", "FastAPI", "Nest JS"],
      image: "./img/logo-primary.svg",
      demoLink: "",
      githubLink: "",
    },
     {
      subtitle: "Bessodi",
      category: "Restauration Saas · Web App",
      summary:
        "Application SaaS de restaurants centralisant la gestion quotidienne d'un établissement : réservations, commandes, stocks, encaissement et équipes dans un seul outil, avec un tableau de bord pour piloter l'activité (CA, marges, plats les plus vendus), fidéliser les clients et automatiser les tâches répétitives. Objectif : moins de dispersion, plus de visibilité et une expérience client plus fluide.",
      description:
        "Conçu pour optimiser la gestion des ventes en magasin. Ce projet vise à fournir une solution complète aux commerçants, avec des fonctionnalités telles que la gestion des stocks, la création de factures, le suivi des ventes en temps réel et l'intégration de différents modes de paiement. Une contribution est apportée au développement d'interfaces intuitives et à l'implémentation d'outils robustes pour répondre aux besoins variés des utilisateurs tout en garantissant une expérience utilisateur fluide.",
      technologies: ["NextJs", "TailwindCss", "TypeScript","Drizzle", "PostgreSQL"],
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA5ZF-srjMktjJczGsEVMK1XD_Y92SP2WMe2xGawMSjQ&s=10",
      demoLink: "",
      githubLink: "https://gitlab.com/kevmaxsarl/menuqreator/bessodi.git",
    },
    {
      subtitle: "MK&TShop",
      category: "E-commerce",
      summary:
        "Boutique en ligne de mode pour toute la famille, pensée pour une expérience d'achat fluide.",
      description:
        "Il s'agit d'une boutique en ligne qui propose une large gamme de vêtements et d'accessoires pour hommes, femmes et enfants. Conçue pour offrir une expérience d'achat fluide et agréable, la plateforme met à disposition des articles de qualité, alliant confort et style, adaptés à diverses occasions. Le site propose plusieurs catégories de produits, notamment : • Chaussures : des modèles tendance et confortables pour toutes les occasions. • Mode enfant : des tenues adaptées aux différentes saisons, alliant confort et esthétique. • Vêtements pour hommes : un large choix de pantalons, chemises, vestes et pulls pour un look casual ou élégant.",
      technologies: ["React JS", "TailwindCss", "TypeScript", "Drizzle", "Postgre SQL"],
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTKfMOJM6v0ExI7LGn8dSErdmg4T2FxQFBsF_ajSjctJu0STTdBMUEjQg&s=10",
      demoLink: "https://mk-tshop.vercel.app/",
      githubLink: "",
    },
    {
      subtitle: "HoldMyFuture",
      category: "Full-stack · Web App",
      summary:
        "Application full-stack moderne propulsée par Next.js, TypeScript, Prisma et PostgreSQL.",
      description:
        "plateforme de préparation en ligne aux examens et certifications (langues, management). Elle propose des parcours adaptatifs avec cours, exercices interactifs et examens blancs pour maximiser les scores des candidats.",
      technologies: ["Next.js", "TailwindCss", "TypeScript", "Prisma", "PostgreSQL", "NotchPay", "MinIO"],
      image: "./img/4fdd07d6-6553-41cb-a6fd-4187f74a9685.JPG",
      demoLink: "https://holdmyfuture.vercel.app",
      githubLink: "",
    },
  ];

  /* ---------- Icônes : URL de secours puis Font Awesome ---------- */
  function iconImg(srcs, alt, cls = "") {
    const list = Array.isArray(srcs) ? srcs : [srcs];
    return `<img src="${list[0]}" data-fallbacks="${list.slice(1).join("|")}" data-fb="fa-solid fa-code" alt="${escapeHTML(alt)}" width="44" height="44" loading="lazy" class="${cls}">`;
  }

  document.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (!(img instanceof HTMLImageElement) || !img.dataset.fb) return;
      const rest = (img.dataset.fallbacks || "").split("|").filter(Boolean);
      if (rest.length) {
        img.dataset.fallbacks = rest.slice(1).join("|");
        img.src = rest[0];
        return;
      }
      const i = document.createElement("i");
      i.className = img.dataset.fb;
      i.setAttribute("aria-hidden", "true");
      img.replaceWith(i);
    },
    true,
  );

  const iconMarkup = (item) =>
    item.img
      ? iconImg(item.img, item.name, item.invert ? "invert" : "")
      : `<i class="${item.fa}" aria-hidden="true"></i>`;

  /* ---------- Rendu : compétences ---------- */
  function renderSkills() {
    const grid = $("#skillsGrid");
    if (!grid) return;
    let delay = 0;

    grid.innerHTML = skillGroups
      .map((group, gi) => {
        const tiles = group.items
          .map((item) => {
            delay = (delay + 0.37) % 4.5;
            return `
            <div class="skill-tile" style="--c:${item.c};--delay:-${delay.toFixed(2)}s">
              <div class="skill-icon">
                <span class="skill-icon-inner ${item.anim ? "anim-" + item.anim : ""}">${iconMarkup(item)}</span>
              </div>
              <span class="skill-name">${escapeHTML(item.name)}</span>
            </div>`;
          })
          .join("");

        return `
        <div class="card skill-group spotlight" style="--span:${group.span};--d:${(gi % 2) * 0.1}s" data-reveal>
          <div class="skill-group-head">
            <h3 class="skill-group-title"><i class="${group.icon}" aria-hidden="true"></i>${escapeHTML(group.title)}</h3>
            <span class="skill-count">${String(group.items.length).padStart(2, "0")}</span>
          </div>
          <div class="skill-tiles">${tiles}</div>
        </div>`;
      })
      .join("");
  }

  /* ---------- Rendu : bandeau défilant ---------- */
  function renderMarquee() {
    const track = $("#marqueeTrack");
    if (!track) return;
    const techs = skillGroups
      .flatMap((g) => g.items)
      .filter((i) => i.tech !== false);
    const group = techs
      .map(
        (t) =>
          `<span class="marquee-item" style="--c:${t.c}">${iconMarkup(t)}${escapeHTML(t.name)}</span>`,
      )
      .join("");
    track.innerHTML = `<div class="marquee-group">${group}</div><div class="marquee-group">${group}</div>`;
  }

  /* ---------- Rendu : projets ---------- */
  function renderProjects() {
    const grid = $("#projectsGrid");
    if (!grid) return;

    grid.innerHTML = projectsData
      .map(
        (p, i) => `
      <article class="card project-card spotlight" data-index="${i}" data-reveal style="--d:${(i % 2) * 0.1}s"
        tabindex="0" role="button" aria-label="Voir le détail du projet ${escapeHTML(p.subtitle)}">
        <div class="project-media ${p.fit === "contain" ? "is-contain" : ""}">
          <span class="project-index">${String(i + 1).padStart(2, "0")}</span>
          <span class="project-open" aria-hidden="true"><i class="fa-solid fa-arrow-right"></i></span>
          <img src="${p.image}" alt="${escapeHTML(p.subtitle)}" loading="lazy">
        </div>
        <div class="project-body">
          <span class="project-cat">${escapeHTML(p.category)}</span>
          <h3 class="project-title">${escapeHTML(p.subtitle)}</h3>
          <p class="project-excerpt">${escapeHTML(p.summary)}</p>
          <div class="tags">${p.technologies
            .slice(0, 4)
            .map((t) => `<span class="tag">${escapeHTML(t)}</span>`)
            .join("")}</div>
        </div>
      </article>`,
      )
      .join("");

    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".project-card");
      if (card) openDrawer(+card.dataset.index);
    });

    grid.addEventListener("keydown", (e) => {
      const card = e.target.closest(".project-card");
      if (card && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        openDrawer(+card.dataset.index);
      }
    });
  }

  /* ---------- Verrouillage du scroll (menu + tiroir) ---------- */
  const locks = new Set();
  function lockScroll(key, on) {
    on ? locks.add(key) : locks.delete(key);
    document.body.classList.toggle("no-scroll", locks.size > 0);
  }

  /* ---------- Tiroir projet ---------- */
  const drawer = $("#drawer");
  const drawerOverlay = $("#drawerOverlay");
  const drawerBody = $("#drawerBody");
  let currentProject = 0;
  let lastFocus = null;

  function formatDescription(text) {
    return text.replace(/\s•\s/g, "\n• ").replace(/\s(\d)\.\s?/g, "\n$1. ");
  }

  function fillDrawer() {
    const p = projectsData[currentProject];
    const total = projectsData.length;

    $("#drawerCount").textContent =
      `${String(currentProject + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    $("#drawerImg").src = p.image;
    $("#drawerImg").alt = p.subtitle;
    $(".drawer-img").classList.toggle("is-contain", p.fit === "contain");
    $("#drawerCat").textContent = p.category;
    $("#drawerTitle").textContent = p.subtitle;
    $("#drawerDesc").textContent = formatDescription(p.description);
    $("#drawerTags").innerHTML = p.technologies
      .map((t) => `<span class="tag">${escapeHTML(t)}</span>`)
      .join("");

    const demo = $("#drawerDemo");
    const code = $("#drawerCode");
    demo.href = p.demoLink || "#";
    code.href = p.githubLink || "#";
    demo.classList.toggle("is-hidden", !p.demoLink);
    code.classList.toggle("is-hidden", !p.githubLink);

    drawerBody.scrollTop = 0;
    drawerBody.classList.remove("swap");
    void drawerBody.offsetWidth; // relance l'animation
    drawerBody.classList.add("swap");
  }

  function openDrawer(index) {
    currentProject = index;
    fillDrawer();
    lastFocus = document.activeElement;
    drawer.classList.add("is-open");
    drawerOverlay.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    lockScroll("drawer", true);
    setTimeout(() => $("#drawerClose").focus(), 80);
  }

  function closeDrawer() {
    if (!drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open");
    drawerOverlay.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    lockScroll("drawer", false);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  function stepDrawer(dir) {
    const total = projectsData.length;
    currentProject = (currentProject + dir + total) % total;
    fillDrawer();
  }

  $("#drawerClose").addEventListener("click", closeDrawer);
  drawerOverlay.addEventListener("click", closeDrawer);
  $("#drawerPrev").addEventListener("click", () => stepDrawer(-1));
  $("#drawerNext").addEventListener("click", () => stepDrawer(1));

  /* ---------- Menu mobile ---------- */
  const burger = $("#burger");
  const mobileMenu = $("#mobileMenu");

  function toggleMenu(force) {
    const open =
      typeof force === "boolean"
        ? force
        : !mobileMenu.classList.contains("is-open");
    mobileMenu.classList.toggle("is-open", open);
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute(
      "aria-label",
      open ? "Fermer le menu" : "Ouvrir le menu",
    );
    mobileMenu.setAttribute("aria-hidden", String(!open));
    lockScroll("menu", open);
    if (open) header.classList.remove("is-hidden");
  }

  burger.addEventListener("click", () => toggleMenu());
  $$(".mobile-nav a").forEach((a) =>
    a.addEventListener("click", () => toggleMenu(false)),
  );
  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024 && mobileMenu.classList.contains("is-open"))
      toggleMenu(false);
  });

  /* ---------- Clavier global ---------- */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      if (mobileMenu.classList.contains("is-open")) toggleMenu(false);
    }
    if (drawer.classList.contains("is-open")) {
      if (e.key === "ArrowRight") stepDrawer(1);
      if (e.key === "ArrowLeft") stepDrawer(-1);
    }
  });

  /* ---------- Header, progression & lien actif ---------- */
  const header = $("#header");
  const progress = $("#scrollProgress");
  let lastY = window.scrollY;
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    header.classList.toggle("is-scrolled", y > 30);

    const menuOpen = mobileMenu.classList.contains("is-open");
    if (!menuOpen) header.classList.toggle("is-hidden", y > lastY && y > 500);
    lastY = y;
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true },
  );

  function initActiveLinks() {
    const links = $$(".nav-link");
    const sections = $$("main section[id]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          links.forEach((l) =>
            l.classList.toggle(
              "is-active",
              l.getAttribute("href") === `#${id}`,
            ),
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
  }

  /* ---------- Apparitions au scroll ---------- */
  function initReveal() {
    const items = $$("[data-reveal]");
    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.removeAttribute("data-reveal"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("is-visible");
          io.unobserve(el);
          // Une fois l'animation terminée, on rend la main aux effets de survol
          const d =
            parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;
          setTimeout(
            () => {
              el.removeAttribute("data-reveal");
              el.classList.remove("is-visible");
            },
            1100 + d * 1000,
          );
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    items.forEach((el) => io.observe(el));
  }

  /* ---------- Texte dynamique ---------- */
  function initTyped() {
    const el = $("#typed");
    if (!el) return;
    const words = [
      "des applications web",
      "des API robustes",
      "des interfaces soignées",
      "des apps mobiles",
      "des solutions métier",
    ];
    if (prefersReduced) {
      el.textContent = words[0];
      return;
    }
    let w = 0;
    let c = 0;
    let deleting = false;

    const tick = () => {
      const word = words[w];
      el.textContent = word.slice(0, c);
      if (!deleting && c < word.length) {
        c++;
        setTimeout(tick, 65);
      } else if (!deleting) {
        deleting = true;
        setTimeout(tick, 1900);
      } else if (c > 0) {
        c--;
        setTimeout(tick, 32);
      } else {
        deleting = false;
        w = (w + 1) % words.length;
        setTimeout(tick, 350);
      }
    };
    tick();
  }

  /* ---------- Compteurs ---------- */
  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || "";
    if (prefersReduced) {
      el.textContent = target + suffix;
      return;
    }
    const duration = 1800;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = Math.round(eased * target) + suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function initCounters() {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCount(entry.target);
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.6 },
    );
    $$("[data-count]").forEach((el) => io.observe(el));
  }

  /* ---------- Effets pointeur (desktop) ---------- */
  function initSpotlight() {
    $$(".spotlight").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  function initMagnetic() {
    if (!finePointer || prefersReduced) return;
    $$(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * 0.22}px, ${y * 0.32}px)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  function initCursor() {
    const cursor = $("#cursor");
    if (!cursor || !finePointer || prefersReduced) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let cx = mx;
    let cy = my;

    window.addEventListener("pointermove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      document.body.classList.add("has-cursor");
    });
    document.addEventListener("pointerleave", () =>
      document.body.classList.remove("has-cursor"),
    );

    const hoverSel =
      "a, button, [role='button'], input, select, textarea, .skill-tile";
    document.addEventListener("pointerover", (e) => {
      cursor.classList.toggle("is-hover", !!e.target.closest(hoverSel));
    });

    const loop = () => {
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* ---------- Notification ---------- */
  let toastTimer;
  function showToast(message, icon = "fa-circle-check") {
    const toast = $("#toast");
    $("#toastText").textContent = message;
    toast.querySelector("i").className = `fa-solid ${icon}`;
    toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-show"), 3800);
  }

  /* ---------- Copier l'e-mail ---------- */
  function initCopy() {
    $$("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(value);
        } catch {
          const ta = document.createElement("textarea");
          ta.value = value;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        showToast("Adresse e-mail copiée dans le presse-papiers");
      });
    });
  }

  /* ---------- Formulaire de contact (mailto) ---------- */
  function initContactForm() {
    const form = $("#contactForm");
    if (!form) return;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const rules = {
      lastName: (v) => v.trim().length > 0,
      email: (v) => emailRe.test(v.trim()),
      subject: (v) => v !== "",
      message: (v) => v.trim().length > 0,
    };

    const setError = (id, hasError) =>
      $(`#${id}`).closest(".field").classList.toggle("is-error", hasError);

    Object.keys(rules).forEach((id) => {
      const el = $(`#${id}`);
      const evt = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, () => {
        if (el.closest(".field").classList.contains("is-error"))
          setError(id, !rules[id](el.value));
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let firstInvalid = null;

      Object.entries(rules).forEach(([id, test]) => {
        const el = $(`#${id}`);
        const ok = test(el.value);
        setError(id, !ok);
        if (!ok && !firstInvalid) firstInvalid = el;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        showToast(
          "Merci de compléter les champs obligatoires",
          "fa-circle-exclamation",
        );
        return;
      }

      const lastName = $("#lastName").value.trim();
      const firstName = $("#firstName").value.trim();
      const email = $("#email").value.trim();
      const subjectEl = $("#subject");
      const subjectText = subjectEl.options[subjectEl.selectedIndex].text;
      const message = $("#message").value.trim();

      const toEmail = "franckyoumbi1@yahoo.com";
      const emailSubject = `[Portfolio] ${subjectText} — ${[firstName, lastName].filter(Boolean).join(" ")}`;
      const emailBody = [
        "Nouveau message de contact",
        "---------------------------",
        `Nom : ${lastName}`,
        `Prénom : ${firstName || "Non renseigné"}`,
        `E-mail : ${email}`,
        `Sujet : ${subjectText}`,
        "",
        "Message :",
        message,
      ].join("\n");

      window.location.href = `mailto:${toEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      form.reset();
      showToast(
        "Votre client mail s'ouvre — il ne reste plus qu'à envoyer !",
        "fa-paper-plane",
      );
    });
  }

  /* ---------- Préchargement ---------- */
  const startTime = performance.now();
  let loaded = false;

  function onLoaded() {
    if (loaded) return;
    loaded = true;
    const wait = Math.max(0, 700 - (performance.now() - startTime));
    setTimeout(() => {
      $("#loader").classList.add("is-hidden");
      document.body.classList.add("is-loaded");
      setTimeout(initTyped, 600);
      initCounters();
    }, wait);
  }

  /* ---------- Initialisation ---------- */
  renderSkills();
  renderMarquee();
  renderProjects();

  const techCount = skillGroups
    .flatMap((g) => g.items)
    .filter((i) => i.tech !== false).length;
  $("#statProjects").dataset.count = projectsData.length;
  $("#statTechs").dataset.count = techCount;
  $("#year").textContent = new Date().getFullYear();

  initReveal();
  initActiveLinks();
  initSpotlight();
  initMagnetic();
  initCursor();
  initCopy();
  initContactForm();
  onScroll();

  if (document.readyState === "complete") onLoaded();
  else window.addEventListener("load", onLoaded);
  setTimeout(onLoaded, 3500); // sécurité si une image externe tarde
})();
