(function () {
  "use strict";

  const STORAGE_KEY = "doomsday-watched-ids-v1";

  const CATEGORY_OPTIONS = [
    { value: "all", label: "ทุกหมวด" },
    { value: "multiverse", label: "Multiverse & Incursions" },
    { value: "new-teams", label: "ทีมใหม่ & Doctor Doom" },
    { value: "xmen", label: "จักรวาล X-Men" },
    { value: "core-avengers", label: "แกนหลัก Avengers" },
  ];

  const PRIORITY_META = {
    essential: { label: "ห้ามพลาด", className: "badge-essential" },
    important: { label: "สำคัญ", className: "badge-important" },
    recommended: { label: "แนะนำเสริม", className: "badge-recommended" },
  };

  const WATCHLIST = [
    {
      id: "loki",
      order: 1,
      title: "Loki (Season 1 & 2)",
      thaiTagline: "จุดกำเนิดโครงสร้างพหุจักรวาลและ TVA",
      year: 2021,
      format: "ซีรีส์",
      duration: "2 ซีซัน (12 ตอน)",
      category: "multiverse",
      priority: "essential",
      shortcut: true,
      reason:
        "สำคัญที่สุดในการเข้าใจ Sacred Timeline, การแตกแขนงของจักรวาล, องค์กร TVA และบทบาทของโลกิในฐานะผู้ประคองเส้นเวลา",
      keyElements: ["TVA", "Sacred Timeline", "God of Stories"],
    },
    {
      id: "spider-man-no-way-home",
      order: 2,
      title: "Spider-Man: No Way Home",
      thaiTagline: "บทเรียนแรกของการเปิดรอยแยกพหุจักรวาล",
      year: 2021,
      format: "ภาพยนตร์",
      duration: "2 ชม. 28 นาที",
      category: "multiverse",
      priority: "essential",
      shortcut: true,
      reason:
        "ปูพื้นฐานการข้ามจักรวาลของตัวละครต่างยุคและผลกระทบเมื่อรอยแยกมิติเปิดออกในระดับสเกลใหญ่",
      keyElements: ["รอยแยกมิติ", "Variants", "Doctor Strange"],
    },
    {
      id: "doctor-strange-mom",
      order: 3,
      title: "Doctor Strange in the Multiverse of Madness",
      thaiTagline: "รู้จักคำว่า 'Incursion' หายนะจักรวาลชนกัน",
      year: 2022,
      format: "ภาพยนตร์",
      duration: "2 ชม. 6 นาที",
      category: "multiverse",
      priority: "essential",
      shortcut: true,
      reason:
        "แนะนำแนวคิด Incursion โดยตรง รวมถึงกลุ่ม Illuminati และตัวละครจากจักรวาลอื่นที่เป็นหัวใจของศึก Doomsday",
      keyElements: ["Incursions", "Earth-838", "Clea"],
    },
    {
      id: "fantastic-four-first-steps",
      order: 4,
      title: "The Fantastic Four: First Steps",
      thaiTagline: "ทีมสี่พลังกายสิทธิ์และจุดเชื่อมสู่ Doctor Doom",
      year: 2025,
      format: "ภาพยนตร์",
      duration: "1 ชม. 55 นาที",
      category: "new-teams",
      priority: "essential",
      shortcut: true,
      reason:
        "พาไปรู้จักทีม Fantastic Four ในจักรวาล Earth-828 พร้อมเบาะแสและเดิมพันระดับพหุจักรวาลที่เชื่อมตรงสู่ Victor von Doom",
      keyElements: ["Earth-828", "Reed Richards", "Victor von Doom"],
    },
    {
      id: "thunderbolts",
      order: 5,
      title: "Thunderbolts*",
      thaiTagline: "การรวมตัวของ 'New Avengers' บน Earth-616",
      year: 2025,
      format: "ภาพยนตร์",
      duration: "2 ชม. 6 นาที",
      category: "new-teams",
      priority: "essential",
      shortcut: true,
      reason:
        "ปูรายชื่อทีมฮีโร่ชุดใหม่ (Yelena, Bucky, Sentry ฯลฯ) และทิศทางอำนาจของโลกหลักก่อนรับมือภัยคุกคามครั้งใหม่",
      keyElements: ["New Avengers", "Sentry", "Valentina"],
    },
    {
      id: "captain-america-bnw",
      order: 6,
      title: "Captain America: Brave New World",
      thaiTagline: "บทบาทผู้นำคนใหม่ของ Sam Wilson",
      year: 2025,
      format: "ภาพยนตร์",
      duration: "1 ชม. 58 นาที",
      category: "new-teams",
      priority: "important",
      shortcut: false,
      reason:
        "อัปเดตสถานการณ์การเมืองโลกใน MCU การก้าวขึ้นมาสร้างทีม Avengers ใหม่ของ Sam Wilson และแร่ Adamantium",
      keyElements: ["Sam Wilson", "Adamantium", "การฟื้นฟูทีม Avengers"],
    },
    {
      id: "x-men-days-of-future-past",
      order: 7,
      title: "X-Men: Days of Future Past (หรือ X-Men 2000)",
      thaiTagline: "ทำความรู้จักทีม X-Men รุ่นคลาสสิก",
      year: 2014,
      format: "ภาพยนตร์",
      duration: "2 ชม. 12 นาที",
      category: "xmen",
      priority: "recommended",
      shortcut: false,
      reason:
        "ปูความสัมพันธ์ของ Professor X, Magneto และทีม X-Men ยุค Fox ที่มีบทบาทข้ามมิติมาร่วมศึกใน Doomsday",
      keyElements: ["Professor X", "Magneto", "Mutants"],
    },
    {
      id: "deadpool-and-wolverine",
      order: 8,
      title: "Deadpool & Wolverine",
      thaiTagline: "สะพานเชื่อมจักรวาล Fox เข้าสู่ MCU เต็มตัว",
      year: 2024,
      format: "ภาพยนตร์",
      duration: "2 ชม. 8 นาที",
      category: "xmen",
      priority: "essential",
      shortcut: true,
      reason:
        "เชื่อมโลกของมนุษย์กลายพันธุ์กับ TVA และ Void อย่างเป็นทางการ ทำให้เข้าใจสถานะของตัวละครฝั่ง Fox ก่อนเข้าสู่ Doomsday",
      keyElements: ["The Void", "Anchor Being", "TVA"],
    },
    {
      id: "avengers-endgame",
      order: 9,
      title: "Avengers: Endgame",
      thaiTagline: "จุดเปลี่ยนครั้งใหญ่และมรดกของ Tony Stark",
      year: 2019,
      format: "ภาพยนตร์",
      duration: "3 ชม. 1 นาที",
      category: "core-avengers",
      priority: "important",
      shortcut: false,
      reason:
        "ทบทวนอารมณ์และความสัมพันธ์ของทีม Avengers ดั้งเดิม รวมถึงความหมายของการที่ Robert Downey Jr. กลับมาในบท Doctor Doom",
      keyElements: ["Time Heist", "มรดก Iron Man", "ทีม Avengers"],
    },
    {
      id: "black-panther-wakanda-forever",
      order: 10,
      title: "Black Panther: Wakanda Forever",
      thaiTagline: "ผู้นำคนใหม่ของ Wakanda และ Namor",
      year: 2022,
      format: "ภาพยนตร์",
      duration: "2 ชม. 41 นาที",
      category: "core-avengers",
      priority: "recommended",
      shortcut: false,
      reason:
        "อัปเดตบทบาทของ Shuri ในฐานะ Black Panther และพลังของอาณาจักร Talokan ที่มีส่วนร่วมในเหตุการณ์ครอสโอเวอร์",
      keyElements: ["Shuri", "Namor", "Wakanda & Talokan"],
    },
  ];

  const state = {
    watchedIds: loadWatchedIds(),
    shortcutOnly: false,
    category: "all",
    status: "all",
  };

  const els = {
    modeLabel: document.getElementById("mode-label"),
    progressBadge: document.getElementById("progress-badge"),
    progressFill: document.getElementById("progress-fill"),
    btnFullMode: document.getElementById("btn-full-mode"),
    btnShortcutMode: document.getElementById("btn-shortcut-mode"),
    btnReset: document.getElementById("btn-reset"),
    categoryFilters: document.getElementById("category-filters"),
    statusFilters: document.getElementById("status-filters"),
    grid: document.getElementById("watchlist-grid"),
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
      // Ignore storage errors when running in restricted contexts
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

  function renderCategoryFilters() {
    els.categoryFilters.replaceChildren();
    CATEGORY_OPTIONS.forEach((option) => {
      const btn = createEl(
        "button",
        `filter-pill${state.category === option.value ? " is-active" : ""}`,
        option.label
      );
      btn.type = "button";
      btn.addEventListener("click", () => {
        state.category = option.value;
        render();
      });
      els.categoryFilters.appendChild(btn);
    });
  }

  function renderControls(baseList) {
    const watchedCount = baseList.filter((item) =>
      state.watchedIds.includes(item.id)
    ).length;
    const total = baseList.length;
    const percent = total > 0 ? Math.round((watchedCount / total) * 100) : 0;

    els.modeLabel.textContent = `ความพร้อมก่อนเข้าโรง (${
      state.shortcutOnly ? "โหมดทางลัด" : "โหมดครบสูตร"
    })`;
    els.progressBadge.textContent = `${watchedCount} / ${total} เรื่อง (${percent}%)`;
    els.progressFill.style.width = `${percent}%`;

    els.btnFullMode.classList.toggle("is-active", !state.shortcutOnly);
    els.btnShortcutMode.classList.toggle("is-active", state.shortcutOnly);
    els.btnReset.hidden = state.watchedIds.length === 0;

    els.statusFilters.querySelectorAll("[data-status]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.status === state.status);
    });
  }

  function createMovieCard(item) {
    const isWatched = state.watchedIds.includes(item.id);
    const priority = PRIORITY_META[item.priority];

    const card = createEl(
      "article",
      `movie-card${isWatched ? " is-watched" : ""}`
    );

    const body = createEl("div");
    const top = createEl("div", "movie-top");
    const badges = createEl("div", "movie-badges");

    badges.appendChild(
      createEl("span", "movie-order", `#${String(item.order).padStart(2, "0")}`)
    );
    badges.appendChild(
      createEl("span", `badge ${priority.className}`, priority.label)
    );
    if (item.shortcut) {
      badges.appendChild(createEl("span", "badge badge-shortcut", "ทางลัด"));
    }

    const meta = createEl(
      "span",
      "movie-meta",
      `${item.year} • ${item.format} • ${item.duration}`
    );
    top.append(badges, meta);

    const title = createEl("h3", "movie-title", item.title);
    const tagline = createEl("p", "movie-tagline", item.thaiTagline);
    const reason = createEl("p", "movie-reason", item.reason);

    body.append(top, title, tagline, reason);

    const footer = createEl("div", "movie-footer");
    const tagList = createEl("div", "tag-list");
    item.keyElements.forEach((tag) => {
      tagList.appendChild(createEl("span", "tag-chip", tag));
    });

    const toggleBtn = createEl(
      "button",
      `watch-toggle${isWatched ? " is-watched" : ""}`,
      isWatched ? "✓ ดูแล้ว" : "+ ติ๊กว่าดูแล้ว"
    );
    toggleBtn.type = "button";
    toggleBtn.setAttribute("aria-pressed", String(isWatched));
    toggleBtn.addEventListener("click", () => toggleWatched(item.id));

    footer.append(tagList, toggleBtn);
    card.append(body, footer);
    return card;
  }

  function render() {
    const baseList = state.shortcutOnly
      ? WATCHLIST.filter((item) => item.shortcut)
      : WATCHLIST;

    const filteredList = baseList.filter((item) => {
      if (state.category !== "all" && item.category !== state.category) {
        return false;
      }
      const isWatched = state.watchedIds.includes(item.id);
      if (state.status === "watched" && !isWatched) return false;
      if (state.status === "unwatched" && isWatched) return false;
      return true;
    });

    renderControls(baseList);
    renderCategoryFilters();

    els.grid.replaceChildren();
    if (filteredList.length === 0) {
      els.grid.appendChild(
        createEl(
          "div",
          "empty-state",
          "ไม่พบรายการในตัวกรองที่เลือก ลองเปลี่ยนหมวดหมู่หรือสถานะการดูครับ"
        )
      );
      return;
    }

    filteredList.forEach((item) => {
      els.grid.appendChild(createMovieCard(item));
    });
  }

  els.btnFullMode.addEventListener("click", () => {
    state.shortcutOnly = false;
    render();
  });

  els.btnShortcutMode.addEventListener("click", () => {
    state.shortcutOnly = true;
    render();
  });

  els.btnReset.addEventListener("click", () => {
    state.watchedIds = [];
    saveWatchedIds([]);
    render();
  });

  els.statusFilters.querySelectorAll("[data-status]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.status = btn.dataset.status || "all";
      render();
    });
  });

  render();
})();
