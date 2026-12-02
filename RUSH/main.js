(function () {
  "use strict";

  const STORAGE_KEY = "doomsday-pdf-watched-v1";

  const GROUP_OPTIONS = [
    { value: "all", label: "ทั้งหมด (15 เรื่อง)" },
    { value: "must", label: "ต้องดูก่อน (8 เรื่อง)" },
    { value: "good", label: "ถ้าดูจะดี (4 เรื่อง)" },
    { value: "news", label: "NewS: Wanda / Agatha / Vision (3 เรื่อง)" },
  ];

  const GROUP_META = {
    must: { label: "ต้องดูก่อน", className: "badge-must" },
    good: { label: "ถ้าดูจะดี", className: "badge-good" },
    news: { label: "NewS", className: "badge-news" },
  };

  const ITEMS = [
    {
      id: "shang-chi",
      title: "SHANG-CHI",
      format: "ภาพยนตร์",
      group: "must",
      poster: "./images/posters/shang-chi.jpeg",
      note: "** ดูเพื่อทำความรู้จักช้างฉี่ **",
      subnote: "ปูพื้นตัวละครและกำไล Ten Rings ก่อนศึกใหญ่",
    },
    {
      id: "wakanda-forever",
      title: "BLACK PANTHER: WAKANDA FOREVER",
      format: "ภาพยนตร์",
      group: "must",
      poster: "./images/posters/wakanda-forever.jpg",
      note: "** ดูเพื่อทำความรู้จักชูรีและ NAMOR ที่น่าจะมีบทสำคัญ **",
      subnote: "อัปเดตผู้นำ Wakanda คนใหม่และอาณาจักร Talokan",
    },
    {
      id: "doctor-strange-mom",
      title: "DOCTOR STRANGE IN THE MULTIVERSE OF MADNESS",
      format: "ภาพยนตร์",
      group: "must",
      poster: "./images/posters/doctor-strange-mom.jpg",
      note: "** ดูเพื่อทำความรู้จักกับระบบ INCURSION และ MULTIVERSE **",
      subnote: "อธิบายเหตุการณ์จักรวาลชนกัน (Incursion) โดยตรง",
    },
    {
      id: "captain-america-bnw",
      title: "CAPTAIN AMERICA: BRAVE NEW WORLD",
      format: "ภาพยนตร์",
      group: "must",
      poster: "./images/posters/captain-america-bnw.jpg",
      note: "** ดูเพื่อทำความรู้จักกัปตันแซม **",
      subnote: "บทบาทกัปตันอเมริกาคนใหม่ของ Sam Wilson",
    },
    {
      id: "thunderbolts",
      title: "THUNDERBOLTS*",
      format: "ภาพยนตร์",
      group: "must",
      poster: "./images/posters/thunderbolts.jpg",
      note: "** ดูเพื่อทำความรู้จักแก๊งค์ THUNDERBOLT **",
      subnote: "การรวมตัวของทีมฮีโร่สายลุยชุดใหม่",
    },
    {
      id: "fantastic-four",
      title: "THE FANTASTIC FOUR: FIRST STEPS",
      format: "ภาพยนตร์",
      group: "must",
      poster: "./images/posters/fantastic-four.jpg",
      note: "** ดูเพื่อทำความรู้จักแก๊งค์ FANTASTIC 4 **",
      subnote: "เปิดตัวทีมสี่พลังกายสิทธิ์ก่อนเชื่อมสู่ Avenger Doomdays",
    },
    {
      id: "loki",
      title: "LOKI ทั้ง 2 SEASON",
      format: "ซีรีส์ (2 ซีซัน)",
      group: "must",
      poster: "./images/posters/loki.png",
      note: "** ดูเพื่อทำความรู้จักระบบ MULTIVERSE แบบเข้มข้น **",
      subnote: "ปูโครงสร้างต้นไม้พหุจักรวาลและ TVA หลังจบ SS2",
    },
    {
      id: "deadpool-wolverine",
      title: "DEADPOOL AND WOLVERINE",
      format: "ภาพยนตร์",
      group: "must",
      poster: "./images/posters/deadpool-wolverine.jpg",
      note: "** ดูเพื่อทำความรู้จัก GAMBIT กับระบบ ANCHOR BEING **",
      subnote: "อธิบายระบบ Anchor Being และการสูญสลายของจักรวาล",
    },
    {
      id: "falcon-winter-soldier",
      title: "THE FALCON AND THE WINTER SOLDIER",
      format: "ซีรีส์",
      group: "good",
      poster: "./images/posters/falcon-winter-soldier.png",
      note: "** ดูเพื่อให้รู้จักคู่หูแซมบัคมากขึ้น **",
      subnote: "ปูความสัมพันธ์ระหว่าง Sam Wilson และ Bucky Barnes",
    },
    {
      id: "spider-man-nwh",
      title: "SPIDER-MAN: NO WAY HOME",
      format: "ภาพยนตร์",
      group: "good",
      poster: "./images/posters/spider-man-nwh.jpg",
      note: "(OPTIONAL แต่อยากให้ดูมากๆ)",
      subnote: "เกี่ยวข้องกับระบบ Multiverse และรอยแยกมิติ",
    },
    {
      id: "thor-love-thunder",
      title: "THOR: LOVE AND THUNDER",
      format: "ภาพยนตร์",
      group: "good",
      poster: "./images/posters/thor-love-thunder.jpeg",
      note: "** ดูเพื่อทำความรู้จักน้อง LOVE นิดหน่อยพอ **",
      subnote: "แนะนำตัวละครน้อง Love ที่อยู่กับธอร์",
    },
    {
      id: "the-marvels",
      title: "THE MARVELS",
      format: "ภาพยนตร์",
      group: "good",
      poster: "./images/posters/the-marvels.jpg",
      note: "** ดูแค่ END CREDIT พอ **",
      subnote: "ฉาก End Credit เชื่อมสู่จักรวาล X-Men",
    },
    {
      id: "wandavision",
      title: "WANDAVISION",
      format: "ซีรีส์",
      group: "news",
      poster: "./images/posters/wandavision.png",
      note: "[NewS] ไม่เกี่ยวกับระบบ MULTIVERSE แต่ควรดู",
      subnote: "จุดเริ่มต้นสายเรื่อง Wanda, Vision และ Agatha",
    },
    {
      id: "agatha-all-along",
      title: "AGATHA ALL ALONG",
      format: "ซีรีส์",
      group: "news",
      poster: "./images/posters/agatha-all-along.jpg",
      note: "[NewS] ดูต่อหลังเก็บลิสต์หลักครบแล้ว",
      subnote: "1 ใน 2 เรื่องสุดท้ายในลำดับการดู",
    },
    {
      id: "vision-quest",
      title: "VISION QUEST",
      format: "ซีรีส์",
      group: "news",
      poster: "./images/posters/vision-quest.jpg",
      note: "[NewS] ดูปิดท้ายเป็นเรื่องสุดท้าย",
      subnote: "บทสรุปไตรภาคต่อจาก WandaVision และ Agatha All Along",
    },
  ];

  const ITEM_MAP = Object.fromEntries(ITEMS.map((item) => [item.id, item]));

  const ORDER_TRACKS = [
    {
      badge: "สายที่ 1",
      badgeClass: "track-badge-non",
      title: "ไม่เกี่ยวกับระบบ MULTIVERSE",
      hasArrows: true,
      steps: [
        { id: "shang-chi" },
        { id: "falcon-winter-soldier" },
        { id: "captain-america-bnw" },
        { id: "thunderbolts" },
        { id: "fantastic-four" },
        { id: "wakanda-forever" },
      ],
    },
    {
      badge: "สายที่ 2",
      badgeClass: "track-badge-multi",
      title: "เกี่ยวกับระบบ MULTIVERSE",
      hasArrows: true,
      steps: [
        { id: "loki" },
        { id: "wandavision", caption: "NewS • ไม่เกี่ยวกับ Multiverse แต่ควรดู" },
        { id: "spider-man-nwh" },
        { id: "doctor-strange-mom" },
        { id: "deadpool-wolverine" },
      ],
    },
    {
      badge: "แล้วแต่",
      badgeClass: "track-badge-extra",
      title: "เรื่องเสริม (ดูหรือไม่ดูก็ได้)",
      hasArrows: false,
      steps: [
        { id: "thor-love-thunder", caption: "รู้จักน้อง Love" },
        { id: "the-marvels", caption: "ดูแค่ End Credit พอ" },
      ],
    },
    {
      badge: "NewS ปิดท้าย",
      badgeClass: "track-badge-final",
      title: "ดูทุกเรื่องในนั้นหมดแล้ว ดู 2 เรื่องนี้ต่อเป็น 2 เรื่องสุดท้าย",
      hasArrows: true,
      steps: [
        { id: "agatha-all-along" },
        { id: "vision-quest" },
      ],
    },
  ];

  const MULTIVERSE_LORE = [
    {
      tag: "LOKI SS2 • MULTIVERSE TREE",
      title: "ระบบ MULTIVERSE ในปัจจุบันหลังจบ Loki SS2",
      image: "./images/lore/multiverse-tree.jpg",
      description:
        "หลังจากจบ LOKI SS2 ระบบมัลติเวิร์สนั้นมีได้ไม่มีจำกัด จึงทำให้ความเป็นไปได้ที่ไม่สิ้นสุด โดยในแต่ละจักรวาลนั้นอาจจะมีสิ่งที่เหมือนกับจักรวาลเราหรือไม่เลยก็ได้ และอาจจะมีคนที่หน้าตาเหมือนกันแต่ไม่ใช่คนเดียวกัน เช่น กัปตันอเมริกากับฮิวแมนทอร์ช (ในเวอร์ชั่นปี 2005)",
    },
    {
      tag: "INCURSION • การชนกันของจักรวาล",
      title: "INCURSION คืออะไร?",
      image: "./images/lore/incursion-clash.jpg",
      description:
        "INCURSION คือเหตุการณ์ที่มีจักรวาล 2 หรือมากกว่าจักรวาลเคลื่อนที่มาชนกันโดยมีโลกเป็นจุดศูนย์กลาง โดยสาเหตุหลักที่ทำให้เกิดคือการที่ตัวตนจากอีกหนึ่งจักรวาลไปยังอีกจักรวาล และทำการกระทำบางสิ่งที่ส่งผลกระทบเป็นวงกว้างต่อจักรวาลนั้น ซึ่งทำให้ 2 จักรวาลนั้นเข้าใกล้ชิดกันมากขึ้นจนชนกันในที่สุด",
    },
    {
      tag: "INCURSION • ยกตัวอย่างเหตุการณ์",
      title: "ตัวอย่างเหตุการณ์: ARTPOP 067 กับ MUSIA 6914",
      image: "./images/lore/artpop-musia-example.svg",
      description:
        "สมมุติ ARTPOP 067 ได้ทำการปลิดชีพ MUSIA 6914 ในจักรวาลของมูเซีย และตัวตนของมูเซียดันเป็นตัวตนที่สำคัญในโลกนั้นพอดี จะทำให้เกิด INCURSION ได้!!",
    },
    {
      tag: "INCURSION • ทางรอดเดียวในตอนนี้",
      title: "วิธีการหยุด INCURSION",
      image: "./images/lore/incursion-stop.jpg",
      description:
        "ใน MCU ตอนนี้มีแค่วิธีเดียวคือการทำลายโลกของอีกจักรวาลนึงก่อนที่จะมาชนกับจักรวาลเรา",
    },
    {
      tag: "APIT • WHAT IF...?",
      title: "ABSOLUTE POINT IN TIME (APIT)",
      image: "./images/lore/apit-time.jpg",
      description:
        "APIT คือในจักรวาลนั้นจะมีเหตุการณ์ที่ไม่สามารถเปลี่ยนแปลงได้ไม่ว่าจะเกิดอะไรก็ตามมันจะต้องเกิดขึ้น หากพยายามเปลี่ยนแปลงสุดท้ายผลลัพธ์ของเหตุการณ์นั้นก็จะเกิดอยู่ดี ยกตัวอย่างเช่น หมอแปลกใน WHAT IF ที่ในจักรวาลนี้หมอแปลกแทนที่จะเสียระบบประสาทของมือเขากลับเสียคริสทีนไปแทน และต่อให้หมอแปลกจะใช้ TIME STONE ไปย้อนแก้ไขแค่ไหนสุดท้ายคริสทีนก็จะตายเสมออยู่ดี และหากเข้าไปยุ่งกับกฎของจักรวาลอาจทำให้จักรวาลระเบิดได้",
    },
    {
      tag: "EARTH-10005 • LOGAN",
      title: "ANCHOR BEING คืออะไร?",
      image: "./images/lore/anchor-being.jpg",
      description:
        "Anchor Being คือตัวตนที่คอยค้ำจุนเป็นศูนย์กลางของจักรวาลนั้น หาก Anchor Being นั้นหายหรือตายไปจะทำให้จักรวาลนั้นสูญสลายไป ยกตัวอย่างใน Earth 10005 ที่โลแกนนั้นคือ Anchor Being ของจักรวาลนี้ได้ตายไปในหนัง Logan ทำให้จักรวาลเริ่มที่จะสูญสลาย กฎข้อนี้สามารถทำการหา Anchor Being ใหม่ได้ ซึ่งจะทำให้จักรวาลอยู่ต่อไปได้",
    },
  ];

  const state = {
    watchedIds: loadWatchedIds(),
    group: "all",
    status: "all",
    hideSpoilers: false,
  };

  const els = {
    navProgressPill: document.getElementById("nav-progress-pill"),
    progressBadge: document.getElementById("progress-badge"),
    progressFill: document.getElementById("progress-fill"),
    btnReset: document.getElementById("btn-reset"),
    groupFilters: document.getElementById("group-filters"),
    statusFilters: document.getElementById("status-filters"),
    watchlistGrid: document.getElementById("watchlist-grid"),
    orderTracks: document.getElementById("order-tracks"),
    multiverseGrid: document.getElementById("multiverse-grid"),
    btnToggleSpoiler: document.getElementById("btn-toggle-spoiler"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    mobileNav: document.getElementById("mobile-nav"),
  };

  function loadWatchedIds() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((id) => typeof id === "string")
        : [];
    } catch {
      return [];
    }
  }

  function saveWatchedIds(ids) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Ignore storage write errors
    }
  }

  function toggleWatched(id) {
    if (state.watchedIds.includes(id)) {
      state.watchedIds = state.watchedIds.filter((item) => item !== id);
    } else {
      state.watchedIds = [...state.watchedIds, id];
    }
    saveWatchedIds(state.watchedIds);
    render();
  }

  function createEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderProgress() {
    const total = ITEMS.length;
    const count = ITEMS.filter((item) => state.watchedIds.includes(item.id)).length;
    const percent = Math.round((count / total) * 100);

    els.navProgressPill.textContent = `ดูแล้ว ${count} / ${total} เรื่อง`;
    els.progressBadge.textContent = `${count} / ${total} เรื่อง (${percent}%)`;
    els.progressFill.style.width = `${percent}%`;
    els.btnReset.hidden = state.watchedIds.length === 0;
  }

  function renderGroupFilters() {
    els.groupFilters.replaceChildren();
    GROUP_OPTIONS.forEach((opt) => {
      const btn = createEl(
        "button",
        `filter-pill${state.group === opt.value ? " is-active" : ""}`,
        opt.label
      );
      btn.type = "button";
      btn.addEventListener("click", () => {
        state.group = opt.value;
        renderWatchlist();
        renderGroupFilters();
      });
      els.groupFilters.appendChild(btn);
    });
  }

  function renderStatusTabs() {
    els.statusFilters.querySelectorAll("[data-status]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.status === state.status);
    });
  }

  function renderWatchlist() {
    const filtered = ITEMS.filter((item) => {
      if (state.group !== "all" && item.group !== state.group) return false;
      const isWatched = state.watchedIds.includes(item.id);
      if (state.status === "watched" && !isWatched) return false;
      if (state.status === "unwatched" && isWatched) return false;
      return true;
    });

    els.watchlistGrid.replaceChildren();
    if (filtered.length === 0) {
      els.watchlistGrid.appendChild(
        createEl(
          "div",
          "empty-state",
          "ไม่พบรายการในตัวกรองที่เลือก ลองเปลี่ยนหมวดหรือสถานะการดูครับ"
        )
      );
      return;
    }

    filtered.forEach((item) => {
      const isWatched = state.watchedIds.includes(item.id);
      const groupInfo = GROUP_META[item.group];

      const card = createEl(
        "article",
        `poster-card${isWatched ? " is-watched" : ""}`
      );

      const frame = createEl("div", "poster-frame");
      const img = document.createElement("img");
      img.src = item.poster;
      img.alt = item.title;
      img.loading = "lazy";
      frame.appendChild(img);

      const body = createEl("div", "poster-body");
      const info = createEl("div", "poster-info");
      const badges = createEl("div", "poster-badges");
      badges.appendChild(
        createEl("span", `badge ${groupInfo.className}`, groupInfo.label)
      );
      badges.appendChild(createEl("span", "badge badge-format", item.format));

      info.appendChild(badges);
      info.appendChild(createEl("h3", "poster-title", item.title));
      info.appendChild(createEl("p", "poster-note", item.note));
      info.appendChild(createEl("p", "poster-subnote", item.subnote));

      const btn = createEl(
        "button",
        `watch-toggle${isWatched ? " is-watched" : ""}`,
        isWatched ? "✓ ดูแล้ว" : "+ ติ๊กว่าดูแล้ว"
      );
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(isWatched));
      btn.addEventListener("click", () => toggleWatched(item.id));

      body.append(info, btn);
      card.append(frame, body);
      els.watchlistGrid.appendChild(card);
    });
  }

  function renderOrderTracks() {
    els.orderTracks.replaceChildren();
    ORDER_TRACKS.forEach((track) => {
      const card = createEl("div", "order-track-card");
      const header = createEl("div", "track-header");
      header.appendChild(
        createEl("span", `track-badge ${track.badgeClass}`, track.badge)
      );
      header.appendChild(createEl("h3", "", track.title));

      const flow = createEl("div", "track-flow");
      track.steps.forEach((step, idx) => {
        const item = ITEM_MAP[step.id];
        const isWatched = state.watchedIds.includes(step.id);

        const stepEl = createEl("div", "flow-step");
        const thumb = createEl(
          "div",
          `flow-thumb${isWatched ? " is-watched" : ""}`
        );
        const img = document.createElement("img");
        img.src = item.poster;
        img.alt = item.title;
        img.loading = "lazy";
        thumb.append(img, createEl("span", "flow-num", String(idx + 1)));

        stepEl.append(thumb, createEl("span", "flow-title", item.title));
        if (step.caption) {
          stepEl.appendChild(createEl("span", "flow-caption", step.caption));
        }

        flow.appendChild(stepEl);

        if (track.hasArrows && idx < track.steps.length - 1) {
          flow.appendChild(createEl("span", "flow-arrow", "→"));
        }
      });

      card.append(header, flow);
      els.orderTracks.appendChild(card);
    });
  }

  function renderMultiverseLore() {
    els.multiverseGrid.replaceChildren();
    els.multiverseGrid.classList.toggle("is-blurred", state.hideSpoilers);
    els.btnToggleSpoiler.textContent = state.hideSpoilers
      ? "เปิดอ่านเนื้อหาสปอย"
      : "ซ่อนเนื้อหาสปอย";

    MULTIVERSE_LORE.forEach((entry) => {
      const card = createEl("article", "lore-card");

      const media = createEl("div", "lore-media");
      const img = document.createElement("img");
      img.src = entry.image;
      img.alt = entry.title;
      img.loading = "lazy";
      media.appendChild(img);

      const body = createEl("div", "lore-body");
      body.appendChild(createEl("span", "lore-tag", entry.tag));
      body.appendChild(createEl("h3", "", entry.title));
      body.appendChild(createEl("p", "", entry.description));

      card.append(media, body);
      els.multiverseGrid.appendChild(card);
    });
  }

  function render() {
    renderProgress();
    renderGroupFilters();
    renderStatusTabs();
    renderWatchlist();
    renderOrderTracks();
    renderMultiverseLore();
  }

  els.btnReset.addEventListener("click", () => {
    state.watchedIds = [];
    saveWatchedIds([]);
    render();
  });

  els.statusFilters.querySelectorAll("[data-status]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.status = btn.dataset.status || "all";
      renderStatusTabs();
      renderWatchlist();
    });
  });

  els.btnToggleSpoiler.addEventListener("click", () => {
    state.hideSpoilers = !state.hideSpoilers;
    renderMultiverseLore();
  });

  if (els.mobileMenuBtn && els.mobileNav) {
    els.mobileMenuBtn.addEventListener("click", () => {
      const willOpen = els.mobileNav.hidden;
      els.mobileNav.hidden = !willOpen;
      els.mobileMenuBtn.setAttribute("aria-expanded", String(willOpen));
      els.mobileMenuBtn.classList.toggle("is-open", willOpen);
    });

    els.mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        els.mobileNav.hidden = true;
        els.mobileMenuBtn.setAttribute("aria-expanded", "false");
        els.mobileMenuBtn.classList.remove("is-open");
      });
    });
  }

  render();
})();
