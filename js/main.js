(() => {
  "use strict";

  const page = document.body.dataset.page;
  const getWorkById = (id) => WORKS.find((work) => work.id === id);

  const CUBE_ORDER = [
    "meikang-pi-family",
    "julamei-ultrasound-trolley",
    "jdw-depilation-trolley",
    "nice-surgical-stapler",
    "robam-kitchen-appliances",
    "dream-face",
    "news-product-multichannel",
  ];

  const esc = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );

  const bi = (zh, en) =>
    `<span class="bi"><span class="bi__zh">${esc(zh)}</span><span class="bi__en">${esc(en)}</span></span>`;

  const FACE_LABELS = {
    front: "正面 Front",
    right: "右面 Right",
    back: "背面 Back",
    left: "左面 Left",
    top: "顶面 Top",
    bottom: "底面 Bottom",
  };

  const setText = (id, value) => {
    const node = document.getElementById(id);
    if (node) node.textContent = value;
  };

  const setBi = (id, zh, en) => {
    const node = document.getElementById(id);
    if (node) node.innerHTML = bi(zh, en);
  };

  const renderParagraphs = (container, paragraphs) => {
    if (!container || !Array.isArray(paragraphs)) return;
    container.innerHTML = "";
    paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      container.appendChild(p);
    });
  };

  const buildMarqueeGroup = (phrases) => phrases.map((p) => `<span>${esc(p)}</span>`).join("");

  const renderWorkRow = (work) => {
    const item = document.createElement("li");
    item.className = "work-row reveal";
    item.innerHTML = `
      <a class="work-row__title" href="detail.html?id=${encodeURIComponent(work.id)}">${bi(work.titleZh || work.title, work.title)}</a>
      <span class="work-row__meta">
        <span>${esc(work.year)}</span>
        <span>/ p. ${esc(work.index)}</span>
        <span>${esc(work.categoryZh || work.category)} / ${esc(work.category)}</span>
      </span>
      <img class="work-row__preview" src="${esc(work.thumb)}" alt="" loading="lazy" />
    `;
    return item;
  };

  const renderProcessStep = (step) => {
    const item = document.createElement("li");
    item.className = "process-step";
    item.innerHTML = `
      <span class="process-step__num">${esc(step.num)}</span>
      <div class="process-step__body">
        <h3 class="process-step__title">${bi(step.titleZh || step.title, step.title)}</h3>
        <p class="process-step__text">${bi(step.textZh || step.text, step.text)}</p>
      </div>
    `;
    return item;
  };

  const initCursor = () => {
    const cursor = document.getElementById("cursor");
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;

    const dot = cursor.querySelector(".cursor__dot");
    const ring = cursor.querySelector(".cursor__ring");
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    window.addEventListener("mousemove", (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
    });

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
      requestAnimationFrame(loop);
    };
    loop();

    document.addEventListener("mouseover", (event) => {
      if (event.target.closest("a, button, .work-row")) {
        cursor.classList.add("is-hover");
      }
    });
    document.addEventListener("mouseout", (event) => {
      if (event.target.closest("a, button, .work-row")) {
        cursor.classList.remove("is-hover");
      }
    });
    window.addEventListener("mousedown", () => cursor.classList.add("is-down"));
    window.addEventListener("mouseup", () => cursor.classList.remove("is-down"));
  };

  const initWorkPreview = () => {
    document.querySelectorAll(".work-row").forEach((row) => {
      const preview = row.querySelector(".work-row__preview");
      if (!preview) return;
      row.addEventListener("mousemove", (event) => {
        const rect = row.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        preview.style.left = `${x}px`;
        preview.style.top = `${y}px`;
      });
    });
  };

  const renderCubeFaces = () => {
    const cube = document.getElementById("worksCube");
    if (!cube) return;

    const entries = [];
    CUBE_ORDER.map((id) => getWorkById(id)).filter(Boolean).forEach((work) => {
      const sources =
        Array.isArray(work.slides) && work.slides.length
          ? work.slides
          : work.thumb
            ? [work.thumb]
            : [];
      sources.forEach((src) => entries.push({ id: work.id, title: work.title }));
    });
    const cubeEntries = entries.slice(0, 54);
    const faceNames = ["front", "right", "back", "left", "top", "bottom"];

    cube.innerHTML = faceNames
      .map((name, faceIndex) => {
        const cells = cubeEntries
          .slice(faceIndex * 9, faceIndex * 9 + 9)
          .map((entry, cellIndex) => {
            const thumbIndex = faceIndex * 9 + cellIndex + 1;
            return `
            <a class="cube__cell" href="detail.html?id=${encodeURIComponent(entry.id)}" aria-label="${esc(entry.titleZh)} ${esc(entry.title)}">
              <img src="assets/cube/cube-${String(thumbIndex).padStart(3, "0")}.jpg" alt="${esc(entry.titleZh)} ${esc(entry.title)}" loading="lazy" />
            </a>
          `;
          })
          .join("");
        return `
          <div class="cube__face" data-face="${name}">
            ${cells}
            <span class="cube__face-tag">${esc(FACE_LABELS[name])}</span>
          </div>
        `;
      })
      .join("");
  };

  const initCube = () => {
    const cube = document.getElementById("worksCube");
    const stage = document.getElementById("cubeStage");
    const indicator = document.getElementById("cubeIndicator");
    if (!cube || !stage) return;

    const faces = ["front", "right", "back", "left", "top", "bottom"];
    if (indicator) {
      indicator.innerHTML = faces
        .map((face) => `<button class="cube__ind" data-face="${face}" type="button">${esc(FACE_LABELS[face])}</button>`)
        .join("");
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rotX = -18;
    let rotY = 35;
    let targetX = -18;
    let targetY = rotY;
    let zoom = 1;
    let targetZoom = 1;
    let cursorTiltX = -18;
    let auto = !reduceMotion;
    let dragging = false;
    let hovering = false;
    let inView = true;
    let startX = 0;
    let startY = 0;
    let startRX = rotX;
    let startRY = rotY;
    let moved = 0;
    let pinch = 0;
    let pinchZoom = 1;
    const pointers = new Map();

    const clampZoom = (value) => Math.min(2.2, Math.max(0.55, value));

    const setActiveFace = () => {
      if (!indicator) return;
      const norm = ((rotY % 360) + 360) % 360;
      let active;
      if (rotX < -55) active = "top";
      else if (rotX > 55) active = "bottom";
      else if (norm < 45 || norm >= 315) active = "front";
      else if (norm < 135) active = "right";
      else if (norm < 225) active = "back";
      else active = "left";
      indicator.querySelectorAll(".cube__ind").forEach((button) => {
        button.classList.toggle("is-active", button.dataset.face === active);
      });
    };

    const gotoFace = (name) => {
      if (name === "top") {
        targetX = -72;
        return;
      }
      if (name === "bottom") {
        targetX = 72;
        return;
      }
      const sideY = { front: 0, right: 90, back: 180, left: 270 };
      const norm = ((targetY % 360) + 360) % 360;
      const base = Math.round(norm / 90) * 90;
      targetY += sideY[name] - base;
      targetX = -18;
    };

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => {
          inView = entries[0].isIntersecting;
        },
        { threshold: 0.08 },
      ).observe(stage);
    }

    const apply = () => {
      if (auto && inView && !dragging) targetY += 0.22;
      const desiredX = dragging ? targetX : hovering ? cursorTiltX : targetX;
      rotX += (desiredX - rotX) * 0.08;
      rotY += (targetY - rotY) * 0.08;
      zoom += (targetZoom - zoom) * 0.12;
      cube.style.transform = `scale(${zoom}) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      setActiveFace();
      requestAnimationFrame(apply);
    };
    apply();

    cube.addEventListener("pointerdown", (event) => {
      dragging = true;
      cube.classList.add("is-dragging");
      startX = event.clientX;
      startY = event.clientY;
      startRX = rotX;
      startRY = targetY;
      moved = 0;
      cube.setPointerCapture(event.pointerId);
    });

    cube.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      moved += Math.abs(dx) + Math.abs(dy);
      targetY = startRY + dx * 0.45;
      targetX = Math.max(-72, Math.min(72, startRX - dy * 0.3));
    });

    const endDrag = () => {
      dragging = false;
      cube.classList.remove("is-dragging");
    };
    cube.addEventListener("pointerup", endDrag);
    cube.addEventListener("pointercancel", endDrag);

    cube.addEventListener(
      "click",
      (event) => {
        if (moved > 8) {
          event.preventDefault();
          event.stopPropagation();
          moved = 0;
        }
      },
      true,
    );

    stage.addEventListener("pointerenter", () => {
      hovering = true;
    });
    stage.addEventListener("pointerleave", () => {
      hovering = false;
    });
    stage.addEventListener("pointermove", (event) => {
      if (dragging) return;
      const rect = stage.getBoundingClientRect();
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      cursorTiltX = -18 + ny * -16;
    });

    stage.addEventListener("wheel", (event) => {
      event.preventDefault();
      targetZoom = clampZoom(targetZoom * (event.deltaY < 0 ? 1.08 : 0.92));
    }, { passive: false });

    stage.addEventListener("dblclick", () => {
      targetX = -18;
      targetY = 35;
      targetZoom = 1;
    });

    stage.addEventListener("pointerdown", (event) => {
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size === 2) {
        const values = [...pointers.values()];
        pinch = Math.hypot(values[0].x - values[1].x, values[0].y - values[1].y);
        pinchZoom = targetZoom;
      }
    });

    stage.addEventListener("pointermove", (event) => {
      if (!pointers.has(event.pointerId)) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size === 2 && pinch) {
        const values = [...pointers.values()];
        const distance = Math.hypot(values[0].x - values[1].x, values[0].y - values[1].y);
        targetZoom = clampZoom(pinchZoom * (distance / pinch));
      }
    });

    const releasePointer = (event) => {
      pointers.delete(event.pointerId);
    };
    stage.addEventListener("pointerup", releasePointer);
    stage.addEventListener("pointercancel", releasePointer);

    if (indicator) {
      indicator.addEventListener("click", (event) => {
        const button = event.target.closest(".cube__ind");
        if (button) gotoFace(button.dataset.face);
      });
    }
  };

  const initMenu = () => {
    const button = document.getElementById("menuBtn");
    const overlay = document.getElementById("overlay");
    if (!button || !overlay) return;

    const close = () => {
      button.setAttribute("aria-expanded", "false");
      overlay.classList.remove("is-open");
      overlay.hidden = true;
      document.body.classList.remove("menu-open");
    };

    const open = () => {
      button.setAttribute("aria-expanded", "true");
      overlay.hidden = false;
      document.body.classList.add("menu-open");
      requestAnimationFrame(() => overlay.classList.add("is-open"));
    };

    button.addEventListener("click", () => {
      if (button.getAttribute("aria-expanded") === "true") {
        close();
      } else {
        open();
      }
    });

    overlay.addEventListener("click", (event) => {
      if (event.target.closest("a")) close();
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
  };

  const initReveal = () => {
    const items = document.querySelectorAll(".reveal");
    if (!items.length || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-inview"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((item) => observer.observe(item));
  };

  const renderHome = () => {
    const nameNode = document.getElementById("heroName");
    if (nameNode) {
      nameNode.innerHTML = bi(SITE_CONFIG.nameZh || SITE_CONFIG.name, SITE_CONFIG.name);
    }

    document.title = `${SITE_CONFIG.nameZh} — ${SITE_CONFIG.roleZh}`;

    setText("brandMonogram", SITE_CONFIG.monogram);
    setText("footerMonogram", SITE_CONFIG.monogram);
    setText("topbarStatus", `${SITE_CONFIG.availabilityZh} / ${SITE_CONFIG.availability}`);
    setText("overlayMeta", `${SITE_CONFIG.roleZh} · ${SITE_CONFIG.availabilityZh} — ${SITE_CONFIG.role} · ${SITE_CONFIG.availability}`);
    setBi("heroRole", SITE_CONFIG.roleZh, SITE_CONFIG.role);
    setBi("heroLocation", SITE_CONFIG.locationZh, SITE_CONFIG.location);
    setBi("heroAvailability", SITE_CONFIG.availabilityZh, SITE_CONFIG.availability);
    setBi("workIntro", SITE_CONFIG.workIntroZh, SITE_CONFIG.workIntro);
    setBi("workNote", SITE_CONFIG.workNoteZh, SITE_CONFIG.workNote);
    setBi("processQuote", SITE_CONFIG.processQuoteZh, SITE_CONFIG.processQuote);
    setBi("contactLede", SITE_CONFIG.contactLedeZh, SITE_CONFIG.contactLede);
    setText("footerName", `${SITE_CONFIG.nameZh} / ${SITE_CONFIG.name}`);
    setText("footerCopy", `${SITE_CONFIG.footerZh} / ${SITE_CONFIG.footer}`);

    const heroMarquee = document.getElementById("heroMarquee");
    if (heroMarquee) {
      const group = buildMarqueeGroup([
        `${SITE_CONFIG.roleZh} · ${SITE_CONFIG.role}`,
        `${SITE_CONFIG.availabilityZh} · ${SITE_CONFIG.availability}`,
        "AI 产品 · AI Products",
        "内容工作流 · Content Workflows",
      ]);
      heroMarquee.innerHTML = group + group;
    }

    const stripMarquee = document.getElementById("stripMarquee");
    if (stripMarquee) {
      const group = buildMarqueeGroup(WORKS.map((work) => `${work.titleZh} · ${work.title}`));
      stripMarquee.innerHTML = group + group;
    }

    const workList = document.getElementById("workList");
    if (workList) WORKS.forEach((work) => workList.appendChild(renderWorkRow(work)));

    renderCubeFaces();

    const processList = document.getElementById("processList");
    if (processList) SITE_CONFIG.process.forEach((step) => processList.appendChild(renderProcessStep(step)));

    const bioContainer = document.getElementById("aboutBio");
    if (bioContainer) {
      bioContainer.innerHTML = "";
      (SITE_CONFIG.bioZh || []).forEach((zhText, index) => {
        const block = document.createElement("div");
        block.className = "bio-block";
        block.innerHTML = `<p class="bio-zh">${esc(zhText)}</p><p class="bio-en">${esc(SITE_CONFIG.bio[index] || "")}</p>`;
        bioContainer.appendChild(block);
      });
    }

    const email = document.getElementById("contactEmail");
    if (email) {
      email.querySelector("span").textContent = SITE_CONFIG.email;
      email.href = `mailto:${SITE_CONFIG.email}`;
    }

    initCursor();
    initMenu();
    initWorkPreview();
    initCube();
    initReveal();
  };

  const renderDetail = () => {
    const root = document.getElementById("projectRoot");
    const params = new URLSearchParams(window.location.search);
    const work = getWorkById(params.get("id"));

    if (!work) {
      document.title = "未找到项目 · Project not found";
      root.innerHTML = `
        <section class="not-found">
          <p class="not-found__text">未找到项目 · Project not found</p>
          <a class="detail-bar__back" href="index.html"><svg class="icon" aria-hidden="true"><use href="#i-arrow-right" /></svg> 返回首页 Back to home</a>
        </section>
      `;
      return;
    }

    document.title = `${work.titleZh} — ${SITE_CONFIG.nameZh}`;
    setText("detailMonogram", SITE_CONFIG.monogram);
    setText("detailNavTitle", `${work.titleZh} / ${work.title}`);

    const related = (work.related || [])
      .map((id) => getWorkById(id))
      .filter(Boolean)
      .slice(0, 3);

    const galleryMarkup =
      work.slides && work.slides.length
        ? `
        <section class="project-gallery reveal" aria-label="Project gallery">
          <div class="section-head">
            <span class="section-num">图库 Gallery</span>
            <h2 class="section-title">${bi("幻灯片", "Slides")}</h2>
          </div>
          <div class="project-gallery__grid">
            ${work.slides.map((src) => `<img src="${esc(src)}" alt="${esc(work.titleZh)} ${esc(work.title)}" loading="lazy" />`).join("")}
          </div>
        </section>
      `
        : "";

    const renderArchiveCard = (item) => `
      <a class="archive-card" href="detail.html?id=${encodeURIComponent(item.id)}" aria-label="${esc(item.titleZh)}, ${esc(item.categoryZh)}, ${esc(item.year)}">
        <img class="archive-card__media" src="${esc(item.thumb)}" alt="${esc(item.titleZh)} ${esc(item.title)}" loading="lazy" />
        <span class="archive-card__caption">
          ${bi(item.titleZh || item.title, item.title)}
          <span>${esc(item.year)}</span>
        </span>
      </a>
    `;

    const relatedMarkup = related.length
      ? `
        <section class="related reveal" aria-label="Related projects">
          <div class="section-head">
            <span class="section-num">更多 More</span>
            <h2 class="section-title">${bi("相关项目", "Related")}</h2>
          </div>
          <div class="archive-grid">
            ${related.map(renderArchiveCard).join("")}
          </div>
        </section>
      `
      : "";

    root.innerHTML = `
      <section class="project-hero">
        <img class="project-hero__media" src="${esc(work.hero)}" alt="${esc(work.titleZh)} ${esc(work.title)}" />
        <span class="project-hero__index">/ p. ${esc(work.index)}</span>
      </section>
      <section class="project-meta">
        <div class="section-head">
          <span class="section-num">项目 Project</span>
          <h1 class="section-title">${bi(work.titleZh || work.title, work.title)}</h1>
        </div>
        <div class="project-meta__description">
          <p class="desc-zh">${esc(work.descriptionZh || work.description)}</p>
          <p class="desc-en">${esc(work.description)}</p>
        </div>
        <dl class="project-meta__facts">
          <div class="fact">
            <dt class="fact__label">类别 Category</dt>
            <dd class="fact__value">${bi(work.categoryZh || work.category, work.category)}</dd>
          </div>
          <div class="fact">
            <dt class="fact__label">年份 Year</dt>
            <dd class="fact__value">${esc(work.year)}</dd>
          </div>
          <div class="fact">
            <dt class="fact__label">客户 Client</dt>
            <dd class="fact__value">保密 Private</dd>
          </div>
          <div class="fact">
            <dt class="fact__label">编号 Index</dt>
            <dd class="fact__value">${esc(work.index)}</dd>
          </div>
        </dl>
      </section>
      ${galleryMarkup}
      ${relatedMarkup}
    `;

    initCursor();
    initReveal();
  };

  if (page === "detail") {
    renderDetail();
  } else {
    renderHome();
  }
})();
