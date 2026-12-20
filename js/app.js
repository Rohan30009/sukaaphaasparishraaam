// ============================================================
// SUKAPHA STUDIES — CORE APPLICATION LOGIC
// Datasets are eagerly loaded via data-loader.js before this script executes.
// ============================================================
const _SS_DATA = window.SukaphaDataLoader.getAll();

const PAPERS = _SS_DATA.apscMains;
const ALL_YEARS = _SS_DATA.prelimsTaxonomy.ALL_YEARS;
const PRELIMS_TOPICS = _SS_DATA.prelimsTaxonomy.PRELIMS_TOPICS;
const PRELIMS_MICROTOPICS = _SS_DATA.prelimsTaxonomy.PRELIMS_MICROTOPICS;
const PRELIMS_MCQS = _SS_DATA.prelims;
const PRELIMS_EXAMS = _SS_DATA.prelimsTaxonomy.PRELIMS_EXAMS;
const UPSC_PRELIMS_EXAMS = _SS_DATA.prelimsTaxonomy.UPSC_PRELIMS_EXAMS;
const CDS_PRELIMS_EXAMS = _SS_DATA.prelimsTaxonomy.CDS_PRELIMS_EXAMS;
const CAPF_PRELIMS_EXAMS = _SS_DATA.prelimsTaxonomy.CAPF_PRELIMS_EXAMS;
const NDA_PRELIMS_EXAMS = _SS_DATA.prelimsTaxonomy.NDA_PRELIMS_EXAMS;
const UPSC_MAINS_PYQS = _SS_DATA.upscMains;

const POLITY_TAXONOMY = _SS_DATA.polityTaxonomy;
const POLITY_SOURCE_INDEX = _SS_DATA.politySources;
const POLITY_RECALL_BANK = _SS_DATA.polityRecall;

const ECONOMY_TAXONOMY = _SS_DATA.economyTaxonomy;
const ECONOMY_SOURCE_INDEX = _SS_DATA.economySources;
const ECONOMY_RECALL_BANK = _SS_DATA.economyRecall;

const GEOGRAPHY_TAXONOMY = _SS_DATA.geographyTaxonomy;
const GEOGRAPHY_SOURCE_INDEX = _SS_DATA.geographySources;
const GEOGRAPHY_RECALL_BANK = _SS_DATA.geographyRecall;

const ENVIRONMENT_TAXONOMY = _SS_DATA.environmentTaxonomy;
const ENVIRONMENT_SOURCE_INDEX = _SS_DATA.environmentSources;
const ENVIRONMENT_RECALL_BANK = _SS_DATA.environmentRecall;

const SCIENCE_TAXONOMY = _SS_DATA.scienceTaxonomy;
const SCIENCE_SOURCE_INDEX = _SS_DATA.scienceSources;
const SCIENCE_RECALL_BANK = _SS_DATA.scienceRecall;

const HISTORY_TAXONOMY = _SS_DATA.historyTaxonomy;
const HISTORY_SOURCE_INDEX = _SS_DATA.historySources;
const HISTORY_RECALL_BANK = _SS_DATA.historyRecall;

const STUDY_MATERIAL_AH_210 = _SS_DATA.assamHistory;
const STUDY_MATERIAL_AH_TAX = _SS_DATA.assamHistoryTaxonomy.STUDY_MATERIAL_AH_TAX;
const STUDY_MATERIAL_AH_AUDIT = _SS_DATA.assamHistoryTaxonomy.STUDY_MATERIAL_AH_AUDIT;


    const POLITY_RECALL_STATE_KEY = 'sukapha_polity_recall_v1';
    const ECONOMY_RECALL_STATE_KEY = "sukapha_economy_recall_v1";


    const GEOGRAPHY_RECALL_STATE_KEY = "sukapha_geography_recall_v1";
const HISTORY_RECALL_STATE_KEY = "sukapha_hist_recall_progress_v1";
    let PRE_PER_PAGE = 25;
    const UM_PER_PAGE = 50;
    const PRE_QUIZ_KEY = "apsc_pre_quiz_attempts_v2";
    let preQuizAttempts = {};
    try { const _q = localStorage.getItem(PRE_QUIZ_KEY); if (_q) preQuizAttempts = JSON.parse(_q); } catch (e) {} // { [id]: { picked: "A"|"B"|"C"|"D", wrongs: Set } }

    const STORAGE_KEY = "apsc_mains_master_tracker_v1";

    // Curated cross-paper thematic links connecting GS-I, GS-II, GS-III & GS-V
    const THEMES = [
      {
        id: "climate-disaster",
        name: "Climate Change & Disasters",
        color: "bg-rose-50 text-rose-800 border-rose-200",
        desc: "Floods, earthquakes, extreme weather, climate resilience, SAPCC & net zero across all 4 papers.",
        keywords: ["climate", "flood", "earthquake", "disaster", "extreme weather", "net zero", "carbon", "sapcc", "erosion", "resilience"]
      },
      {
        id: "women-gender",
        name: "Women & Gender",
        color: "bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200",
        desc: "Women empowerment, freedom struggle, feminization of poverty, reservation, NCRB & SHGs.",
        keywords: ["women", "woman", "gender", "girl", "beti", "lakhpati", "mahila", "feminization", "microfinance", "kanaklata"]
      },
      {
        id: "biodiversity-env",
        name: "Biodiversity & Forests",
        color: "bg-emerald-50 text-emerald-800 border-emerald-200",
        desc: "Forest conservation, ESZs, human-wildlife conflict, traditional knowledge, EIA & solid waste.",
        keywords: ["biodiversity", "bio-diversity", "forest", "wildlife", "eco-sensitive", "cheetah", "exotic", "wetland", "solid waste", "eia", "green credit"]
      },
      {
        id: "assam-ne-tribal",
        name: "Assam, NE & Tribal Issues",
        color: "bg-amber-50 text-amber-800 border-amber-200",
        desc: "Sixth Schedule, autonomous councils, tribal land/heritage, borders, ethnic conflict & integration.",
        keywords: ["sixth schedule", "tribal", "hill tribe", "hill district", "autonomous", "delimitation", "myanmar", "insurgent", "militant", "tea garden", "tea estate", "gaon pradhan", "co-district"]
      },
      {
        id: "economy-agri-ind",
        name: "Agriculture, Tea & Industry",
        color: "bg-sky-50 text-sky-800 border-sky-200",
        desc: "Organic farming, MSP/PDS, food security, MSMEs, startups, semiconductor, UNNATI & FDI.",
        keywords: ["agriculture", "organic", "paddy", "cropping", "msp", "pds", "food security", "tea", "msme", "startup", "semiconductor", "unnati", "fdi", "industrial"]
      },
      {
        id: "connectivity-ir",
        name: "Connectivity & Act East / IR",
        color: "bg-indigo-50 text-indigo-800 border-indigo-200",
        desc: "Bharatmala, Sagarmala, Assam Mala, Sittwe/Chittagong ports, BIMSTEC, Quad & neighbours.",
        keywords: ["bharatmala", "sagarmala", "assam mala", "act east", "sittwe", "chittagong", "bimstec", "quad", "brics", "bhutan", "bangladesh", "nepal", "pakistan", "corridor", "bridges"]
      },
      {
        id: "governance-digital-ai",
        name: "Digital Gov, AI & Civil Services",
        color: "bg-violet-50 text-violet-800 border-violet-200",
        desc: "AI, Mission Karmayogi, e-governance, UPI, Digital India, cyber security, deepfakes & social media.",
        keywords: ["artificial intelligence", "ai ", "mission karmayogi", "e-governance", "digital india", "upi", "aadhaar", "cyber", "deepfake", "social media", "civil service", "bureaucracy", "rti"]
      },
      {
        id: "sdgs-poverty-edu",
        name: "SDGs, Poverty & Education",
        color: "bg-teal-50 text-teal-800 border-teal-200",
        desc: "SDGs, NEP 2020, skill development, unemployment, Amartya Sen, smart cities & inclusive growth.",
        keywords: ["sdg", "sustainable development", "nep 2020", "kothari", "education", "unemployment", "poverty", "inclusive growth", "smart city", "smart cities", "human development"]
      },
      {
        id: "history-culture",
        name: "Assam History, Culture & Reform",
        color: "bg-orange-50 text-orange-800 border-orange-200",
        desc: "Bhakti/Neo-Vaishnavism, Namghar, socio-religious reforms, freedom movement, literature & GI tags.",
        keywords: ["bhakti", "vaishnav", "namghar", "naamghar", "brahmo", "renaissance", "freedom movement", "freedom struggle", "yandabo", "ahom", "gi tag", "bihu", "sattriya", "buranji", "jnanpith"]
      },
      {
        id: "constitution-fed",
        name: "Constitution, Federalism & Finance",
        color: "bg-slate-100 text-slate-800 border-slate-300",
        desc: "Basic structure, Finance Commission, devolution, Governor, writs, PRIs & RPA 1951.",
        keywords: ["basic structure", "finance commission", "devolution", "federal", "governor", "writ", "article 249", "article 32", "representation of the people", "panchayat", "fiscal deficit", "budget"]
      }
    ];

    const ALL_TOPICS = PAPERS.flatMap(p => p.topics.map(t => ({ ...t, paperLabel: p.label, paperShort: p.short })));
    const ALL_PYQS = [
      ...PRELIMS_MCQS.map(m => ({
        year: m.year, qno: "Q" + m.qnum, marks: "MCQ", text: m.stem,
        topicId: "pre-" + m.topic, topicNum: m.topic, topicTitle: m.topicFull,
        paper: "prelims", paperLabel: "Prelims GS-I",
        options: m.options, answer: m.answer, assam: m.assam, id: m.id, qaStatus: m.qaStatus, qaReason: m.qaReason
      })),
      ...ALL_TOPICS.flatMap(t => t.pyqs.map(q => ({ ...q, topicId: t.id, topicNum: t.num, topicTitle: t.title, paper: t.paper, paperLabel: t.paperLabel })))
    ];

    function getPriority(paperKey, count) {
      const thresholds = {
        gs1: [10, 6],
        gs2: [7, 4],
        gs3: [6, 3],
        gs5: [5, 3]
      }[paperKey] || [5, 3];
      if (count >= thresholds[0]) return { key: "very-high", label: "VERY HIGH", cls: "bg-rose-100 text-rose-800 border-rose-200", dot: "bg-rose-600" };
      if (count >= thresholds[1]) return { key: "high", label: "HIGH", cls: "bg-amber-100 text-amber-800 border-amber-200", dot: "bg-amber-500" };
      if (count >= 1) return { key: "moderate", label: "MODERATE", cls: "bg-sky-100 text-sky-800 border-sky-200", dot: "bg-sky-500" };
      return { key: "unasked", label: "UNASKED", cls: "bg-slate-100 text-slate-600 border-slate-200", dot: "bg-slate-400" };
    }

    function getTopicThemes(topic) {
      const hay = (topic.title + " " + topic.pyqs.map(q => q.text).join(" ")).toLowerCase();
      return THEMES.filter(th => th.keywords.some(kw => hay.includes(kw)));
    }

    // Precompute theme map
    const TOPIC_THEMES_MAP = {};
    ALL_TOPICS.forEach(t => { TOPIC_THEMES_MAP[t.id] = getTopicThemes(t); });

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        return (parsed && typeof parsed === "object") ? parsed : {};
      } catch (e) { return {}; }
    }
    function saveState() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    let state = loadState(); // { [topicId]: { studied, revised, note } }
    let currentView = "dashboard";
    let activeThemeId = THEMES[0].id;
    let openNoteIds = new Set();
    let paperChart = null;
    let priorityChart = null;

    function esc(s) {
      return String(s ?? "")
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }

    function showToast(msg) {
      const el = document.getElementById("toast");
      el.textContent = msg;
      el.classList.remove("hidden");
      clearTimeout(window.__toastT);
      window.__toastT = setTimeout(() => el.classList.add("hidden"), 2400);
    }

    function getYearPill(year) {
      const map = {
        2025: "bg-violet-100 text-violet-800 border-violet-200",
        2024: "bg-blue-100 text-blue-800 border-blue-200",
        2023: "bg-emerald-100 text-emerald-800 border-emerald-200",
        2022: "bg-amber-100 text-amber-800 border-amber-200",
        2020: "bg-slate-100 text-slate-700 border-slate-300"
      };
      return map[year] || "bg-slate-100 text-slate-700 border-slate-200";
    }

    let lastApscMainsPaper = "gs1";
    function renderApscMainsPaperStrip(activeKey) {
      const strip = document.getElementById("apscMainsPaperStrip");
      if (!strip) return;
      const defs = [
        ["gs1", "GS-I (Paper II)", "History, Heritage & Geography"],
        ["gs2", "GS-II (Paper III)", "Polity, Governance & IR"],
        ["gs3", "GS-III (Paper IV)", "Economy, Sci-Tech & Env."],
        ["gs5", "GS-V (Paper VI)", "Assam Specific Studies"],
      ];
      strip.innerHTML = defs.map(([k, title, sub]) => {
        const topics = ALL_TOPICS.filter(t => t.paper === k);
        const done = topics.filter(t => state[t.id] && state[t.id].studied).length;
        const active = k === activeKey;
        return `<button type="button" data-apsc-paper="${k}" class="text-left p-2.5 rounded-lg border transition cursor-pointer ${active ? "bg-indigo-600 border-indigo-700 text-white shadow-sm" : "bg-slate-50 border-slate-200 text-slate-800 hover:bg-indigo-50 hover:border-indigo-300"}">
          <div class="text-xs font-extrabold">${title}</div>
          <div class="text-[10.5px] ${active ? "text-indigo-100" : "text-slate-500"} truncate">${sub}</div>
          <div class="text-[10.5px] font-bold mt-1 ${active ? "text-white" : "text-indigo-700"}">${done}/${topics.length} studied</div>
        </button>`;
      }).join("");
      strip.querySelectorAll("[data-apsc-paper]").forEach(btn => {
        btn.addEventListener("click", () => switchView(btn.getAttribute("data-apsc-paper")));
      });
    }

    // ==================== SHARED NAVIGATION CONFIGURATION (Desktop + Mobile) ====================
    // Single source of truth. Future modules (e.g., Quantitative Aptitude, Reasoning, JE Exams)
    // can be added directly to `primary` or inside a section's `children` array.
    const NAV_CONFIG = {
      brand: {
        title: "Sukapha Studies",
        subtitleDesktop: "APSC & UPSC · Prelims and Mains",
        subtitleMobile: "APSC & UPSC",
        homeView: "dashboard"
      },
      primary: [
        {
          id: "dashboard",
          label: "Dashboard",
          mobileLabel: "Home",
          drawerGroup: "Learn",
          type: "view",
          view: "dashboard",
          bottomBar: true,
          icon: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"></path><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"></path></svg>`
        },
        {
          id: "study-material",
          label: "Study Material",
          mobileLabel: "Study",
          drawerGroup: "Learn",
          type: "view",
          view: "study-material",
          bottomBar: true,
          icon: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`
        },
        {
          id: "practice",
          label: "Practice",
          mobileLabel: "Practice",
          drawerGroup: "Practice",
          type: "group",
          defaultView: "prelims",
          bottomBar: true,
          icon: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9 12l2 2 4-4"></path></svg>`,
          children: [
            { id: "prelims", label: "Prelims GS-I", view: "prelims", matchViews: ["prelims", "question-analytics"] },
            { id: "daily-quiz", label: "Daily Quiz", view: "daily-quiz" },
            { id: "mock", label: "Mock Test", view: "mock" },
            { id: "pyqs", label: "All PYQs", view: "pyqs" }
          ]
        },
        {
          id: "mains",
          label: "Mains",
          mobileLabel: "Mains",
          drawerGroup: "Mains",
          type: "group",
          defaultView: "apsc-mains",
          bottomBar: false,
          icon: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="8" y1="13" x2="16" y2="13"></line><line x1="8" y1="17" x2="13" y2="17"></line></svg>`,
          children: [
            { id: "apsc-mains", label: "APSC Mains", view: "apsc-mains", matchViews: ["apsc-mains", "gs1", "gs2", "gs3", "gs5"] },
            { id: "upsc-mains", label: "UPSC Mains", view: "upsc-mains" },
            { id: "cross", label: "Cross-Paper", view: "cross" }
          ]
        },
        {
          id: "review",
          label: "Review",
          mobileLabel: "Review",
          drawerGroup: "Review",
          type: "group",
          defaultView: "performance",
          bottomBar: true,
          icon: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`,
          children: [
            { id: "performance", label: "Performance", view: "performance" },
            { id: "revision-bank", label: "Revision Bank", view: "revision-bank" }
          ]
        }
      ],
      tools: [
        {
          id: "backup",
          label: "Backup",
          desc: "Save progress JSON",
          action: "triggerBackup",
          icon: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`
        },
        {
          id: "restore",
          label: "Restore",
          desc: "Import backup JSON",
          action: "triggerRestore",
          icon: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>`
        },
        {
          id: "csv",
          label: "CSV",
          desc: "Export master sheet",
          action: "triggerCsv",
          icon: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>`
        },
        {
          id: "print",
          label: "Print",
          desc: "Print current view",
          action: "triggerPrint",
          icon: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>`
        }
      ]
    };

    const navLastChildByGroup = {};
    let toolsMenuOpen = false;
    let mobileMenuOpen = false;

    function resolveNavContext(view) {
      const normalized = ["gs1", "gs2", "gs3", "gs5"].includes(view) ? "apsc-mains" : (view === "question-analytics" ? "prelims" : view);
      for (const item of NAV_CONFIG.primary) {
        if (item.type === "view" && item.view === normalized) {
          return { primary: item, child: null, normalized };
        }
        if (item.type === "group" && Array.isArray(item.children)) {
          for (const ch of item.children) {
            const matches = ch.matchViews ? ch.matchViews.includes(view) || ch.matchViews.includes(normalized) : ch.view === normalized;
            if (matches) {
              return { primary: item, child: ch, normalized };
            }
          }
        }
      }
      return { primary: NAV_CONFIG.primary[0], child: null, normalized };
    }

    function executeNavAction(action) {
      closeToolsMenu();
      closeMobileMenu();
      if (action === "triggerBackup") document.getElementById("btnExportJson")?.click();
      else if (action === "triggerRestore") document.getElementById("inputImportJson")?.click();
      else if (action === "triggerCsv") document.getElementById("btnExportCsv")?.click();
      else if (action === "triggerPrint") document.getElementById("btnPrint")?.click();
      else if (action === "toggleNotepad") document.getElementById("btnToggleNotepad")?.click();
    }

    function updateStickyHeaderOffset() {
      const hdr = document.getElementById("siteHeader");
      if (!hdr) return;
      const h = Math.round(hdr.getBoundingClientRect().height);
      if (h > 0) {
        document.documentElement.style.setProperty("--header-total-h", `${h}px`);
      }
    }

    function toggleToolsMenu(force) {
      const menu = document.getElementById("toolsDropdownMenu");
      const btn = document.getElementById("btnToolsDropdown");
      if (!menu || !btn) return;
      toolsMenuOpen = typeof force === "boolean" ? force : !toolsMenuOpen;
      menu.classList.toggle("is-open", toolsMenuOpen);
      btn.classList.toggle("is-open", toolsMenuOpen);
      btn.setAttribute("aria-expanded", String(toolsMenuOpen));
    }

    function closeToolsMenu() {
      if (toolsMenuOpen) toggleToolsMenu(false);
    }

    function toggleMobileMenu(force) {
      const drawer = document.getElementById("mobileNavDrawer");
      const backdrop = document.getElementById("mobileNavBackdrop");
      const btn = document.getElementById("btnMobileMenuToggle");
      if (!drawer || !backdrop) return;
      mobileMenuOpen = typeof force === "boolean" ? force : !mobileMenuOpen;
      drawer.classList.toggle("is-open", mobileMenuOpen);
      backdrop.classList.toggle("is-open", mobileMenuOpen);
      drawer.setAttribute("aria-hidden", String(!mobileMenuOpen));
      backdrop.setAttribute("aria-hidden", String(!mobileMenuOpen));
      if (btn) btn.setAttribute("aria-expanded", String(mobileMenuOpen));
      document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    }

    function closeMobileMenu() {
      if (mobileMenuOpen) toggleMobileMenu(false);
    }

    function renderSharedNavigation(activeView) {
      const ctx = resolveNavContext(activeView || currentView || NAV_CONFIG.brand.homeView);
      if (ctx.primary && ctx.primary.type === "group" && ctx.child) {
        navLastChildByGroup[ctx.primary.id] = ctx.child.view;
      }

      // 1. Desktop Tier 1 Primary Nav
      const mainNav = document.getElementById("mainNav");
      if (mainNav) {
        mainNav.innerHTML = NAV_CONFIG.primary.map(item => {
          const isActive = ctx.primary && ctx.primary.id === item.id;
          const targetView = item.type === "view" ? item.view : (navLastChildByGroup[item.id] || item.defaultView);
          const dataAttr = item.type === "view" ? `data-view="${item.view}"` : `data-nav-group="${item.id}"`;
          return `<button type="button" ${dataAttr} data-target-view="${targetView}" class="sk-nav-btn ${isActive ? "is-active nav-tab-active" : ""}" ${isActive ? 'aria-current="page"' : ""}>${item.label}</button>`;
        }).join("");
        mainNav.querySelectorAll("button").forEach(btn => {
          btn.addEventListener("click", () => {
            closeToolsMenu();
            switchView(btn.getAttribute("data-target-view"));
          });
        });
      }

      // 2. Desktop Tier 2 Contextual Secondary Nav
      const secBar = document.getElementById("secondaryNavBar");
      const secNav = document.getElementById("secondaryNav");
      if (secBar && secNav) {
        const hasChildren = ctx.primary && ctx.primary.type === "group" && Array.isArray(ctx.primary.children) && ctx.primary.children.length > 0;
        secBar.classList.toggle("has-children", hasChildren);
        if (hasChildren) {
          secNav.innerHTML = ctx.primary.children.map(ch => {
            const isChildActive = ctx.child && ctx.child.id === ch.id;
            return `<button type="button" data-view="${ch.view}" class="sk-subnav-btn ${isChildActive ? "is-active" : ""}" ${isChildActive ? 'aria-current="page"' : ""}>${ch.label}</button>`;
          }).join("");
          secNav.querySelectorAll("button").forEach(btn => {
            btn.addEventListener("click", () => {
              closeToolsMenu();
              switchView(btn.getAttribute("data-view"));
            });
          });
        } else {
          secNav.innerHTML = "";
        }
      }

      // 3. Desktop Tools Dropdown
      const toolsMenu = document.getElementById("toolsDropdownMenu");
      if (toolsMenu && !toolsMenu.dataset.bound) {
        toolsMenu.innerHTML = NAV_CONFIG.tools.map(t => `
          <button type="button" class="sk-tools-item" role="menuitem" data-nav-action="${t.action}">
            <span class="sk-tools-icon">${t.icon}</span>
            <span class="min-w-0">
              <span class="block text-[13px] font-semibold leading-tight text-[#1d2f30]">${t.label}</span>
              <span class="block text-[11px] leading-tight text-[#607371] mt-0.5">${t.desc}</span>
            </span>
          </button>`).join("");
        toolsMenu.querySelectorAll("[data-nav-action]").forEach(btn => {
          btn.addEventListener("click", () => executeNavAction(btn.getAttribute("data-nav-action")));
        });
        toolsMenu.dataset.bound = "1";
      }

      // 4. Mobile Collapsible Drawer (all modules grouped cleanly)
      const drawerBody = document.getElementById("mobileNavDrawerBody");
      if (drawerBody) {
        const groupsOrder = [];
        const groupMap = {};
        NAV_CONFIG.primary.forEach(item => {
          const g = item.drawerGroup || "Modules";
          if (!groupMap[g]) { groupMap[g] = []; groupsOrder.push(g); }
          if (item.type === "view") {
            groupMap[g].push({
              label: item.label,
              view: item.view,
              isActive: ctx.primary && ctx.primary.id === item.id && !ctx.child
            });
          } else if (Array.isArray(item.children)) {
            item.children.forEach(ch => {
              groupMap[g].push({
                label: ch.label,
                view: ch.view,
                isActive: ctx.child && ctx.child.id === ch.id
              });
            });
          }
        });

        const groupsHtml = groupsOrder.map(g => {
          const itemsHtml = groupMap[g].map(entry => `
            <button type="button" data-drawer-view="${entry.view}" class="sk-drawer-item ${entry.isActive ? "is-active" : ""}" ${entry.isActive ? 'aria-current="page"' : ""}>
              <span>${entry.label}</span>
            </button>`).join("");
          return `<div class="sk-drawer-group"><div class="sk-drawer-group-title">${g}</div><div class="space-y-0.5">${itemsHtml}</div></div>`;
        }).join("");

        const toolsHtml = `
          <div class="sk-drawer-group">
            <div class="sk-drawer-group-title">Data &amp; Utilities</div>
            <div class="space-y-0.5">
              ${NAV_CONFIG.tools.map(t => `
                <button type="button" data-drawer-action="${t.action}" class="sk-drawer-item">
                  <span>${t.label}</span>
                  <span class="sk-drawer-item-hint">${t.desc}</span>
                </button>`).join("")}
            </div>
          </div>`;

        drawerBody.innerHTML = groupsHtml + toolsHtml;
        drawerBody.querySelectorAll("[data-drawer-view]").forEach(btn => {
          btn.addEventListener("click", () => {
            closeMobileMenu();
            switchView(btn.getAttribute("data-drawer-view"));
          });
        });
        drawerBody.querySelectorAll("[data-drawer-action]").forEach(btn => {
          btn.addEventListener("click", () => executeNavAction(btn.getAttribute("data-drawer-action")));
        });
      }

      // 5. Mobile Fixed Bottom Navigation Bar (4 primary tabs)
      const bottomNav = document.getElementById("mobileBottomNav");
      if (bottomNav) {
        const bottomItems = NAV_CONFIG.primary.filter(item => item.bottomBar);
        bottomNav.innerHTML = bottomItems.map(item => {
          const isActive = ctx.primary && ctx.primary.id === item.id;
          const targetView = item.type === "view" ? item.view : (navLastChildByGroup[item.id] || item.defaultView);
          return `
            <button type="button" data-bottom-view="${targetView}" class="sk-bottom-btn ${isActive ? "is-active" : ""}" ${isActive ? 'aria-current="page"' : ""}>
              ${item.icon || ""}
              <span class="truncate">${item.mobileLabel || item.label}</span>
            </button>`;
        }).join("");
        bottomNav.querySelectorAll("[data-bottom-view]").forEach(btn => {
          btn.addEventListener("click", () => {
            closeMobileMenu();
            switchView(btn.getAttribute("data-bottom-view"));
          });
        });
      }

      requestAnimationFrame(updateStickyHeaderOffset);
    }

    function syncNavigationState(view) {
      closeToolsMenu();
      renderSharedNavigation(view);
    }

    function initSharedNavigation() {
      const btnTools = document.getElementById("btnToolsDropdown");
      if (btnTools && !btnTools.dataset.bound) {
        btnTools.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleToolsMenu();
        });
        btnTools.dataset.bound = "1";
      }
      const btnMobileMenu = document.getElementById("btnMobileMenuToggle");
      if (btnMobileMenu && !btnMobileMenu.dataset.bound) {
        btnMobileMenu.addEventListener("click", () => toggleMobileMenu());
        btnMobileMenu.dataset.bound = "1";
      }
      const btnCloseMobile = document.getElementById("btnCloseMobileMenu");
      if (btnCloseMobile && !btnCloseMobile.dataset.bound) {
        btnCloseMobile.addEventListener("click", () => closeMobileMenu());
        btnCloseMobile.dataset.bound = "1";
      }
      if (!window.__skNavGlobalBound) {
        document.addEventListener("click", (e) => {
          const wrap = document.getElementById("toolsDropdownWrap");
          if (toolsMenuOpen && wrap && !wrap.contains(e.target)) {
            closeToolsMenu();
          }
        });
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape") {
            closeToolsMenu();
            closeMobileMenu();
          }
        });
        window.addEventListener("resize", () => {
          if (window.innerWidth >= 1024 && mobileMenuOpen) closeMobileMenu();
          if (window.innerWidth < 1024 && toolsMenuOpen) closeToolsMenu();
          updateStickyHeaderOffset();
        });
        const hdr = document.getElementById("siteHeader");
        if (hdr && typeof ResizeObserver === "function") {
          const ro = new ResizeObserver(() => updateStickyHeaderOffset());
          ro.observe(hdr);
        }
        window.__skNavGlobalBound = true;
      }
      renderSharedNavigation(currentView || NAV_CONFIG.brand.homeView);
    }

    function switchView(view) {
      if (view !== "daily-quiz" && typeof pauseDailyQuizTimer === "function") pauseDailyQuizTimer();
      if (view === "apsc-mains") view = lastApscMainsPaper || "gs1";
      const isApscMains = ["gs1", "gs2", "gs3", "gs5"].includes(view);
      if (isApscMains) lastApscMainsPaper = view;
      currentView = view;
      if (typeof syncNavigationState === "function") {
        syncNavigationState(view);
      }
      document.getElementById("view-dashboard").classList.toggle("hidden", view !== "dashboard");
      const smViewEl = document.getElementById("view-study-material"); if (smViewEl) smViewEl.classList.toggle("hidden", view !== "study-material"); if (view === "study-material" && typeof smShowSubView === "function") {
        document.getElementById("polityStudyCentreView")?.classList.add("hidden");
        document.getElementById("economyStudyCentreView")?.classList.add("hidden");
        smShowSubView("hub");
      }
      document.getElementById("view-prelims").classList.toggle("hidden", view !== "prelims");
      const qaViewEl = document.getElementById("view-question-analytics"); if (qaViewEl) qaViewEl.classList.toggle("hidden", view !== "question-analytics");
      document.getElementById("view-revision-bank").classList.toggle("hidden", view !== "revision-bank");
      document.getElementById("view-daily-quiz").classList.toggle("hidden", view !== "daily-quiz");
      document.getElementById("view-mock").classList.toggle("hidden", view !== "mock");
      document.getElementById("view-performance").classList.toggle("hidden", view !== "performance");
      if (view === "mock") mountSharedPerfPanel("mockPerfSlot");
      else if (view === "performance") mountSharedPerfPanel("perfPageSlot");
      document.getElementById("view-paper").classList.toggle("hidden", !isApscMains);
      document.getElementById("view-pyqs").classList.toggle("hidden", view !== "pyqs");
      document.getElementById("view-themes").classList.toggle("hidden", view !== "themes");
      document.getElementById("view-upsc-mains").classList.toggle("hidden", view !== "upsc-mains");

      if (view === "dashboard") renderDashboard();
      else if (view === "daily-quiz") renderDailyQuizView();
      else if (isApscMains) {
        renderApscMainsPaperStrip(view);
        populateSectionFilter(view);
        renderPaperView(view);
      } else if (view === "prelims") renderPrelimsView();
      if (view === "question-analytics" && typeof renderQuestionAnalyticsView === "function") renderQuestionAnalyticsView();
      else if (view === "revision-bank") renderRevisionBankView();
      else if (view === "mock") renderMockView();
      else if (view === "performance") renderMockHistory();
      else if (view === "pyqs") renderGlobalPyqs();
      else if (view === "themes") renderThemesView();
      else if (view === "upsc-mains") renderUpscMainsView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function updateOverallBadge() {
      const total = ALL_TOPICS.length;
      const studied = ALL_TOPICS.filter(t => state[t.id] && state[t.id].studied).length;
      const pct = total ? Math.round((studied / total) * 100) : 0;
      const mb = document.getElementById("mobileOverallBadge");
      if (mb) mb.textContent = `${pct}% done`;
    }

    // ==================== INTERACTIVE PRELIMS PROGRESS PANEL ====================
    let selectedPrePanelKey = "iv";

    const PRE_PANEL_SUBJECTS = [
      { key: "iv",    label: "Indian Polity",          filterTopic: "iv",  assamOnly: false },
      { key: "v",     label: "Economy",                filterTopic: "v",   assamOnly: false },
      { key: "ii",    label: "History & Culture",      filterTopic: "ii",  assamOnly: false },
      { key: "iii",   label: "Geography",              filterTopic: "iii", assamOnly: false },
      { key: "vi",    label: "Environment & Ecology",  filterTopic: "vi",  assamOnly: false },
      { key: "vii",   label: "Science & Technology",   filterTopic: "vii", assamOnly: false },
      { key: "i",     label: "Current Affairs",        filterTopic: "i",   assamOnly: false },
      { key: "assam", label: "Assam-specific GS",      filterTopic: "all", assamOnly: true  },
    ];

    function classifyPreSubTopic(subjKey, m) {
      const sub = (m.topicSub || "").toLowerCase();
      const st = (m.stem || "").toLowerCase();
      const txt = sub + " " + st;
      if (subjKey === "assam") {
        const map = { ii: "Assam History & Culture", iii: "Assam Geography & Rivers", i: "Assam Current Affairs & GK", vi: "Wildlife, Parks & Ecology", v: "Assam Economy & Schemes", iv: "Assam Polity & Governance", vii: "Science & Tech (Assam)" };
        return map[m.topic] || "Assam General Studies";
      }
      if (subjKey === "iv") {
        if (/preamble|constitution|amendment|basic structure|constitutional framework|historical background|constituent/.test(txt)) return "Constitution & Preamble";
        if (/fundamental right|dpsp|directive principle|fundamental dut/.test(txt)) return "Fundamental Rights & DPSP";
        if (/parliament|lok sabha|rajya sabha|money bill|budget|speaker|committee|bill|legislation/.test(txt)) return "Parliament";
        if (/president|prime minister|governor|chief minister|council of minister|cabinet|executive|organs of the state/.test(txt)) return "Union & State Executive";
        if (/supreme court|high court|judiciar|writ|tribunal|judicial review|collegium/.test(txt)) return "Judiciary";
        if (/federal|panchayat|municipa|local|decentral|centre.state|inter.state|73rd|74th/.test(txt)) return "Federalism & Local Government";
        if (/election commission|upsc|cag|finance commission|attorney general|statutory|niti aayog|nhrc|cvc|body|bodies/.test(txt)) return "Constitutional & Statutory Bodies";
        return "Other Polity & Governance";
      }
      if (subjKey === "v") {
        if (/bank|rbi|monetary|repo|interest|inflation|credit|financial system|sebi|stock|bond|insurance/.test(txt)) return "Banking & Financial System";
        if (/fiscal|budget|tax|gst|deficit|public finance|subsid|expenditure|revenue/.test(txt)) return "Public Finance & Fiscal Policy";
        if (/balance of payment|exchange rate|forex|export|import|wto|imf|external|fdi|trade/.test(txt)) return "External Sector & Trade";
        if (/five year|planning|niti|growth|gdp|national income|poverty|unemployment|inclusion|human dev/.test(txt)) return "Growth, Planning & Welfare";
        if (/agricult|msp|food|pds|crop|industry|msme|infrastructure|service/.test(txt)) return "Agriculture & Sectors";
        return "Other Indian Economy";
      }
      if (subjKey === "ii") {
        if (/ancient|indus|harappa|vedic|maurya|gupta|buddh|jain|sangam|chola|ashoka/.test(txt)) return "Ancient Indian History";
        if (/medieval|sultanate|mughal|maratha|bhakti|sufi|vijayanagar|akbar|aurangzeb/.test(txt)) return "Medieval Indian History";
        if (/modern|british|east india|1857|gandhi|congress|freedom|national movement|act of |governor.general|viceroy|quit india/.test(txt)) return "Modern Indian History";
        if (/art|culture|architect|temple|dance|music|paint|literature|sculpture|festival|heritage/.test(txt)) return "Indian Art & Culture";
        return "General & World History";
      }
      if (subjKey === "iii") {
        if (/monsoon|climate|wind|cyclone|ocean|current|earthquake|volcano|plate|atmosphere|physical|landform/.test(txt)) return "Physical Geography";
        if (/river|mountain|pass|plateau|soil|forest|drainage|lake|island|indian geography/.test(txt)) return "Indian Geography";
        if (/map|strait|sea|border|capital|country|continent|latitude|longitude|location/.test(txt)) return "Geography Mapping";
        if (/crop|mineral|coal|petroleum|industry|population|tribal|transport|economic geography|human/.test(txt)) return "Human & Economic Geography";
        return "General Geography";
      }
      if (subjKey === "vi") {
        if (/protected|national park|wildlife|sanctuary|biosphere|tiger|ramsar|wetland|species|iucn|endangered/.test(txt)) return "Protected Areas & Species";
        if (/pollution|degradation|acid rain|smog|e.waste|plastic|deforestation|soil/.test(txt)) return "Environmental Degradation";
        if (/act|legislation|convention|protocol|unfccc|cop|kyoto|paris|cbd|cites|epa/.test(txt)) return "Legislation & Conventions";
        if (/climate|greenhouse|carbon|ozone|global warming|net zero|solar|renewable/.test(txt)) return "Climate Change & Energy";
        return "Ecology & Biodiversity";
      }
      if (subjKey === "vii") {
        if (/physics|light|sound|wave|electric|magnet|force|motion|gravity|energy|optics|nuclear/.test(txt)) return "Physics";
        if (/chemistry|acid|base|salt|element|metal|polymer|gas|reaction|compound|periodic|isotope/.test(txt)) return "Chemistry";
        if (/biology|cell|dna|rna|vitamin|disease|virus|bacteria|hormone|enzyme|plant|blood|human/.test(txt)) return "Biology & Health";
        if (/space|isro|satellite|rocket|orbit|missil|defence|ai|quantum|computer|cyber|biotech|5g/.test(txt)) return "Space, Defence & Tech";
        return "General Science";
      }
      if (subjKey === "i") {
        if (/international|un|nato|brics|g20|asean|quad|summit|bilateral|treaty|war|global/.test(txt)) return "International Relations";
        if (/scheme|yojana|mission|ministry|portal|initiative|award|prize|nobel|padma/.test(txt)) return "Schemes, Awards & Honours";
        if (/defence|exercise|navy|army|air force|aircraft|submarine|radar|drdo/.test(txt)) return "Defence & Exercises";
        if (/index|report|ranking|sport|olympic|cricket|book|author|person|day/.test(txt)) return "Reports, Sports & GK";
        if (/agricult|crop|farm|irrigation|fertilizer/.test(txt)) return "Indian Agriculture";
        return "National Current Affairs & Misc";
      }
      return "General";
    }

    function renderPrelimsProgressPanel() {
      const sWrap = document.getElementById("prelimsSubjectRows");
      const tWrap = document.getElementById("prelimsSubTopicRows");
      const titleEl = document.getElementById("prelimsTopicPanelTitle");
      if (!sWrap || !tWrap) return;

      sWrap.innerHTML = PRE_PANEL_SUBJECTS.map(subj => {
        const list = subj.assamOnly ? PRELIMS_MCQS.filter(m => m.assam) : PRELIMS_MCQS.filter(m => m.topic === subj.key);
        const tot = list.length || 1;
        const st = list.filter(m => state[m.id] && state[m.id].studied).length;
        const rv = list.filter(m => state[m.id] && state[m.id].revised).length;
        const sp = Math.round((st / tot) * 100);
        const rp = Math.round((rv / tot) * 100);
        const active = subj.key === selectedPrePanelKey;
        return `<button type="button" data-pre-panel-subj="${subj.key}" class="w-full text-left grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] gap-3 items-center px-2.5 py-2.5 rounded-lg transition cursor-pointer ${active ? 'bg-[#e8f1ee]' : 'hover:bg-[#f6f9f8]'}">
          <span class="flex items-center justify-between gap-1 text-[12.5px] ${active ? 'font-bold text-[#1d2f30]' : 'font-medium text-[#344947]'} truncate">
            <span class="truncate">${esc(subj.label)}</span>
            ${active ? '<span class="text-[#4e7069] font-bold shrink-0">&rarr;</span>' : ''}
          </span>
          <span class="flex items-center gap-2">
            <span class="flex-1 h-1.5 rounded-full bg-[#e5ece9] overflow-hidden"><span class="block h-full rounded-full bg-[#5d7e76]" style="width:${sp}%"></span></span>
            <span class="text-[11px] font-semibold text-[#1d2f30] w-8 text-right">${sp}%</span>
          </span>
          <span class="flex items-center gap-2">
            <span class="flex-1 h-1.5 rounded-full bg-[#e5ece9] overflow-hidden"><span class="block h-full rounded-full bg-[#3f5e57]" style="width:${rp}%"></span></span>
            <span class="text-[11px] font-semibold text-[#1d2f30] w-8 text-right">${rp}%</span>
          </span>
        </button>`;
      }).join("");

      sWrap.querySelectorAll("[data-pre-panel-subj]").forEach(btn => {
        btn.addEventListener("click", () => {
          selectedPrePanelKey = btn.dataset.prePanelSubj;
          renderPrelimsProgressPanel();
        });
      });

      const activeSubj = PRE_PANEL_SUBJECTS.find(s => s.key === selectedPrePanelKey) || PRE_PANEL_SUBJECTS[0];
      if (titleEl) titleEl.textContent = `${activeSubj.label} — Topic Progress`;
      const openBtn = document.getElementById("btnOpenSelectedPreSubj");
      if (openBtn) {
        openBtn.onclick = () => {
          switchView("prelims");
          const ft = document.getElementById("preFilterTopic");
          const fa = document.getElementById("preFilterAssam");
          const fy = document.getElementById("preFilterYear");
          if (fy) fy.value = "all";
          if (ft) ft.value = activeSubj.filterTopic;
          if (fa) fa.value = activeSubj.assamOnly ? "assam" : "all";
          if (typeof prePage !== "undefined") prePage = 1;
          if (typeof renderPrelimsView === "function") renderPrelimsView();
        };
      }

      const pool = activeSubj.assamOnly ? PRELIMS_MCQS.filter(m => m.assam) : PRELIMS_MCQS.filter(m => m.topic === activeSubj.key);
      const buckets = {};
      pool.forEach(m => {
        const b = classifyPreSubTopic(activeSubj.key, m);
        if (!buckets[b]) buckets[b] = { t: 0, s: 0, r: 0 };
        buckets[b].t++;
        if (state[m.id] && state[m.id].studied) buckets[b].s++;
        if (state[m.id] && state[m.id].revised) buckets[b].r++;
      });
      const rows = Object.entries(buckets).sort((a, b) => b[1].t - a[1].t);
      tWrap.innerHTML = rows.map(([name, d]) => {
        const sp = d.t ? Math.round((d.s / d.t) * 100) : 0;
        const rp = d.t ? Math.round((d.r / d.t) * 100) : 0;
        return `<div class="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)] gap-3 items-center px-2.5 py-2.5">
          <span class="text-[12.5px] font-medium text-[#344947] truncate" title="${esc(name)} (${d.t} Qs)">${esc(name)}</span>
          <span class="flex items-center gap-2">
            <span class="flex-1 h-1.5 rounded-full bg-[#e5ece9] overflow-hidden"><span class="block h-full rounded-full bg-[#5d7e76]" style="width:${sp}%"></span></span>
            <span class="text-[11px] font-semibold text-[#1d2f30] w-8 text-right">${sp}%</span>
          </span>
          <span class="flex items-center gap-2">
            <span class="flex-1 h-1.5 rounded-full bg-[#e5ece9] overflow-hidden"><span class="block h-full rounded-full bg-[#3f5e57]" style="width:${rp}%"></span></span>
            <span class="text-[11px] font-semibold text-[#1d2f30] w-8 text-right">${rp}%</span>
          </span>
        </div>`;
      }).join("");
    }


    function renderDashboard() {
      if (typeof updateDashboardPerfCards === "function") updateDashboardPerfCards();
      const total = ALL_TOPICS.length;
      const studied = ALL_TOPICS.filter(t => state[t.id] && state[t.id].studied).length;
      const revised = ALL_TOPICS.filter(t => state[t.id] && state[t.id].revised).length;
      const sPct = total ? Math.round((studied / total) * 100) : 0;
      const rPct = total ? Math.round((revised / total) * 100) : 0;

      document.getElementById("kpiStudiedPct").textContent = `${sPct}%`;
      document.getElementById("kpiStudiedCount").textContent = `${studied} / ${total}`;
      document.getElementById("kpiStudiedBar").style.width = `${sPct}%`;

      document.getElementById("kpiRevisedPct").textContent = `${rPct}%`;
      document.getElementById("kpiRevisedCount").textContent = `${revised} / ${total}`;
      document.getElementById("kpiRevisedBar").style.width = `${rPct}%`;

      const hiTopics = ALL_TOPICS.filter(t => ["very-high", "high"].includes(getPriority(t.paper, t.pyqs.length).key));
      const hiDone = hiTopics.filter(t => state[t.id] && state[t.id].studied).length;
      const hiPct = hiTopics.length ? Math.round((hiDone / hiTopics.length) * 100) : 0;
      document.getElementById("kpiHighPct").textContent = `${hiPct}%`;
      document.getElementById("kpiHighCount").textContent = `${hiDone} / ${hiTopics.length}`;

      // Live QB counts on minimalist cards
      if (typeof PRELIMS_MCQS !== "undefined") {
        const uCnt = PRELIMS_MCQS.filter(m => m.isUpsc || m.isCds || m.isCapf).length;
        const eCnt = PRELIMS_MCQS.filter(m => !m.assam).length;
        const aCnt = PRELIMS_MCQS.length;
        const elU = document.getElementById("qbCountUpsc"); if (elU) elU.textContent = uCnt.toLocaleString();
        const elE = document.getElementById("qbCountEntire"); if (elE) elE.textContent = eCnt.toLocaleString();
        const elA = document.getElementById("qbCountApsc"); if (elA) elA.textContent = aCnt.toLocaleString();
        const preS = PRELIMS_MCQS.filter(m => state[m.id] && state[m.id].studied).length;
        const preR = PRELIMS_MCQS.filter(m => state[m.id] && state[m.id].revised).length;
        const preSP = aCnt ? Math.round((preS / aCnt) * 100) : 0;
        const preRP = aCnt ? Math.round((preR / aCnt) * 100) : 0;
        const elPS = document.getElementById("dashPreStudied"); if (elPS) elPS.textContent = `${preS.toLocaleString()} / ${aCnt.toLocaleString()}`;
        const elPSP = document.getElementById("dashPreStudiedPct"); if (elPSP) elPSP.textContent = `${preSP}%`;
        const elPB = document.getElementById("dashPreBar"); if (elPB) elPB.style.width = `${preSP}%`;
        const elPR = document.getElementById("dashPreRevised"); if (elPR) elPR.textContent = `${preR.toLocaleString()} / ${aCnt.toLocaleString()}`;
        const elPRP = document.getElementById("dashPreRevisedPct"); if (elPRP) elPRP.textContent = `${preRP}%`;
        const elPRB = document.getElementById("dashPreRevBar"); if (elPRB) elPRB.style.width = `${preRP}%`;
        if (typeof renderPrelimsProgressPanel === "function") renderPrelimsProgressPanel();
      }

      // Minimalist 2x2 APSC Mains Paper Cards
      const shortLabels = { gs1: "GS I", gs2: "GS II", gs3: "GS III", gs5: "GS V" };
      document.getElementById("paperCards").innerHTML = PAPERS.map(p => {
        const pt = p.topics.length;
        const ps = p.topics.filter(t => state[t.id] && state[t.id].studied).length;
        const pr = p.topics.filter(t => state[t.id] && state[t.id].revised).length;
        const sp = pt ? Math.round((ps / pt) * 100) : 0;
        return `
          <button type="button" data-open-paper="${p.key}" class="text-left rounded-lg border border-[#e3eae7] bg-white hover:border-[#9cb2ad] p-3 transition cursor-pointer">
            <div class="flex items-center justify-between text-[12px]">
              <span class="font-bold text-[#1d2f30]">${shortLabels[p.key] || esc(p.label)}</span>
              <span class="font-medium text-[#607371]">${sp}%</span>
            </div>
            <div class="min-bar-track mt-2"><div class="min-bar-fill" style="width:${sp}%"></div></div>
            <div class="flex items-center justify-between text-[10.5px] text-[#607371] mt-1.5">
              <span>${ps}/${pt} studied</span>
              <span>${pr} revised</span>
            </div>
          </button>`;
      }).join("");

      document.querySelectorAll("[data-open-paper]").forEach(btn => {
        btn.addEventListener("click", () => switchView(btn.getAttribute("data-open-paper")));
      });

      // Minimalist 2x2 UPSC Mains Progress & Cards
      if (typeof UPSC_MAINS_PYQS !== "undefined") {
        const umTot = UPSC_MAINS_PYQS.length;
        const umS = UPSC_MAINS_PYQS.filter(q => state[q.id] && state[q.id].studied).length;
        const umR = UPSC_MAINS_PYQS.filter(q => state[q.id] && state[q.id].revised).length;
        const umSP = umTot ? Math.round((umS / umTot) * 100) : 0;
        const umRP = umTot ? Math.round((umR / umTot) * 100) : 0;
        const eSP = document.getElementById("dashUmStudiedPct"); if (eSP) eSP.textContent = `${umSP}%`;
        const eSC = document.getElementById("dashUmStudiedCount"); if (eSC) eSC.textContent = `${umS.toLocaleString()} / ${umTot.toLocaleString()}`;
        const eRP = document.getElementById("dashUmRevisedPct"); if (eRP) eRP.textContent = `${umRP}%`;
        const eRC = document.getElementById("dashUmRevisedCount"); if (eRC) eRC.textContent = `${umR.toLocaleString()} / ${umTot.toLocaleString()}`;

        const umCardsEl = document.getElementById("upscPaperCards");
        if (umCardsEl) {
          const umPapers = [
            { id: "GS-I", lbl: "GS I" },
            { id: "GS-II", lbl: "GS II" },
            { id: "GS-III", lbl: "GS III" },
            { id: "GS-IV", lbl: "GS IV" },
          ];
          umCardsEl.innerHTML = umPapers.map(up => {
            const qs = UPSC_MAINS_PYQS.filter(q => q.paper === up.id);
            const qt = qs.length;
            const qst = qs.filter(q => state[q.id] && state[q.id].studied).length;
            const qrv = qs.filter(q => state[q.id] && state[q.id].revised).length;
            const pct = qt ? Math.round((qst / qt) * 100) : 0;
            return `
              <button type="button" onclick="openUpscMainsPaper('${up.id}')" class="text-left rounded-lg border border-[#e3eae7] bg-white hover:border-[#9cb2ad] p-3 transition cursor-pointer">
                <div class="flex items-center justify-between text-[12px]">
                  <span class="font-bold text-[#1d2f30]">${up.lbl}</span>
                  <span class="font-medium text-[#607371]">${pct}%</span>
                </div>
                <div class="min-bar-track mt-2"><div class="min-bar-fill" style="width:${pct}%"></div></div>
                <div class="flex items-center justify-between text-[10.5px] text-[#607371] mt-1.5">
                  <span>${qst} studied</span>
                  <span>${qrv} revised</span>
                </div>
              </button>`;
          }).join("");
        }
      }

      // Charts
      const pLabels = PAPERS.map(p => p.key.toUpperCase().replace("GS", "GS-"));
      const dRevised = PAPERS.map(p => p.topics.filter(t => state[t.id] && state[t.id].revised).length);
      const dStudiedOnly = PAPERS.map(p => p.topics.filter(t => state[t.id] && state[t.id].studied && !state[t.id].revised).length);
      const dPending = PAPERS.map(p => p.topics.filter(t => !(state[t.id] && state[t.id].studied)).length);

      if (paperChart) paperChart.destroy();
      if (typeof Chart !== "undefined" && document.getElementById("chartPaperProgress")) paperChart = new Chart(document.getElementById("chartPaperProgress"), {
        type: "bar",
        data: {
          labels: pLabels,
          datasets: [
            { label: "Revised", data: dRevised, backgroundColor: "#4f46e5", borderRadius: 4 },
            { label: "Studied Only", data: dStudiedOnly, backgroundColor: "#10b981", borderRadius: 4 },
            { label: "Pending", data: dPending, backgroundColor: "#e2e8f0", borderRadius: 4 }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: { stacked: true, grid: { display: false } },
            y: { stacked: true, beginAtZero: true, ticks: { stepSize: 5 } }
          },
          plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } } }
        }
      });

      const priCounts = { "very-high": 0, "high": 0, "moderate": 0, "unasked": 0 };
      ALL_TOPICS.forEach(t => priCounts[getPriority(t.paper, t.pyqs.length).key]++);
      if (priorityChart) priorityChart.destroy();
      if (typeof Chart !== "undefined" && document.getElementById("chartPriority")) priorityChart = new Chart(document.getElementById("chartPriority"), {
        type: "doughnut",
        data: {
          labels: ["Very High", "High", "Moderate", "Unasked"],
          datasets: [{
            data: [priCounts["very-high"], priCounts["high"], priCounts["moderate"], priCounts["unasked"]],
            backgroundColor: ["#e11d48", "#f59e0b", "#0ea5e9", "#94a3b8"],
            borderWidth: 2,
            borderColor: "#ffffff"
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "62%",
          plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } } }
        }
      });

      // Priority Queue
      const queue = ALL_TOPICS
        .filter(t => !(state[t.id] && state[t.id].studied))
        .sort((a, b) => b.pyqs.length - a.pyqs.length)
        .slice(0, 6);
      const qEl = document.getElementById("priorityQueue");
      if (queue.length === 0) {
        qEl.innerHTML = `<div class="py-6 text-center text-sm font-semibold text-emerald-700">All 92 topics marked Studied! Focus on your Revised column now.</div>`;
      } else {
        qEl.innerHTML = queue.map(t => {
          const p = getPriority(t.paper, t.pyqs.length);
          return `
            <div class="py-2.5 flex items-center justify-between gap-3">
              <div class="min-w-0">
                <div class="flex items-center gap-1.5 mb-0.5">
                  <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">${esc(t.paper.toUpperCase().replace("GS","GS-"))}</span>
                  <span class="text-[10px] font-bold px-1.5 py-0.5 rounded-full border ${p.cls}">${p.label} · ${t.pyqs.length} Qs</span>
                </div>
                <div class="text-xs font-semibold text-slate-800 truncate">${esc(t.num)}. ${esc(t.title)}</div>
              </div>
              <button type="button" data-quick-study="${t.id}" class="shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200">Mark Studied</button>
            </div>`;
        }).join("");
        qEl.querySelectorAll("[data-quick-study]").forEach(btn => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-quick-study");
            if (!state[id]) state[id] = { studied: false, revised: false, note: "" };
            state[id].studied = true;
            saveState();
            updateOverallBadge();
            renderDashboard();
            showToast("Topic marked as Studied.");
          });
        });
      }

      // Cross-Paper Themes preview
      const _dtp = document.getElementById("dashThemePreview"); if (_dtp) _dtp.innerHTML = THEMES.slice(0, 6).map(th => {
        const hitCount = ALL_TOPICS.filter(t => TOPIC_THEMES_MAP[t.id].some(x => x.id === th.id)).length;
        return `
          <button type="button" data-open-theme="${th.id}" class="w-full text-left flex items-center justify-between px-3 py-2 rounded-lg border ${th.color} hover:opacity-90 transition cursor-pointer">
            <span class="text-xs font-bold">${esc(th.name)}</span>
            <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/80">${hitCount} topics</span>
          </button>`;
      }).join("");
      document.querySelectorAll("[data-open-theme]").forEach(btn => {
        btn.addEventListener("click", () => {
          activeThemeId = btn.getAttribute("data-open-theme");
          switchView("themes");
        });
      });

      const preS = PRELIMS_MCQS.filter(m => state[m.id] && state[m.id].studied).length;
      const preR = PRELIMS_MCQS.filter(m => state[m.id] && state[m.id].revised).length;
      const elPS = document.getElementById("dashPreStudied");
      const elPR = document.getElementById("dashPreRevised");
      const elPB = document.getElementById("dashPreBar");
      if (elPS) elPS.textContent = `${preS.toLocaleString()} / ${PRELIMS_MCQS.length.toLocaleString()}`;
      if (elPR) elPR.textContent = `${preR.toLocaleString()} / ${PRELIMS_MCQS.length.toLocaleString()}`;
      if (elPB) elPB.style.width = `${Math.round((preS / PRELIMS_MCQS.length) * 100)}%`;

      updateOverallBadge();
    }

    function populateSectionFilter(paperKey) {
      const p = PAPERS.find(x => x.key === paperKey);
      const sel = document.getElementById("paperFilterSection");
      sel.innerHTML = `<option value="all">All Sections</option>` + p.sections.map(s => `<option value="${esc(s.id)}">${esc(s.short)}</option>`).join("");
    }

    function renderPaperView(paperKey) {
      const p = PAPERS.find(x => x.key === paperKey);
      document.getElementById("paperViewBadge").textContent = p.label;
      document.getElementById("paperViewTitle").textContent = p.short + " Syllabus & PYQ Checklist";
      document.getElementById("paperViewSubtitle").textContent = p.subtitle;

      const sCount = p.topics.filter(t => state[t.id] && state[t.id].studied).length;
      const rCount = p.topics.filter(t => state[t.id] && state[t.id].revised).length;
      document.getElementById("paperStudiedStat").textContent = `${sCount}/${p.topics.length}`;
      document.getElementById("paperRevisedStat").textContent = `${rCount}/${p.topics.length}`;

      const q = document.getElementById("paperSearch").value.trim().toLowerCase();
      const fSec = document.getElementById("paperFilterSection").value;
      const fPri = document.getElementById("paperFilterPriority").value;
      const fYr = document.getElementById("paperFilterYear").value;
      const fSt = document.getElementById("paperFilterStatus").value;

      const filtered = p.topics.filter(t => {
        if (fSec !== "all" && t.section !== fSec) return false;
        if (fPri !== "all" && getPriority(p.key, t.pyqs.length).key !== fPri) return false;
        if (fYr !== "all" && !t.pyqs.some(x => String(x.year) === fYr)) return false;
        const st = state[t.id] || {};
        if (fSt === "pending" && st.studied) return false;
        if (fSt === "studied" && !st.studied) return false;
        if (fSt === "revised" && !st.revised) return false;
        if (fSt === "studied-not-revised" && !(st.studied && !st.revised)) return false;
        if (q) {
          const hit = t.title.toLowerCase().includes(q) || t.num.toLowerCase().includes(q) || t.pyqs.some(x => x.text.toLowerCase().includes(q) || String(x.year).includes(q));
          if (!hit) return false;
        }
        return true;
      });

      const shownQs = filtered.reduce((acc, t) => acc + (fYr === "all" ? t.pyqs.length : t.pyqs.filter(x => String(x.year) === fYr).length), 0);
      document.getElementById("paperResultCount").textContent = `Showing ${filtered.length} of ${p.topics.length} topics (${shownQs} PYQs matched)`;

      const tbody = document.getElementById("paperTableBody");
      const empty = document.getElementById("paperEmpty");
      if (filtered.length === 0) {
        tbody.innerHTML = "";
        empty.classList.remove("hidden");
        return;
      }
      empty.classList.add("hidden");

      const secMap = Object.fromEntries(p.sections.map(s => [s.id, s]));
      let lastSec = null;
      const rows = [];

      filtered.forEach(t => {
        if (t.section !== lastSec) {
          lastSec = t.section;
          rows.push(`<tr class="bg-slate-200 text-slate-900"><td colspan="5" class="py-2 px-4 text-xs font-extrabold uppercase tracking-wide">${esc(secMap[lastSec].name)}</td></tr>`);
        }
        const st = state[t.id] || { studied: false, revised: false, note: "" };
        const pInfo = getPriority(p.key, t.pyqs.length);
        const yrs = [...new Set(t.pyqs.map(x => x.year))].sort((a, b) => b - a);
        const pyqsShow = fYr === "all" ? t.pyqs : t.pyqs.filter(x => String(x.year) === fYr);
        const yearDots = ALL_YEARS.map(yr => {
          const hit = yrs.includes(yr);
          return `<span class="inline-flex flex-col items-center gap-0.5"><span class="w-2 h-2 rounded-full ${hit ? "bg-indigo-600" : "bg-slate-200"}"></span><span class="text-[9px] font-semibold ${hit ? "text-slate-700" : "text-slate-400"}">'${String(yr).slice(2)}</span></span>`;
        }).join("");

        const themeChips = (TOPIC_THEMES_MAP[t.id] || []).slice(0, 3).map(th =>
          `<button type="button" data-chip-theme="${th.id}" class="text-[9.5px] font-semibold px-1.5 py-0.5 rounded border ${th.color} hover:opacity-80">${esc(th.name)}</button>`
        ).join("");

        const pyqHtml = pyqsShow.length === 0
          ? `<div class="text-xs italic text-slate-400">No direct PYQ in 2020–2025. Keep covered as a potential upcoming topic.</div>`
          : `<ul class="space-y-2">${pyqsShow.map(x => `
              <li class="text-xs leading-relaxed text-slate-800 border-b border-dashed border-slate-200 pb-1.5 last:border-b-0 last:pb-0">
                <span class="inline-block px-1.5 py-0.5 mr-1 rounded border text-[10px] font-bold ${getYearPill(x.year)}">${x.year} ${esc(x.qno)} · ${esc(x.marks)}</span>
                ${formatPreStem(x)}
              </li>`).join("")}</ul>`;

        const rowBg = st.revised ? "row-revised" : (st.studied ? "row-studied" : "bg-white hover:bg-slate-50");
        const noteOpen = openNoteIds.has(t.id);

        rows.push(`
          <tr class="${rowBg} align-top transition-colors">
            <td class="py-3 px-4 border-r border-slate-200">
              <div class="text-[12.5px] font-bold text-slate-900 leading-snug"><span class="text-slate-400 mr-1">${esc(t.num)}.</span>${esc(t.title)}</div>
              <div class="flex flex-wrap gap-1 mt-2">${themeChips}</div>
              <button type="button" data-toggle-note="${t.id}" class="no-print mt-2 inline-flex items-center gap-1 text-[10.5px] font-semibold ${st.note ? "text-indigo-700" : "text-slate-400 hover:text-slate-700"}">
                ${st.note ? "✎ Edit note" : "+ Add note"}
              </button>
              ${noteOpen ? `<div class="mt-1.5 no-print"><textarea data-note-input="${t.id}" rows="3" placeholder="Write key facts, committees, examples, or book refs..." class="w-full text-xs p-2 border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400">${esc(st.note || "")}</textarea></div>` : (st.note ? `<div class="mt-1 text-[11px] bg-amber-50/70 border border-amber-200 rounded p-1.5 text-slate-700">${esc(st.note)}</div>` : "")}
            </td>
            <td class="py-3 px-3 border-r border-slate-200 text-center">
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-bold ${pInfo.cls}"><span class="w-1.5 h-1.5 rounded-full ${pInfo.dot}"></span>${pInfo.label}</span>
              <div class="text-xs font-extrabold text-slate-900 mt-1.5">${t.pyqs.length} ${t.pyqs.length === 1 ? "Q" : "Qs"}</div>
              <div class="text-[10px] text-slate-500">${yrs.length}/5 yrs</div>
              <div class="flex justify-center gap-1 mt-2">${yearDots}</div>
            </td>
            <td class="py-3 px-4 border-r border-slate-200">${pyqHtml}</td>
            <td class="py-3 px-2 border-r border-slate-200 text-center">
              <label class="inline-flex flex-col items-center gap-1 cursor-pointer py-1">
                <input type="checkbox" class="cb-custom cb-studied" data-cb-id="${t.id}" data-cb-field="studied" ${st.studied ? "checked" : ""} />
                <span class="text-[10px] font-semibold ${st.studied ? "text-emerald-700" : "text-slate-400"}">${st.studied ? "Done" : "Tick"}</span>
              </label>
            </td>
            <td class="py-3 px-2 text-center">
              <label class="inline-flex flex-col items-center gap-1 cursor-pointer py-1">
                <input type="checkbox" class="cb-custom cb-revised" data-cb-id="${t.id}" data-cb-field="revised" ${st.revised ? "checked" : ""} />
                <span class="text-[10px] font-semibold ${st.revised ? "text-indigo-700" : "text-slate-400"}">${st.revised ? "Done" : "Tick"}</span>
              </label>
            </td>
          </tr>`);
      });

      tbody.innerHTML = rows.join("");

      tbody.querySelectorAll("[data-cb-id]").forEach(cb => {
        cb.addEventListener("change", (e) => {
          const id = e.target.getAttribute("data-cb-id");
          const field = e.target.getAttribute("data-cb-field");
          if (!state[id]) state[id] = { studied: false, revised: false, note: "" };
          state[id][field] = e.target.checked;
          if (field === "revised" && e.target.checked) state[id].studied = true;
          saveState();
          updateOverallBadge();
          renderPaperView(paperKey);
        });
      });

      tbody.querySelectorAll("[data-toggle-note]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-toggle-note");
          if (openNoteIds.has(id)) openNoteIds.delete(id); else openNoteIds.add(id);
          renderPaperView(paperKey);
        });
      });

      tbody.querySelectorAll("[data-note-input]").forEach(ta => {
        ta.addEventListener("input", (e) => {
          const id = e.target.getAttribute("data-note-input");
          if (!state[id]) state[id] = { studied: false, revised: false, note: "" };
          state[id].note = e.target.value;
          saveState();
        });
      });

      tbody.querySelectorAll("[data-chip-theme]").forEach(btn => {
        btn.addEventListener("click", () => {
          activeThemeId = btn.getAttribute("data-chip-theme");
          switchView("themes");
        });
      });
    }

    function renderGlobalPyqs() {
      const q = document.getElementById("globalSearch").value.trim().toLowerCase();
      const fp = document.getElementById("globalPaper").value;
      const fy = document.getElementById("globalYear").value;
      const fm = document.getElementById("globalMarks").value;

      const list = ALL_PYQS.filter(item => {
        if (fp !== "all" && item.paper !== fp) return false;
        if (fy !== "all" && String(item.year) !== fy) return false;
        if (fm !== "all" && item.marks !== fm) return false;
        if (q && !(item.text.toLowerCase().includes(q) || item.topicTitle.toLowerCase().includes(q) || String(item.year).includes(q))) return false;
        return true;
      });

      document.getElementById("globalCount").textContent = `Showing ${list.length} of ${ALL_PYQS.length} verbatim questions`;
      const container = document.getElementById("globalList");
      if (list.length === 0) {
        container.innerHTML = `<div class="bg-white rounded-xl border border-slate-200 py-10 text-center text-sm text-slate-500">No PYQs matched your search.</div>`;
        return;
      }

      container.innerHTML = list.slice(0, 150).map(item => `
        <div class="bg-white rounded-xl border border-slate-200 p-3.5 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900 text-white">${esc(item.paperLabel)}</span>
              <span class="text-[10px] font-bold px-1.5 py-0.5 rounded border ${getYearPill(item.year)}">${item.year} ${esc(item.qno)}</span>
              <span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">${esc(item.marks)}</span>
            </div>
            <button type="button" data-jump-paper="${item.paper}" class="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800">Open in ${esc(item.paper === "prelims" ? "Prelims GS-I" : item.paper.toUpperCase().replace("GS","GS-"))} →</button>
          </div>
          <div class="text-[13px] text-slate-900 leading-relaxed">${formatPreStem(item)}</div>
          ${item.marks === "MCQ" && item.options && !qIsQuarantined(item) ? `
            <div class="mt-2 space-y-1 pl-2 border-l-2 border-slate-200">
              ${["A","B","C","D"].map(L => `<div class="text-xs px-2 py-0.5 rounded text-slate-600"><strong>${L}.</strong> ${qFormatOption(item.options[L])}</div>`).join("")}
            </div>` : ""}
          <div class="text-[11px] text-slate-500 mt-1.5">Topic ${esc(item.topicNum)}: ${esc(item.topicTitle)}</div>
        </div>`).join("") + (list.length > 150 ? `<div class="text-center text-xs text-slate-500 py-3">Showing first 150 results — narrow your search to view specific questions.</div>` : "");

      container.querySelectorAll("[data-jump-paper]").forEach(b => b.addEventListener("click", () => switchView(b.getAttribute("data-jump-paper"))));
    }

    function renderThemesView() {
      document.getElementById("themePills").innerHTML = THEMES.map(th => {
        const active = th.id === activeThemeId;
        const count = ALL_TOPICS.filter(t => TOPIC_THEMES_MAP[t.id].some(x => x.id === th.id)).length;
        return `<button type="button" data-sel-theme="${th.id}" class="px-3 py-1.5 rounded-full text-xs font-bold border transition ${active ? "bg-indigo-600 text-white border-indigo-600" : th.color}">${esc(th.name)} (${count})</button>`;
      }).join("");

      document.querySelectorAll("[data-sel-theme]").forEach(b => {
        b.addEventListener("click", () => { activeThemeId = b.getAttribute("data-sel-theme"); renderThemesView(); });
      });

      const th = THEMES.find(x => x.id === activeThemeId) || THEMES[0];
      const matchedTopics = ALL_TOPICS.filter(t => TOPIC_THEMES_MAP[t.id].some(x => x.id === th.id));

      document.getElementById("themeDetail").innerHTML = `
        <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
          <h3 class="text-base font-extrabold text-slate-900">${esc(th.name)}</h3>
          <p class="text-xs text-slate-600 mt-0.5">${esc(th.desc)}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          ${PAPERS.map(p => {
            const pTopics = matchedTopics.filter(t => t.paper === p.key);
            if (!pTopics.length) return "";
            return `
              <div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
                <div class="flex items-center justify-between mb-2.5 pb-2 border-b border-slate-100">
                  <span class="text-xs font-extrabold text-slate-900">${esc(p.label)}</span>
                  <button type="button" data-theme-jump="${p.key}" class="text-[11px] font-semibold text-indigo-600 hover:underline">Open full paper →</button>
                </div>
                <div class="space-y-3">
                  ${pTopics.map(t => {
                    const relQs = t.pyqs.filter(q => th.keywords.some(kw => q.text.toLowerCase().includes(kw)));
                    const showQs = relQs.length ? relQs : t.pyqs.slice(0, 2);
                    const st = state[t.id] || {};
                    return `
                      <div class="border-l-2 ${st.studied ? "border-emerald-500" : "border-slate-300"} pl-2.5">
                        <div class="flex items-center justify-between gap-2">
                          <div class="text-xs font-bold text-slate-900">${esc(t.num)}. ${esc(t.title)}</div>
                          <span class="text-[10px] font-bold shrink-0 ${st.studied ? "text-emerald-700" : "text-slate-400"}">${st.revised ? "Revised" : (st.studied ? "Studied" : "Pending")}</span>
                        </div>
                        <ul class="mt-1.5 space-y-1">
                          ${showQs.slice(0, 4).map(q => `<li class="text-[11.5px] text-slate-700 leading-snug"><span class="font-bold text-slate-900">${q.year} ${esc(q.qno)}:</span> ${formatPreStem(q)}</li>`).join("")}
                        </ul>
                      </div>`;
                  }).join("")}
                </div>
              </div>`;
          }).join("")}
        </div>`;

      document.querySelectorAll("[data-theme-jump]").forEach(b => b.addEventListener("click", () => switchView(b.getAttribute("data-theme-jump"))));
    }

    // Export / Import / Print / Reset
    document.getElementById("btnExportJson").addEventListener("click", () => {
      const payload = {
        ...state,
        __backupVersion: 3,
        __exportedAt: new Date().toISOString(),
        __trackerState: state,
        __prelimsQuizAttempts: (() => { try { return JSON.parse(localStorage.getItem(PRE_QUIZ_KEY) || "{}"); } catch(e) { return {}; } })(),
        __dailyQuizState: loadDailyQuizState(),
        __dailyQuizHistory: loadDailyQuizHistory(),
        __mockHistoryLegacy: loadMockHistory(),
        __mockFullHistory: loadMockFullHistory(),
        __trackerMeta: (typeof trackerMeta !== "undefined" ? trackerMeta : null),
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "APSC_UPSC_Master_Tracker_Backup.json";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("Complete backup JSON downloaded.");
    });

    document.getElementById("inputImportJson").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed && typeof parsed === "object") {
            if (parsed.__backupVersion >= 2 || parsed.__trackerState) {
              state = parsed.__trackerState || {};
              saveState();
              if (parsed.__prelimsQuizAttempts && typeof parsed.__prelimsQuizAttempts === "object") {
                safeSetStorage(PRE_QUIZ_KEY, JSON.stringify(parsed.__prelimsQuizAttempts));
                if (typeof preQuizAttempts === "object") {
                  Object.keys(preQuizAttempts).forEach(k => delete preQuizAttempts[k]);
                  Object.assign(preQuizAttempts, parsed.__prelimsQuizAttempts);
                }
              }
              if (parsed.__dailyQuizState && typeof parsed.__dailyQuizState === "object") {
                saveDailyQuizState(parsed.__dailyQuizState);
              }
              if (parsed.__dailyQuizHistory && typeof parsed.__dailyQuizHistory === "object") {
                saveDailyQuizHistory(parsed.__dailyQuizHistory);
              }
              if (Array.isArray(parsed.__mockHistoryLegacy)) {
                saveMockHistory(parsed.__mockHistoryLegacy);
              }
              if (Array.isArray(parsed.__mockFullHistory)) {
                saveMockFullHistory(parsed.__mockFullHistory);
              }
              if (parsed.__trackerMeta && typeof parsed.__trackerMeta === "object" && typeof restoreTrackerMeta === "function") {
                restoreTrackerMeta(parsed.__trackerMeta);
              }
            } else {
              // Legacy v1 backup compatibility: preserve all existing quiz/mock keys untouched
              state = parsed;
              saveState();
            }
            if (typeof updateDashboardPerfCards === "function") updateDashboardPerfCards();
            switchView(currentView);
            showToast("Progress and histories restored from backup.");
          }
        } catch (err) {
          showToast("Invalid backup JSON file.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("btnExportCsv").addEventListener("click", () => {
      const escCsv = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
      const rows = [["Paper", "Topic No", "Topic", "Priority", "PYQ Count", "Studied", "Revised", "Notes", "PYQs (Verbatim)"].join(",")];
      ALL_TOPICS.forEach(t => {
        const st = state[t.id] || {};
        const pInfo = getPriority(t.paper, t.pyqs.length).label;
        const pyqStr = t.pyqs.map(q => `[${q.year} ${q.qno} ${q.marks}] ${q.text}`).join(" || ");
        rows.push([escCsv(t.paperLabel), escCsv(t.num), escCsv(t.title), escCsv(pInfo), escCsv(t.pyqs.length), escCsv(st.studied ? "YES" : "NO"), escCsv(st.revised ? "YES" : "NO"), escCsv(st.note || ""), escCsv(pyqStr)].join(","));
      });
      const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "APSC_Mains_All_Papers_Master_Tracker.csv";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("Master CSV exported (Mains + Prelims ready).");
    });

    document.getElementById("btnPrint").addEventListener("click", () => window.print());
    { const _el = document.getElementById("btnViewAllThemesFromDash"); if (_el) _el.addEventListener("click", () => switchView("themes")); }

    const resetModal = document.getElementById("resetModal");
    document.getElementById("btnResetAll").addEventListener("click", () => resetModal.classList.remove("hidden"));
    document.getElementById("btnCancelReset").addEventListener("click", () => resetModal.classList.add("hidden"));
    document.getElementById("btnConfirmReset").addEventListener("click", () => {
      state = {};
      saveState();
      resetModal.classList.add("hidden");
      renderDashboard();
      showToast("All progress reset.");
    });

    // Navigation & filters (primary/secondary/mobile listeners managed via shared NAV_CONFIG)
    ["paperSearch", "paperFilterSection", "paperFilterPriority", "paperFilterYear", "paperFilterStatus"].forEach(id => {
      const el = document.getElementById(id);
      el.addEventListener(el.tagName === "INPUT" ? "input" : "change", () => renderPaperView(currentView));
    });
    document.getElementById("btnClearPaperFilters").addEventListener("click", () => {
      document.getElementById("paperSearch").value = "";
      document.getElementById("paperFilterSection").value = "all";
      document.getElementById("paperFilterPriority").value = "all";
      document.getElementById("paperFilterYear").value = "all";
      document.getElementById("paperFilterStatus").value = "all";
      renderPaperView(currentView);
    });
    ["globalSearch", "globalPaper", "globalYear", "globalMarks"].forEach(id => {
      const el = document.getElementById(id);
      el.addEventListener(el.tagName === "INPUT" ? "input" : "change", renderGlobalPyqs);
    });
    document.getElementById("btnClearGlobal").addEventListener("click", () => {
      document.getElementById("globalSearch").value = "";
      document.getElementById("globalPaper").value = "all";
      document.getElementById("globalYear").value = "all";
      document.getElementById("globalMarks").value = "all";
      renderGlobalPyqs();
    });

    
// Shared rendering contract: plain source text in, escaped structured markup out.
function qText(value) {
  let text = String(value ?? "");
  // Decode known entities without interpreting arbitrary markup; limit recursive encoding.
  for (let i=0;i<2;i++) text=text.replace(/&(?:amp|nbsp|quot|apos|lt|gt|#\d{1,7}|#x[0-9a-fA-F]{1,6});/gi, token=>{
    const name=token.slice(1,-1).toLowerCase();
    const map={amp:"&",nbsp:" ",quot:'"',apos:"'",lt:"<",gt:">"};
    if (Object.prototype.hasOwnProperty.call(map,name)) return map[name];
    const code=name.startsWith("#x")?parseInt(name.slice(2),16):parseInt(name.slice(1),10);
    return code>0&&code<=0x10ffff&&!(code>=0xd800&&code<=0xdfff)?String.fromCodePoint(code):token;
  });
  return text.replace(/\r\n?/g,"\n").replace(/\u00a0/g," ").replace(/\u200b/g,"").trim();
}
function qEscape(value) {
  return qText(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function qMarkupText(text) { return qEscape(text).replace(/\n/g,"<br>"); }
function qMarkers(text, pattern) { return [...text.matchAll(pattern)]; }
function qListTokens(text, kind) {
  const ps={
    num: /(?:^|[\s;|])(?:\((\d{1,2})\)|([1-9]\d?)[.)]|([1-9])\s*,)(?=\s*[^\d\s])\s*/g,
    roman: /(?:^|[\s;|])(?:\(([ivxlcdm]{1,5})\)|([IVXLCDM]{1,5})[.)])(?=\s*\S)\s*/gi,
    alpha: /(?:^|[\s;|])(?:\(([a-hA-H])\)|([a-hA-H])[.)])(?=\s*\S)\s*/g,
  };
  const matches=qMarkers(text,ps[kind]).map(m=>({start:m.index,end:m.index+m[0].length,label:m[1]||m[2]||m[3]}));
  return matches;
}
function qRoman(label) {
  const values=["i","ii","iii","iv","v","vi","vii","viii","ix","x","xi","xii"];
  return values.indexOf(label.toLowerCase())+1;
}
function qOrdinal(label,kind) {
  return kind==="num"?Number(label):kind==="alpha"?label.toLowerCase().charCodeAt(0)-96:qRoman(label);
}
function qSequence(text,kind,min=2) {
  const all=qListTokens(text,kind);
  for(let start=0;start<all.length;start++){
    if(qOrdinal(all[start].label,kind)!==1)continue;
    const out=[all[start]];
    for(let i=start+1;i<all.length;i++){
      const n=qOrdinal(all[i].label,kind);
      if(n===out.length+1){out.push(all[i]);}
      else if(n===1||n>out.length+1){break;}
    }
    if(out.length>=min)return out;
  }
  return null;
}
function qSplitTail(text) {
  // Only separate explicit concluding clauses; leave original wording intact.
  const m=/(?:\s+|\s*[;|]\s*)(?=(?:Which (?:one )?of the (?:above|given|following) (?:statements?|pairs?|assertions?)\b|Which of (?:these|them|the statements|the pairs)\b|Who among (?:them|the following)\b|Select the correct (?:answer|statement|option|code|match)|Choose the correct (?:answer|statement|option|alternative)|How many of the (?:above|given)\b|Which of the statements given above\b|The correct statement\(s\)|The correct statements? (?:is|are)\b|Code\s*:|Codes\s*:))/i.exec(text);
  return m&&m.index>0?[text.slice(0,m.index).trim(),text.slice(m.index).replace(/^[\s;|]+/,"").trim()]:[text.trim(),""];
}
function qSequenceBlocks(text, seq) {
  const items=seq.map((m,i)=>({label:text.slice(m.start,m.end).trim().replace(/[;|]\s*$/,"").trim(),text:text.slice(m.end,i+1<seq.length?seq[i+1].start:text.length).trim().replace(/[;|]\s*$/,"")}));
  const [last,tail]=qSplitTail(items[items.length-1].text);
  items[items.length-1].text=last;
  if(items.some(x=>!x.text))return null;
  return {intro:text.slice(0,seq[0].start).trim(),items,tail};
}
function qFindList(text,kind) {
  const seq=qSequence(text,kind);
  if(!seq)return null;
  return qSequenceBlocks(text,seq);
}
function qParseMatch(text) {
  // Explicit source lists first. Last two headings avoid matching references in instructions.
  const listRE=/\bList\s*[-–—]?\s*(II|I|2|1)\b/gi;
  const headers=[...text.matchAll(listRE)].map(m=>({start:m.index,end:m.index+m[0].length,label:m[0],which:/^(II|2)$/i.test(m[1])?2:1}));
  let one=null,two=null;
  for(let i=headers.length-2;i>=0;i--) if(headers[i].which===1){
    const next=headers.slice(i+1).find(x=>x.which===2);
    if(next){one=headers[i];two=next;break;}
  }
  const kinds=["alpha","num","roman"];
  if(one&&two){
    const a=text.slice(one.end,two.start).trim().replace(/^:\s*/,"");
    const b=text.slice(two.end).trim().replace(/^:\s*/,"");
    // Sequential lists; interleaved row extraction uses a separate branch below.
    for(const ak of kinds)for(const bk of kinds){
      if(ak===bk)continue;
      const left=qFindList(a,ak),right=qFindList(b,bk);
      if(left&&right&&left.items.length>=2&&right.items.length>=2&&!left.tail&&
         !qSequence(a,bk)&&!qSequence(b,ak)){
        return {type:"matching",intro:text.slice(0,one.start).trim(),headers:[one.label+(left.intro?" "+left.intro:""),two.label+(right.intro?" "+right.intro:"")],columns:[left.items,right.items],tail:right.tail};
      }
    }
    // Headings side by side, rows alternating labels. Validate ordinal sequences before splitting.
    if(a.length<160&&!kinds.some(k=>qSequence(a,k))){
      for(const ak of kinds)for(const bk of kinds){
        if(ak===bk)continue;
        let aa=qSequence(b,ak),bb=qSequence(b,bk);
        if(!aa||!bb)continue;
        let all=aa.map(x=>({...x,col:0})).concat(bb.map(x=>({...x,col:1}))).sort((x,y)=>x.start-y.start);
        if(all[0].col!==0||all.some((x,i)=>i&&all[i-1].start===x.start))continue;
        // Require alternating rows, allowing unequal length only at end.
        if(all.slice(0,Math.min(aa.length,bb.length)*2).some((x,i)=>x.col!==i%2))continue;
        const columns=[[],[]]; let tail="";
        all.forEach((m,i)=>{
          let item=b.slice(m.end,i+1<all.length?all[i+1].start:b.length).trim().replace(/[;|]\s*$/,"");
          if(i===all.length-1)[item,tail]=qSplitTail(item);
          columns[m.col].push({label:b.slice(m.start,m.end).trim(),text:item});
        });
        if(columns.some(col=>col.some(x=>!x.text)))continue;
        const lead=b.slice(0,all[0].start).trim(), h=lead.match(/^(\([^)]*\))\s*(\([^)]*\))$/);
        return {type:"matching",intro:text.slice(0,one.start).trim(),headers:[one.label+(h?" "+h[1]:(a?" "+a:"")),two.label+(h?" "+h[2]:(lead?" "+lead:""))],columns,tail};
      }
    }
  }
  // Match prompts with a pipe-delimited first list and dash-separated second list.
  if(/\bmatch\b/i.test(text)){
    const sep=/\s+[—–]\s+(?=\(?1[.)])/g;
    const m=sep.exec(text);
    if(m){const a=text.slice(0,m.index),b=text.slice(m.index+m[0].length);const left=qFindList(a,"alpha"),right=qFindList(b,"num");
      if(left&&right&&!left.tail)return {type:"matching",intro:left.intro,headers:["List I","List II"],columns:[left.items,right.items],tail:right.tail};
    }
  }
  return null;
}
function qParse(stem) {
  const text=qText(stem);
  if(!text)return {type:"empty",text};
  if(/\bmatch\b|\bList\s*[-–—]?\s*I\b/i.test(text)){const m=qParseMatch(text);if(m)return m;}
  const ar=/\bAssertion\s*(?:\(A\))?\s*[:.\-]\s*/i.exec(text),rr=/\bReason\s*(?:\(R\))?\s*[:.\-]\s*/i.exec(text);
  if(ar&&rr&&rr.index>ar.index){let [reason,tail]=qSplitTail(text.slice(rr.index+rr[0].length));return {type:"assertion_reason",intro:text.slice(0,ar.index).trim(),items:[{label:text.slice(ar.index,ar.index+ar[0].length).trim(),text:text.slice(ar.index+ar[0].length,rr.index).trim()},{label:text.slice(rr.index,rr.index+rr[0].length).trim(),text:reason}],tail};}
  const st=[...text.matchAll(/\bStatement\s*[-–— ]?\s*(III|II|IV|I|[1-4])\s*[:.\-]\s*/gi)];
  if(st.length>=2){
    const items=st.map((m,i)=>({label:m[0].trim(),text:text.slice(m.index+m[0].length,i+1<st.length?st[i+1].index:text.length).trim()}));
    const [last,tail]=qSplitTail(items[items.length-1].text);items[items.length-1].text=last;
    if(items.every(i=>i.text))return {type:"statements",intro:text.slice(0,st[0].index).trim(),items,tail};
  }
  // Require a contiguous ordered sequence plus contextual evidence or a question/instruction boundary.
  for(const k of ["num","roman","alpha"]){
    const seq=qSequence(text,k);
    if(!seq)continue;
    const intro=text.slice(0,seq[0].start).trim();
    const ctx=/\b(?:statements?|pairs?|following|arrange|consider|correct|chronolog|match|given|select|choose)\b/i.test(intro)||/[?:]$/.test(intro)||seq[0].start===0||/\n/.test(intro);
    if(!ctx)continue;
    const block=qSequenceBlocks(text,seq);
    if(block)return {...block,type:k==="num"?"numbered_statements":k==="roman"?"roman_statements":"lettered_statements"};
  }
  if(/\b(?:read the following passage|passage given below|comprehension|read the passage)\b/i.test(text))return {type:"passage",text};
  if(/\b(?:following figure|figure below|following diagram|diagram below|following graph|graph below|following chart|table below|given diagram)\b/i.test(text))return {type:"figure_or_table",text};
  if(/\bmatch\b.*\b(?:list|following)\b/i.test(text)&&/\blist\b/i.test(text))return {type:"matching_fallback",text};
  return {type:"plain",text};
}
function qRenderParsed(p) {
  const paragraph=(t,cls="qf-intro")=>t?'<div class="'+cls+'">'+qMarkupText(t)+'</div>':"";
  const rows=items=>items.map(x=>'<div class="qf-entry"><span class="qf-marker">'+qEscape(x.label)+'</span><span class="qf-itemtext">'+qMarkupText(x.text)+'</span></div>').join("");
  if(p.type==="matching")return paragraph(p.intro)+'<div class="qf-match" role="group" aria-label="Matching lists">'+p.columns.map((c,i)=>'<div class="qf-match-col"><div class="qf-match-heading">'+qEscape(p.headers[i])+'</div>'+rows(c)+'</div>').join("")+'</div>'+paragraph(p.tail,"qf-tail");
  if(p.items)return paragraph(p.intro)+'<div class="qf-statements">'+rows(p.items)+'</div>'+paragraph(p.tail,"qf-tail");
  return paragraph(p.text||"Question text unavailable.","qf-plain");
}
function qIsQuarantined(q) {return Boolean(q && q.qaStatus==="needs_source_review");}
function qReviewBanner(q) {
  if(!qIsQuarantined(q))return "";
  return '<div class="qf-review" role="status"><strong>Transcription review required</strong><div>'+qEscape(q.qaReason||"This question requires source verification.")+'</div><div>Not eligible for new scored tests. Original text retained for audit.</div></div>';
}
function formatPreStem(input) {
  const q=typeof input==="object"&&input!==null?input:null;
  const text=q?(q.stem??q.text):input;
  if(qIsQuarantined(q)){
    return '<div class="qf">'+qReviewBanner(q)+'<details class="qf-source"><summary>View original text (unverified)</summary>'+qRenderParsed({type:"plain",text:qText(text)})+'</details></div>';
  }
  const note=q&&q.qaStatus==="reconstructed_secondary"?'<div class="qf-source-note">Transcription recovered from a published reproduction; original official scan not independently verified. Historical attempts are retained as saved.</div>':q&&q.qaStatus==="reconstructed_source"?'<div class="qf-source-note">Source transcription updated. Historical attempts are retained as saved.</div>':"";
  return '<div class="qf">'+qRenderParsed(qParse(text))+note+'</div>';
}
function qFormatOption(value){return '<span class="qf-option">'+qMarkupText(value||"Option unavailable")+'</span>';}
function qEligible(q) {
  return Boolean(q&&!q.defective&&!qIsQuarantined(q)&&!["unverified","dropped","defective_ocr","defective_withdrawn"].includes(q.answerStatus)&&!/\b(question dropped|dropped by|cancelled question|ambiguous question)\b/i.test(String(q.stem||"")+" "+String(q.expl||""))&&/^[ABCD]$/.test(q.answer||"")&&String(q.stem||"").trim().length>=10&&["A","B","C","D"].every(k=>qText(q.options?.[k]).length>0));
}

    function initPrelimsControls() {
      const sel = document.getElementById("preFilterTopic");
      if (sel && sel.options.length <= 1) {
        PRELIMS_TOPICS.forEach(t => {
          const opt = document.createElement("option");
          opt.value = t.key;
          opt.textContent = t.short;
          sel.appendChild(opt);
        });
      }
      const ySel = document.getElementById("preFilterYear");
      if (ySel && !ySel.querySelector("optgroup") && typeof PRELIMS_EXAMS !== "undefined") {
        const grpCce = document.createElement("optgroup");
        grpCce.label = "CCE Prelims (12 Papers)";
        const grpAll = document.createElement("optgroup");
        grpAll.label = "Allied APSC GS (20 Papers)";
        PRELIMS_EXAMS.forEach(ex => {
          const opt = document.createElement("option");
          opt.value = "exam:" + ex.name;
          opt.textContent = `${ex.name} (${ex.count})`;
          (ex.isCce ? grpCce : grpAll).appendChild(opt);
        });
        ySel.appendChild(grpCce);
        ySel.appendChild(grpAll);
        if (typeof UPSC_PRELIMS_EXAMS !== "undefined") {
          const grpUpsc = document.createElement("optgroup");
          grpUpsc.label = "UPSC Prelims (1995–2026)";
          UPSC_PRELIMS_EXAMS.forEach(ex => {
            const opt = document.createElement("option");
            opt.value = "exam:" + ex.name;
            opt.textContent = `${ex.name} (${ex.count})`;
            grpUpsc.appendChild(opt);
          });
          ySel.appendChild(grpUpsc);
        }
        if (typeof CDS_PRELIMS_EXAMS !== "undefined") {
          const grpCds = document.createElement("optgroup");
          grpCds.label = "UPSC CDSE GK (2007–2026)";
          CDS_PRELIMS_EXAMS.forEach(ex => {
            const opt = document.createElement("option");
            opt.value = "exam:" + ex.name;
            opt.textContent = `${ex.name} (${ex.count})`;
            grpCds.appendChild(opt);
          });
          ySel.appendChild(grpCds);
        }
        if (typeof CAPF_PRELIMS_EXAMS !== "undefined") {
          const grpCapf = document.createElement("optgroup");
          grpCapf.label = "UPSC CAPF (AC) Paper I (2015–2025)";
          CAPF_PRELIMS_EXAMS.forEach(ex => {
            const opt = document.createElement("option");
            opt.value = "exam:" + ex.name;
            opt.textContent = `${ex.name} (${ex.count})`;
            grpCapf.appendChild(opt);
          });
          ySel.appendChild(grpCapf);
        }
        if (typeof NDA_PRELIMS_EXAMS !== "undefined") {
          const grpNda = document.createElement("optgroup");
          grpNda.label = "UPSC NDA GAT GK (2022–2025)";
          NDA_PRELIMS_EXAMS.forEach(ex => {
            const opt = document.createElement("option");
            opt.value = "exam:" + ex.name;
            opt.textContent = `${ex.name} (${ex.count})`;
            grpNda.appendChild(opt);
          });
          ySel.appendChild(grpNda);
        }
      }
      const strip = document.getElementById("preTopicStrip");
      if (strip) {
        strip.innerHTML = PRELIMS_TOPICS.map(t => {
          const qs = PRELIMS_MCQS.filter(m => m.topic === t.key);
          const ac = qs.filter(m => m.assam).length;
          return `<button type="button" data-pre-topic-pill="${t.key}" class="text-left p-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-rose-300 transition cursor-pointer">
            <div class="text-[10px] font-bold text-slate-600 truncate">${esc(t.short)}</div>
            <div class="text-xs font-extrabold text-slate-900 mt-0.5">${qs.length} <span class="text-[10px] font-semibold text-rose-700">(${ac} Assam)</span></div>
          </button>`;
        }).join("");
        strip.querySelectorAll("[data-pre-topic-pill]").forEach(btn => {
          btn.addEventListener("click", () => {
            document.getElementById("preFilterTopic").value = btn.getAttribute("data-pre-topic-pill");
            prePage = 1;
            renderPrelimsView();
          });
        });
      }
    }

    
    let preMicroDropdownOpen = false;
    let preMicroSearchQuery = "";
    const preMicroExpandedParents = new Set();

    function getRefinedSubjectTaxonomy(subject) {
      if (subject === "iv" && typeof POLITY_TAXONOMY !== "undefined") return { parents: POLITY_TAXONOMY.parent_topics, parentKey: "polityParentId", microKey: "polityMicroId", moduleKey: "polityRecallModuleId", label: "Indian Polity" };
      if (subject === "v" && typeof ECONOMY_TAXONOMY !== "undefined") return { parents: ECONOMY_TAXONOMY.parent_topics, parentKey: "economyParentId", microKey: "economyMicroId", moduleKey: "economyRecallModuleId", label: "Economics" };
      if (subject === "iii" && typeof GEOGRAPHY_TAXONOMY !== "undefined") return { parents: GEOGRAPHY_TAXONOMY.parent_topics, parentKey: "geographyParentId", microKey: "geographyMicroId", moduleKey: "geographyRecallModuleId", label: "Geography" };
      if (subject === "vi" && typeof ENVIRONMENT_TAXONOMY !== "undefined") return { parents: ENVIRONMENT_TAXONOMY.parent_topics, parentKey: "environmentParentId", microKey: "environmentMicroId", moduleKey: "environmentRecallModuleId", label: "Environment" };
      if (subject === "ii" && typeof HISTORY_TAXONOMY !== "undefined") return { parents: HISTORY_TAXONOMY.parent_topics, parentKey: "historyParentId", microKey: "historyMicroId", moduleKey: "historyRecallModuleId", label: "History & Culture" };
      if (subject === "vii" && typeof SCIENCE_TAXONOMY !== "undefined") return { parents: SCIENCE_TAXONOMY.parent_topics, parentKey: "scienceParentId", microKey: "scienceMicroId", moduleKey: "scienceRecallModuleId", label: "Science & Tech" };
      return null;
    }

    function getRefinedMicroId(q, tax) { return q[tax.microKey] || q[tax.moduleKey] || ""; }

    function getMicrotopicScopePool(excludeMicrotopic) {
      if (typeof getPrelimsFilteredSet === "function") {
        // Compute pool respecting all active filters except the microtopic filter itself
        const mSel = document.getElementById("preFilterMicrotopic");
        const savedFm = mSel ? mSel.value : "all";
        if (excludeMicrotopic && mSel) mSel.value = "all";
        const scoped = getPrelimsFilteredSet();
        if (excludeMicrotopic && mSel) mSel.value = savedFm;
        return scoped;
      }
      return (typeof getQbPool === "function" && typeof preQb !== "undefined") ? getQbPool(preQb) : PRELIMS_MCQS;
    }

    function getActiveMicrotopicLabel(val) {
      if (!val || val === "all") return "";
      if (val.startsWith("POL-M") && typeof POLITY_RECALL_BANK !== "undefined" && POLITY_RECALL_BANK.modules[val]) {
        return POLITY_RECALL_BANK.modules[val].title;
      }
      if (val.startsWith("ECO-M") && typeof ECONOMY_RECALL_BANK !== "undefined" && ECONOMY_RECALL_BANK.modules[val]) {
        return ECONOMY_RECALL_BANK.modules[val].title;
      }
      if (val.startsWith("GEO-M") && typeof GEOGRAPHY_RECALL_BANK !== "undefined" && GEOGRAPHY_RECALL_BANK.modules[val]) {
        return GEOGRAPHY_RECALL_BANK.modules[val].title;
      }
      if (val.startsWith("ENV-M") && typeof ENVIRONMENT_RECALL_BANK !== "undefined" && ENVIRONMENT_RECALL_BANK.modules[val]) {
        return ENVIRONMENT_RECALL_BANK.modules[val].title;
      }
      if (val.startsWith("SCI-M") && typeof SCIENCE_RECALL_BANK !== "undefined" && SCIENCE_RECALL_BANK.modules[val]) {
        return SCIENCE_RECALL_BANK.modules[val].title;
      }
      return val;
    }

    function populateMicrotopicSelect() {
      const mSel = document.getElementById("preFilterMicrotopic");
      const tSel = document.getElementById("preFilterTopic");
      if (!mSel || typeof PRELIMS_MICROTOPICS === "undefined") return;
      const ft = preSubject || (tSel ? tSel.value : "all");
      if (tSel && tSel.value !== ft) tSel.value = ft;
      const prev = mSel.value || "all";
      const pool = getMicrotopicScopePool(true);
      mSel.innerHTML = '<option value="all">All Microtopics</option>';
      const topics = ft === "all" ? PRELIMS_TOPICS : PRELIMS_TOPICS.filter(t => t.key === ft);
      function appendOptions(label, options) {
        if (!options.length) return;
        const group = label ? document.createElement("optgroup") : mSel;
        if (label) group.label = label;
        for (const item of options) {
          const opt = document.createElement("option");
          opt.value = item.id;
          opt.textContent = item.label + " (" + item.count + ")";
          group.appendChild(opt);
        }
        if (label) mSel.appendChild(group);
      }
      for (const t of topics) {
        const tax = getRefinedSubjectTaxonomy(t.key);
        const counts = {};
        for (const m of pool) {
          if (m.topic !== t.key) continue;
          const mid = tax ? getRefinedMicroId(m, tax) : (m.microtopic || "");
          if (mid) counts[mid] = (counts[mid] || 0) + 1;
        }
        if (tax) {
          for (const parent of tax.parents) {
            const options = (parent.microtopics || []).filter(mt => counts[mt.microtopic_id]).map(mt => ({id:mt.microtopic_id, label:mt.title, count:counts[mt.microtopic_id]}));
            appendOptions((ft === "all" ? tax.label + " / " : "") + parent.title, options);
          }
        } else {
          appendOptions(ft === "all" ? t.short : "", Object.entries(counts).map(([id,count]) => ({id,label:id,count})));
        }
      }
      mSel.value = Array.from(mSel.options).some(o => o.value === prev) ? prev : "all";
    }

    function closeMicrotopicDropdown() {
      preMicroDropdownOpen = false;
      const panel = document.getElementById("preMicroDropdownPanel");
      const btn = document.getElementById("preMicroDropdownBtn");
      if (panel) panel.classList.add("hidden");
      if (btn) btn.setAttribute("aria-expanded", "false");
    }

    function renderMicrotopicStrip() {
      const strip = document.getElementById("preMicrotopicStrip");
      const tSel = document.getElementById("preFilterTopic");
      const mSel = document.getElementById("preFilterMicrotopic");
      if (!strip || !tSel || !mSel || typeof PRELIMS_MICROTOPICS === "undefined") return;

      const ft = (typeof preSubject !== "undefined" && preSubject) ? preSubject : (tSel.value || "all");
      const fm = mSel.value || "all";
      const pool = getMicrotopicScopePool(true);

      // Compute available microtopic count & structure using the active scope/filters
      let totalMicroCount = 0;
      let totalQuestionsCount = pool.length;
      const refinedTax = getRefinedSubjectTaxonomy(ft);
      const isRefined = Boolean(refinedTax);
      const refinedMicroCounts = {};
      const genericMicroCounts = {};
      if (isRefined) {
        for (const m of pool) {
          if (m.topic !== ft) continue;
          const id = getRefinedMicroId(m, refinedTax);
          if (id) refinedMicroCounts[id] = (refinedMicroCounts[id] || 0) + 1;
        }
        for (const pt of refinedTax.parents) {
          for (const mt of pt.microtopics || []) if (refinedMicroCounts[mt.microtopic_id]) totalMicroCount++;
        }
      } else {
        const topics = ft === "all" ? PRELIMS_TOPICS : PRELIMS_TOPICS.filter(t => t.key === ft);
        for (const t of topics) {
          const tax = getRefinedSubjectTaxonomy(t.key);
          const counts = {};
          for (const m of pool) {
            if (m.topic !== t.key) continue;
            const id = tax ? getRefinedMicroId(m,tax) : (m.microtopic || "");
            if (id) counts[id] = (counts[id] || 0) + 1;
          }
          if (tax) {
            for (const pt of tax.parents) for (const mt of pt.microtopics || []) {
              const id = mt.microtopic_id;
              if (counts[id]) {
                totalMicroCount++;
                genericMicroCounts[t.key+"||"+id] = {label:mt.title,value:id,count:counts[id],group:t.short};
              }
            }
          } else {
            for (const [id,count] of Object.entries(counts)) {
              totalMicroCount++;
              genericMicroCounts[t.key+"||"+id] = {label:id,value:id,count,group:t.short};
            }
          }
        }
      }

      const activeLabel = getActiveMicrotopicLabel(fm);
      strip.classList.remove("hidden");

      const searchVal = (preMicroSearchQuery || "").trim().toLowerCase();
      let listBodyHtml = "";

      if (isRefined) {
        refinedTax.parents.forEach(pt => {
          const allMts = (pt.microtopics || []).filter(mt => (refinedMicroCounts[mt.microtopic_id] || 0) > 0);
          if (!allMts.length) return;
          const matchingMts = searchVal
            ? allMts.filter(mt => mt.title.toLowerCase().includes(searchVal) || pt.title.toLowerCase().includes(searchVal) || (mt.primary_articles || "").toLowerCase().includes(searchVal))
            : allMts;
          if (!matchingMts.length) return;
          const pCnt = allMts.reduce((s, mt) => s + (refinedMicroCounts[mt.microtopic_id] || 0), 0);
          const hasSelectedChild = allMts.some(mt => mt.microtopic_id === fm);
          const isExpanded = Boolean(searchVal) || preMicroExpandedParents.has(pt.topic_id) || hasSelectedChild;

          listBodyHtml += `
            <div class="border-b border-[#eef2f1] last:border-b-0">
              <button type="button" data-micro-parent-toggle="${esc(pt.topic_id)}" class="pol-micro-parent-btn">
                <span class="flex items-center gap-1.5 min-w-0">
                  <span class="text-[10px] text-[#5a6f6c] shrink-0">${isExpanded ? "▾" : "▸"}</span>
                  <span class="truncate">${esc(pt.title)}</span>
                </span>
                <span class="text-[11px] font-semibold text-[#5a6f6c] tabular-nums shrink-0">${pCnt}</span>
              </button>
              <div class="pol-micro-group-body ${isExpanded ? "" : "hidden"}">
                ${matchingMts.map(mt => {
                  const isSel = fm === mt.microtopic_id;
                  const cnt = refinedMicroCounts[mt.microtopic_id] || 0;
                  return `<button type="button" data-micro-select="${esc(mt.microtopic_id)}" class="pol-micro-row ${isSel ? "is-selected" : ""}">
                    <span class="truncate">${isSel ? "✓ " : ""}${esc(mt.title)}</span>
                    <span class="text-[11px] tabular-nums shrink-0 ${isSel ? "text-[#cfe0dd]" : "text-[#607371]"}">${cnt}</span>
                  </button>`;
                }).join("")}
              </div>
            </div>`;
        });
      } else {
        const items = Object.values(genericMicroCounts);
        const filteredItems = searchVal
          ? items.filter(it => it.label.toLowerCase().includes(searchVal) || it.group.toLowerCase().includes(searchVal))
          : items;
        if (ft === "all") {
          const byGrp = {};
          filteredItems.forEach(it => { (byGrp[it.group] = byGrp[it.group] || []).push(it); });
          Object.entries(byGrp).forEach(([grp, arr]) => {
            listBodyHtml += `<div class="px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-wider text-[#607371] bg-[#f8faf9] border-y border-[#eef2f1]">${esc(grp)}</div>`;
            listBodyHtml += arr.map(it => {
              const isSel = fm === it.value;
              return `<button type="button" data-micro-select="${esc(it.value)}" class="pol-micro-row ${isSel ? "is-selected" : ""}" style="padding-left:12px;">
                <span class="truncate">${isSel ? "✓ " : ""}${esc(it.label)}</span>
                <span class="text-[11px] tabular-nums shrink-0 ${isSel ? "text-[#cfe0dd]" : "text-[#607371]"}">${it.count}</span>
              </button>`;
            }).join("");
          });
        } else {
          listBodyHtml = filteredItems.map(it => {
            const isSel = fm === it.value;
            return `<button type="button" data-micro-select="${esc(it.value)}" class="pol-micro-row ${isSel ? "is-selected" : ""}" style="padding-left:12px;">
              <span class="truncate">${isSel ? "✓ " : ""}${esc(it.label)}</span>
              <span class="text-[11px] tabular-nums shrink-0 ${isSel ? "text-[#cfe0dd]" : "text-[#607371]"}">${it.count}</span>
            </button>`;
          }).join("");
        }
      }

      if (!listBodyHtml) {
        listBodyHtml = `<div class="px-3 py-5 text-center text-[12px] text-[#607371]">No microtopics match "${esc(preMicroSearchQuery)}".</div>`;
      }

      strip.innerHTML = `
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" id="preMicroDropdownBtn" aria-expanded="${preMicroDropdownOpen ? "true" : "false"}" aria-controls="preMicroDropdownPanel"
            class="pol-micro-btn ${fm !== "all" ? "is-active" : ""}">
            <span>Microtopics (${totalMicroCount})</span>
            <span class="text-[11px] opacity-80">▾</span>
          </button>
          ${fm !== "all" ? `
            <span class="pol-micro-chip">
              <span class="truncate max-w-[260px] sm:max-w-[380px]">${esc(activeLabel)}</span>
              <button type="button" id="preMicroClearOnlyBtn" title="Clear microtopic filter" class="text-[#5a6f6c] hover:text-[#9c3434] font-bold leading-none px-0.5 cursor-pointer">×</button>
            </span>` : ""}
        </div>
        <div id="preMicroDropdownPanel" class="${preMicroDropdownOpen ? "" : "hidden"} pol-micro-panel mt-1.5">
          <div class="p-2 border-b border-[#e5ecea] bg-[#fafcfb] sticky top-0 z-10">
            <input type="text" id="preMicroSearchInput" value="${esc(preMicroSearchQuery)}" placeholder="Search microtopic..." class="pol-micro-search" />
          </div>
          <div class="border-b border-[#e5ecea]">
            <button type="button" data-micro-select="all" class="pol-micro-row ${fm === "all" ? "is-selected" : ""}" style="padding-left:12px;font-weight:600;border-bottom:1px solid #e5ecea;">
              <span>${fm === "all" ? "✓ " : ""}All Microtopics</span>
              <span class="text-[11px] tabular-nums ${fm === "all" ? "text-[#cfe0dd]" : "text-[#607371]"}">${totalQuestionsCount.toLocaleString()}</span>
            </button>
          </div>
          <div class="pol-micro-scroll">${listBodyHtml}</div>
        </div>
      `;

      const ddBtn = document.getElementById("preMicroDropdownBtn");
      if (ddBtn) {
        ddBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          preMicroDropdownOpen = !preMicroDropdownOpen;
          const panel = document.getElementById("preMicroDropdownPanel");
          if (panel) panel.classList.toggle("hidden", !preMicroDropdownOpen);
          ddBtn.setAttribute("aria-expanded", preMicroDropdownOpen ? "true" : "false");
          if (preMicroDropdownOpen) {
            const inp = document.getElementById("preMicroSearchInput");
            if (inp) setTimeout(() => inp.focus(), 10);
          }
        });
      }

      const clearOnlyBtn = document.getElementById("preMicroClearOnlyBtn");
      if (clearOnlyBtn) {
        clearOnlyBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          mSel.value = "all";
          prePage = 1;
          preFocusIdx = 0;
          closeMicrotopicDropdown();
          renderPrelimsView();
        });
      }

      const searchInp = document.getElementById("preMicroSearchInput");
      if (searchInp) {
        searchInp.addEventListener("input", (e) => {
          preMicroSearchQuery = e.target.value;
          const caret = e.target.selectionStart;
          renderMicrotopicStrip();
          const newInp = document.getElementById("preMicroSearchInput");
          if (newInp) {
            newInp.focus();
            try { newInp.setSelectionRange(caret, caret); } catch (err) {}
          }
        });
        searchInp.addEventListener("click", e => e.stopPropagation());
      }

      strip.querySelectorAll("[data-micro-parent-toggle]").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const pid = btn.getAttribute("data-micro-parent-toggle");
          if (preMicroExpandedParents.has(pid)) preMicroExpandedParents.delete(pid);
          else preMicroExpandedParents.add(pid);
          renderMicrotopicStrip();
        });
      });

      strip.querySelectorAll("[data-micro-select]").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const val = btn.getAttribute("data-micro-select");
          mSel.value = val;
          preMicroSearchQuery = "";
          prePage = 1;
          preFocusIdx = 0;
          closeMicrotopicDropdown();
          renderPrelimsView();
        });
      });
    }

    document.addEventListener("click", (e) => {
      if (!preMicroDropdownOpen) return;
      const strip = document.getElementById("preMicrotopicStrip");
      if (strip && !strip.contains(e.target)) closeMicrotopicDropdown();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && preMicroDropdownOpen) closeMicrotopicDropdown();
    });

    function renderPrelimsView() {
      initPrelimsControls();
      populateMicrotopicSelect();
      renderMicrotopicStrip();
      const sCount = PRELIMS_MCQS.filter(m => state[m.id] && state[m.id].studied).length;
      const rCount = PRELIMS_MCQS.filter(m => state[m.id] && state[m.id].revised).length;
      document.getElementById("preStudiedStat").textContent = `${sCount}/${PRELIMS_MCQS.length.toLocaleString()}`;
      document.getElementById("preRevisedStat").textContent = `${rCount}/${PRELIMS_MCQS.length.toLocaleString()}`;

      const attemptKeys = Object.keys(preQuizAttempts);
      const correctCount = attemptKeys.filter(id => {
        const m = PRELIMS_MCQS.find(x => x.id === id);
        return m && preQuizAttempts[id].solved;
      }).length;
      document.getElementById("preScoreStat").textContent = `${correctCount}/${attemptKeys.length}`;

      const q = document.getElementById("preSearch").value.trim().toLowerCase();
      const ft = document.getElementById("preFilterTopic").value;
      const fm = (document.getElementById("preFilterMicrotopic") || {}).value || "all";
      const fy = document.getElementById("preFilterYear").value;
      const fa = document.getElementById("preFilterAssam").value;
      const fs = document.getElementById("preFilterStatus").value;

      const filtered = PRELIMS_MCQS.filter(m => {
        if (ft !== "all" && m.topic !== ft) return false;
        if (fm !== "all" && (m.microtopic || "") !== fm) return false;
        if (fy === "group:apsc" && m.isUpsc) return false;
        else if (fy === "group:upsc_qb" && !(m.isUpsc || m.isCds || m.isCapf)) return false;
        else if (fy === "group:entire_qb" && m.assam) return false;
        else if (fy === "group:cds" && !m.isCds) return false;
        else if (fy === "group:capf" && !m.isCapf) return false;
        else if (fy === "group:nda" && !m.isNda) return false;
        else if (fy === "group:apsc" && (m.isUpsc || m.isCds || m.isCapf || m.isNda)) return false;
        else if (fy === "group:upsc" && !m.isUpsc) return false;
        else if (fy === "group:cce" && !m.isCce) return false;
        else if (fy === "group:allied" && (m.isCce || m.isUpsc)) return false;
        else if (fy.startsWith("exam:") && m.exam !== fy.slice(5)) return false;
        if (fa === "assam" && !m.assam) return false;
        if (fa === "non-assam" && m.assam) return false;
        const st = state[m.id] || {};
        if (fs === "pending" && st.studied) return false;
        if (fs === "studied" && !st.studied) return false;
        if (fs === "revised" && !st.revised) return false;
        if (fs === "studied-not-revised" && !(st.studied && !st.revised)) return false;
        if (q) {
          const hay = (m.exam + " q" + m.qnum + " " + m.stem + " " + Object.values(m.options).join(" ") + " " + m.topicFull + " " + (m.microtopic || "")).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const totalPages = Math.max(1, Math.ceil(filtered.length / PRE_PER_PAGE));
      if (prePage > totalPages) prePage = totalPages;
      const start = (prePage - 1) * PRE_PER_PAGE;
      const slice = filtered.slice(start, start + PRE_PER_PAGE);

      document.getElementById("preResultCount").textContent =
        `Showing ${filtered.length ? start + 1 : 0}–${Math.min(start + PRE_PER_PAGE, filtered.length)} of ${filtered.length} MCQs (Page ${prePage}/${totalPages})`;

      const listEl = document.getElementById("preList");
      if (!filtered.length) {
        listEl.innerHTML = `<div class="bg-white rounded-xl border border-slate-200 py-10 text-center text-sm text-slate-500">No Prelims MCQs match your filters.</div>`;
      } else {
        listEl.innerHTML = slice.map(m => {
          const st = state[m.id] || { studied: false, revised: false };
          const att = preQuizAttempts[m.id] || { picked: null, wrongs: [], solved: false };
          const revealCorrect = !qIsQuarantined(m) && (preShowAnswers || att.solved);
          const cardCls = st.revised ? "mcq-card is-revised" : (st.studied ? "mcq-card is-studied" : "mcq-card");

          const optsHtml = ["A", "B", "C", "D"].map(L => {
            const isCorrect = L === m.answer;
            const isWrongPicked = att.wrongs && att.wrongs.includes(L);
            let cls = "mcq-opt-btn";
            let badge = "";
            if (revealCorrect && isCorrect) {
              cls += " mcq-opt-correct";
              badge = '<span class="ml-auto text-[11px] font-extrabold text-emerald-700 shrink-0">✓ Correct</span>';
            } else if (isWrongPicked) {
              cls += " mcq-opt-wrong";
              badge = '<span class="ml-auto text-[11px] font-extrabold text-rose-700 shrink-0">✗ Wrong</span>';
            }
            return `<button type="button" data-pre-pick="${m.id}" data-pre-letter="${L}" ${qIsQuarantined(m) ? "disabled aria-disabled=\"true\"" : ""} class="${cls}">
              <span class="mcq-letter">${L}.</span>
              <span class="flex-1">${qFormatOption(m.options[L])}</span>
              ${badge}
            </button>`;
          }).join("");

          const explHtml = (revealCorrect && (m.expl || m.answer === "X")) ? `
            <div class="mt-2.5 p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
              ${m.answer === "X" ? (m.answerStatus === "unverified" ? '<div class="font-bold text-amber-700 mb-1">Answer key unverified against official UPSC CAPF Series A PDF — flagged rather than guessed.</div>' : '<div class="font-bold text-amber-700 mb-1">Note: Official key marked this question dropped / bonus / ambiguous.</div>') : ''}
              ${m.expl ? `<span class="font-bold text-slate-900">Explanation:</span> ${esc(m.expl)}` : ''}
            </div>` : '';
          return `<div class="${cardCls} shadow-sm">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-[10.5px] font-extrabold px-2 py-0.5 rounded ${m.isCapf ? 'bg-amber-700' : (m.isCds ? 'bg-teal-700' : (m.isUpsc ? 'bg-purple-800' : (m.isCce ? 'bg-slate-900' : 'bg-indigo-800')))} text-white">${esc(m.exam)} · Q${m.qnum}</span>${m.microtopic ? `<button type="button" data-card-micro="${esc(m.microtopic)}" data-card-topic="${esc(m.topic)}" title="Filter by microtopic" class="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#eef4f2] text-[#244340] border border-[#c9dad6] hover:bg-[#dceae7] transition cursor-pointer">${esc(m.microtopic)}</button>` : (m.topicSub ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-purple-50 text-purple-800 border border-purple-200">${esc(m.topicSub)}</span>` : '')}
                ${m.assam ? '<span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-300">Assam</span>' : ''}
                <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">${esc(m.topicShort)}</span>
              </div>
              <div class="flex items-center gap-3 no-print">
                <label class="inline-flex items-center gap-1.5 cursor-pointer text-[11px] font-semibold ${st.studied ? "text-emerald-700" : "text-slate-500"}">
                  <input type="checkbox" class="cb-custom cb-studied !w-4 !h-4" data-pre-cb="${m.id}" data-pre-field="studied" ${st.studied ? "checked" : ""} />
                  Studied
                </label>
                <label class="inline-flex items-center gap-1.5 cursor-pointer text-[11px] font-semibold ${st.revised ? "text-indigo-700" : "text-slate-500"}">
                  <input type="checkbox" class="cb-custom cb-revised !w-4 !h-4" data-pre-cb="${m.id}" data-pre-field="revised" ${st.revised ? "checked" : ""} />
                  Revised
                </label>
              </div>
            </div>
            <div class="text-[13.5px] font-semibold text-slate-900 leading-relaxed mb-2">${formatPreStem(m)}</div>
            <div class="pl-1 sm:pl-2">${optsHtml}</div>${explHtml}
          </div>`;
        }).join("");

        listEl.querySelectorAll("[data-pre-pick]").forEach(btn => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-pre-pick");
            const letter = btn.getAttribute("data-pre-letter");
            const m = PRELIMS_MCQS.find(x => x.id === id);
            if (!m) return;
            if (!preQuizAttempts[id]) preQuizAttempts[id] = { picked: null, wrongs: [], solved: false };
            preQuizAttempts[id].picked = letter;
            if (letter === m.answer) {
              preQuizAttempts[id].solved = true;
            } else {
              if (!preQuizAttempts[id].wrongs.includes(letter)) preQuizAttempts[id].wrongs.push(letter);
            }
            try { localStorage.setItem(PRE_QUIZ_KEY, JSON.stringify(preQuizAttempts)); } catch (e) {}
            renderPrelimsView();
          });
        });

        listEl.querySelectorAll("[data-pre-cb]").forEach(cb => {
          cb.addEventListener("change", e => {
            const id = e.target.getAttribute("data-pre-cb");
            const field = e.target.getAttribute("data-pre-field");
            if (!state[id]) state[id] = { studied: false, revised: false, note: "" };
            state[id][field] = e.target.checked;
            if (field === "revised" && e.target.checked) state[id].studied = true;
            saveState();
            renderPrelimsView();
          });
        });
      }

      const pag = document.getElementById("prePagination");
      if (totalPages <= 1) {
        pag.innerHTML = "";
      } else {
        pag.innerHTML = `
          <button type="button" id="prePrev" ${prePage <= 1 ? "disabled" : ""} class="px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40">← Prev</button>
          <span class="text-xs font-bold text-slate-700">Page ${prePage} of ${totalPages}</span>
          <button type="button" id="preNext" ${prePage >= totalPages ? "disabled" : ""} class="px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40">Next →</button>
        `;
        document.getElementById("prePrev").addEventListener("click", () => { if (prePage > 1) { prePage--; renderPrelimsView(); window.scrollTo({ top: 0, behavior: "smooth" }); } });
        document.getElementById("preNext").addEventListener("click", () => { if (prePage < totalPages) { prePage++; renderPrelimsView(); window.scrollTo({ top: 0, behavior: "smooth" }); } });
      }
    }

    // Prelims event wiring handled by the redesigned Prelims & Revision Bank module below
    { const _el = document.getElementById("btnOpenPrelimsFromDash"); if (_el) _el.addEventListener("click", () => switchView("prelims")); }


    // ==================== MOCK TEST BUILDER MODULE ====================
    const MOCK_HISTORY_KEY = "apsc_mock_history_v1";
    const MOCK_DURATION_SEC = 2 * 60 * 60; // 2 hours = 7200 seconds
    const MOCK_TOTAL_Q = 100;
    const MOCK_ASSAM_Q = 33; // 33% Assam-specific

    let mockState = {
      phase: "setup", // "setup" | "active" | "result"
      questions: [],
      answers: {},    // { [idx]: "A"|"B"|"C"|"D" }
      marked: {},     // { [idx]: true }
      currentIdx: 0,
      remainingSec: MOCK_DURATION_SEC,
      timerId: null,
      marking: "apsc",
      pool: "all",
      startedAt: null,
      submitReason: "Submitted manually",
      reviewFilter: "all",
      reviewDiff: "all",
      reviewTopic: "all",
      lastResult: null,
    };

    function getMockDifficulty(m) {
      if (!m) return "Medium";
      const stem = (m.stem || "").toLowerCase();
      const exam = (m.exam || "");
      const isUpsc = exam.startsWith("UPSC");
      const hasMultiStmt = /consider the following|which of the following statements|statement[\s-]*i|statement[\s-]*1|how many of the above|only one|only two|only three/.test(stem);
      const hasMatchOrAssertion = /match list|assertion\s*\(a\)|both \(a\) and \(r\)|pairs? given above/.test(stem);
      if (isUpsc && (stem.includes("how many of the above") || stem.includes("statement-i") || (hasMultiStmt && stem.length > 210) || (hasMatchOrAssertion && stem.length > 220))) {
        return "Hard";
      }
      if (!isUpsc && hasMultiStmt && stem.length > 260) return "Hard";
      if (isUpsc || hasMultiStmt || hasMatchOrAssertion || stem.length > 145) return "Medium";
      return "Easy";
    }

    function fisherYatesShuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
      }
      return a;
    }

    function formatClock(sec) {
      const s = Math.max(0, Math.floor(sec));
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      const r = s % 60;
      return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
    }

    function loadMockHistory() {
      try {
        const raw = localStorage.getItem(MOCK_HISTORY_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    }

    function saveMockHistory(list) {
      try {
        safeSetStorage(MOCK_HISTORY_KEY, JSON.stringify(list));
      } catch (e) {}
    }

    let mtActiveTab = "apsc_mode";
    let mtChartInstance = null;

    function reopenFullMock(recId) {
      const fullHist = loadMockFullHistory();
      const rec = fullHist.find(r => r.id === recId);
      if (!rec) { showToast("Mock record not found."); return; }
      const qMap = {};
      PRELIMS_MCQS.forEach(q => { qMap[q.id] = q; });
      const qs = (rec.questionIds || []).map(id => qMap[id]).filter(Boolean);
      if (!qs.length) { showToast("Original questions for this mock could not be resolved."); return; }

      // Recompute topicMap/diffMap/reg safely from saved stats or live questions
      const topicMap = {};
      PRELIMS_TOPICS.forEach(t => {
        const s = (rec.subjectStats && rec.subjectStats[t.key]) || null;
        topicMap[t.key] = s ? { ...s } : { key: t.key, short: t.short, c: 0, w: 0, s: 0, t: 0 };
      });
      const diffMap = rec.diffStats ? JSON.parse(JSON.stringify(rec.diffStats)) : {
        Easy: { c: 0, w: 0, s: 0, t: 0 },
        Medium: { c: 0, w: 0, s: 0, t: 0 },
        Hard: { c: 0, w: 0, s: 0, t: 0 },
      };
      const reg = rec.regionStats ? JSON.parse(JSON.stringify(rec.regionStats)) : {
        assam: { c: 0, w: 0, s: 0, t: 0 },
        nat: { c: 0, w: 0, s: 0, t: 0 },
      };

      const scoreFmt = rec.marking === "apsc"
        ? (Number.isInteger(rec.score) ? String(rec.score) : Number(rec.score).toFixed(1))
        : (rec.marking === "upsc" || rec.marking === "cds" ? Number(rec.score).toFixed(2) : String(rec.score));

      stopMockTimer();
      mockState = {
        phase: "result",
        mode: rec.mode,
        targetTotal: qs.length,
        questions: qs,
        answers: { ...(rec.answers || {}) },
        marked: { ...(rec.marked || {}) },
        currentIdx: 0,
        remainingSec: 0,
        timerId: null,
        marking: rec.marking || "apsc",
        pool: rec.pool || "all_both",
        startedAt: rec.timestamp || Date.now(),
        submitReason: `Reopened · ${rec.dateTime || rec.date} · ${rec.submitReason || "Submitted"}`,
        reviewFilter: "all",
        reviewDiff: "all",
        reviewTopic: "all",
        lastResult: {
          correct: rec.correct,
          wrong: rec.wrong,
          skipped: rec.skipped,
          score: scoreFmt,
          maxScore: rec.maxScore,
          accuracy: rec.accuracy,
          timeUsed: rec.timeUsed,
          reg,
          diffMap,
          topicMap,
        },
      };
      if (currentView !== "mock") {
        switchView("mock");
      } else {
        renderMockView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    let mtTimePeriod = "all";

    function mountSharedPerfPanel(slotId) {
      const panel = document.getElementById("sharedMockPerfPanel");
      const slot = document.getElementById(slotId);
      if (panel && slot && panel.parentElement !== slot) {
        slot.appendChild(panel);
      }
    }

    function filterByTimePeriod(rows, period) {
      if (!period || period === "all") return rows;
      const days = Number(period);
      if (!Number.isFinite(days) || days <= 0) return rows;
      const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
      return rows.filter(r => {
        if (r.timestamp) return Number(r.timestamp) >= cutoff;
        const parsed = Date.parse(r.date || r.dateTime || "");
        return !isNaN(parsed) ? parsed >= cutoff : true;
      });
    }

    function fmtMockNum(val, mode) {
      if (val === null || val === undefined || isNaN(val)) return "\u2014";
      const n = Number(val);
      if (Number.isInteger(n)) return String(n);
      if (mode === "apsc_mode") return (Math.round(n * 10) / 10).toString();
      return n.toFixed(2).replace(/\.?0+$/, "");
    }

    function fmtShortDuration(t) {
      if (!t || typeof t !== "string") return t || "\u2014";
      const parts = t.trim().split(":").map(Number);
      if (parts.length === 3 && parts.every(x => !isNaN(x))) {
        const [h, m, s] = parts;
        if (h > 0) return `${h}h ${m}m`;
        if (m > 0) return `${m}m ${s}s`;
        return `${s}s`;
      }
      return t;
    }

    const mtChartLabelsPlugin = {
      id: "mtChartLabelsPlugin",
      afterDatasetsDraw(chart) {
        const ds = chart.data.datasets && chart.data.datasets[0];
        if (!ds || !ds.data.length) return;
        const ctx = chart.ctx;
        const meta = chart.getDatasetMeta(0);
        ctx.save();
        ctx.font = "600 10.5px Inter, system-ui, sans-serif";
        ctx.fillStyle = "#1d2f30";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        meta.data.forEach((pt, i) => {
          const v = ds.data[i];
          if (v !== null && v !== undefined) {
            const label = Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100);
            ctx.fillText(label, pt.x, pt.y - 7);
          }
        });
        ctx.restore();
      },
    };

    function renderMockHistory() {
      const wrap = document.getElementById("mockHistoryWrap");
      if (!wrap) return;

      // Sync exam filter tabs
      document.querySelectorAll("[data-mt-tab]").forEach(btn => {
        btn.classList.toggle("is-active", btn.dataset.mtTab === mtActiveTab);
      });

      const modeNames = { apsc_mode: "APSC Prelims", upsc_mode: "UPSC Prelims", cds_mode: "CDSE GK" };
      const modeMax = { apsc_mode: 200, upsc_mode: 200, cds_mode: 100 };
      const periodLabels = { all: "All completed tests", "7": "Last 7 days", "30": "Last 30 days", "90": "Last 90 days" };
      const maxVal = modeMax[mtActiveTab] || 200;

      const subEl = document.getElementById("mtChartSubtitle");
      if (subEl) subEl.textContent = `Out of ${maxVal} marks`;
      const subjSubEl = document.getElementById("mtSubjSubtitle");
      if (subjSubEl) subjSubEl.textContent = periodLabels[mtTimePeriod] || "All completed tests";

      const allFull = loadMockFullHistory();
      const modeRows = allFull.filter(r => r.mode === mtActiveTab);
      const rows = filterByTimePeriod(modeRows, mtTimePeriod);
      const cnt = rows.length;

      const latestScore = cnt ? Number(rows[0].score || 0) : null;
      const avgScore = cnt ? (rows.reduce((a, r) => a + Number(r.score || 0), 0) / cnt) : null;
      const bestScore = cnt ? Math.max(...rows.map(r => Number(r.score || 0))) : null;
      const totCorrect = rows.reduce((a, r) => a + Number(r.correct || 0), 0);
      const totWrong = rows.reduce((a, r) => a + Number(r.wrong || 0), 0);
      const totAttempted = totCorrect + totWrong;
      const overallAcc = totAttempted ? ((totCorrect / totAttempted) * 100) : null;

      const setTxt = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setTxt("mtStatCount", String(cnt));
      setTxt("mtStatLatest", cnt ? fmtMockNum(latestScore, mtActiveTab) : "\u2014");
      setTxt("mtStatLatestMax", `/ ${maxVal}`);
      setTxt("mtStatAvg", cnt ? fmtMockNum(avgScore, mtActiveTab) : "\u2014");
      setTxt("mtStatAvgMax", `/ ${maxVal}`);
      setTxt("mtStatBest", cnt ? fmtMockNum(bestScore, mtActiveTab) : "\u2014");
      setTxt("mtStatBestMax", `/ ${maxVal}`);
      setTxt("mtStatAcc", overallAcc !== null ? `${overallAcc.toFixed(1)}%` : "\u2014");
      setTxt("mtStatAccSub", `${totCorrect} of ${totAttempted} attempted`);
      setTxt("mtAvgLegend", cnt ? `Average ${fmtMockNum(avgScore, mtActiveTab)}` : "Average \u2014");
      setTxt("mtHistAttemptCount", `${cnt} ${cnt === 1 ? "attempt" : "attempts"}`);

      // Score trend line chart + personal average reference line (chronological)
      const chartCanvas = document.getElementById("mtScoreChart");
      const chartEmpty = document.getElementById("mtScoreChartEmpty");
      if (mtChartInstance) { mtChartInstance.destroy(); mtChartInstance = null; }
      if (chartCanvas && chartEmpty) {
        if (!cnt) {
          chartEmpty.classList.remove("hidden");
        } else {
          chartEmpty.classList.add("hidden");
          const chron = rows.slice().reverse();
          const avgLineVal = Math.round(avgScore * 100) / 100;
          if (typeof Chart !== "undefined") mtChartInstance = new Chart(chartCanvas.getContext("2d"), {
            type: "line",
            plugins: [mtChartLabelsPlugin],
            data: {
              labels: chron.map((r, i) => `Mock ${i + 1}`),
              datasets: [
                {
                  label: "Score",
                  data: chron.map(r => Math.round(Number(r.score || 0) * 100) / 100),
                  borderColor: "#466962",
                  backgroundColor: "#466962",
                  borderWidth: 2,
                  tension: 0.15,
                  fill: false,
                  pointRadius: 4.5,
                  pointHoverRadius: 6,
                  pointBackgroundColor: "#466962",
                  pointBorderColor: "#ffffff",
                  pointBorderWidth: 1.5,
                },
                {
                  label: "Average",
                  data: chron.map(() => avgLineVal),
                  borderColor: "#9ab0aa",
                  borderDash: [5, 5],
                  borderWidth: 1.5,
                  pointRadius: 0,
                  pointHoverRadius: 0,
                  fill: false,
                },
              ],
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              layout: { padding: { top: 20, right: 8, left: 2 } },
              plugins: {
                legend: { display: false },
                tooltip: {
                  callbacks: {
                    title: (items) => {
                      const idx = items[0].dataIndex;
                      const r = chron[idx];
                      return `Mock ${idx + 1} · ${r ? (r.date || "") : ""}`;
                    },
                  },
                },
              },
              scales: {
                y: {
                  min: 0,
                  suggestedMax: maxVal,
                  grid: { color: "#ebf0ee" },
                  border: { display: false },
                  ticks: { font: { size: 10 }, color: "#6d807e", maxTicksLimit: 5 },
                },
                x: {
                  grid: { display: false },
                  border: { color: "#e5ece9" },
                  ticks: { font: { size: 10.5 }, color: "#607371" },
                },
              },
            },
          });
        }
      }

      // Subject-wise cumulative accuracy (7 syllabus categories)
      const subjWrap = document.getElementById("mtSubjectStatsWrap");
      if (subjWrap) {
        const niceShort = {
          i: "Current Affairs",
          ii: "History & INM",
          iii: "Geography",
          iv: "Polity & Governance",
          v: "Economy",
          vi: "Environment",
          vii: "General Science",
        };
        const agg = {};
        PRELIMS_TOPICS.forEach(t => { agg[t.key] = { short: niceShort[t.key] || t.short, c: 0, w: 0, s: 0, t: 0 }; });
        rows.forEach(r => {
          const sm = r.subjectStats || {};
          PRELIMS_TOPICS.forEach(t => {
            if (sm[t.key]) {
              agg[t.key].c += sm[t.key].c || 0;
              agg[t.key].w += sm[t.key].w || 0;
              agg[t.key].s += sm[t.key].s || 0;
              agg[t.key].t += sm[t.key].t || 0;
            }
          });
        });
        subjWrap.innerHTML = PRELIMS_TOPICS.map(t => {
          const d = agg[t.key];
          const att = d.c + d.w;
          const acc = att ? Math.round((d.c / att) * 100) : null;
          const pctCls = acc === null ? "text-[#8ea09d]" : (acc < 80 ? "text-[#a67628]" : "text-[#3f645c]");
          return `<div class="flex items-center gap-3 text-[12px]">
            <span class="w-[130px] sm:w-[142px] text-[#2d4140] truncate shrink-0">${esc(d.short)}</span>
            <div class="mt-bar-track flex-1"><div class="mt-bar-fill" style="width:${acc !== null ? acc : 0}%"></div></div>
            <span class="w-[62px] text-right text-[11.5px] text-[#607371] shrink-0 tabular-nums">${att ? `${d.c} / ${att}` : "0 / 0"}</span>
            <span class="w-[40px] text-right font-bold shrink-0 tabular-nums ${pctCls}">${acc !== null ? `${acc}%` : "\u2014"}</span>
          </div>`;
        }).join("");
      }

      // Chronological mock test history table (newest first with true Mock N index)
      if (!cnt) {
        wrap.innerHTML = `<div class="py-6 text-center text-[12.5px] text-[#607371] bg-[#fafcfb] rounded-lg border border-dashed border-[#d7e0dd]">No completed <strong>${esc(modeNames[mtActiveTab])}</strong> mocks found for this filter. Start one from Mock Test to begin tracking.</div>`;
      } else {
        wrap.innerHTML = `<div class="overflow-x-auto"><table class="w-full text-left border-collapse mt-hist-table">
          <thead><tr>
            <th>Attempt</th>
            <th>Date</th>
            <th>Score</th>
            <th>Correct</th>
            <th>Wrong</th>
            <th>Skipped</th>
            <th>Accuracy</th>
            <th>Time taken</th>
            <th class="text-right"></th>
          </tr></thead>
          <tbody>${rows.map((h, i) => {
            const mockNum = cnt - i;
            const accDisp = Number.isFinite(Number(h.accuracy)) ? `${Number(h.accuracy).toFixed(1).replace(/\.0$/, "")}%` : "\u2014";
            return `<tr>
              <td class="font-bold text-[#1d2f30] whitespace-nowrap">Mock ${mockNum}</td>
              <td class="text-[#5a6f6d] whitespace-nowrap">${esc(h.date || h.dateTime || "")}</td>
              <td class="font-bold text-[#1d2f30] whitespace-nowrap">${esc(h.scoreText)}</td>
              <td class="tabular-nums">${h.correct}</td>
              <td class="tabular-nums">${h.wrong}</td>
              <td class="tabular-nums">${h.skipped}</td>
              <td class="tabular-nums">${accDisp}</td>
              <td class="text-[#5a6f6d] whitespace-nowrap">${esc(fmtShortDuration(h.timeUsed))}</td>
              <td class="text-right"><button type="button" onclick="reopenFullMock('${esc(h.id)}')" class="mt-review-btn">Review</button></td>
            </tr>`;
          }).join("")}</tbody>
        </table></div>`;
      }

      

      // Preserve and display legacy summary records separately
      const legacy = loadMockHistory();
      const legSec = document.getElementById("mockLegacyHistorySection");
      const legWrap = document.getElementById("mockLegacyHistoryWrap");
      if (legSec && legWrap) {
        if (legacy && legacy.length) {
          legSec.classList.remove("hidden");
          legWrap.innerHTML = `<table class="w-full text-left text-xs border-collapse">
            <thead><tr class="border-b border-[#e5ece9] text-[#607371] uppercase text-[10px]">
              <th class="py-1.5 pr-3">Date</th>
              <th class="py-1.5 pr-3">Pool</th>
              <th class="py-1.5 pr-3">Score</th>
              <th class="py-1.5 pr-3">C / W / S</th>
              <th class="py-1.5 pr-3">Accuracy</th>
              <th class="py-1.5">Time Used</th>
            </tr></thead>
            <tbody>${legacy.map(h => `<tr class="border-b border-[#eef2f0]">
              <td class="py-1.5 pr-3 text-[#1d2f30]">${esc(h.date)}</td>
              <td class="py-1.5 pr-3 text-[#607371]">${esc(h.poolLabel)}</td>
              <td class="py-1.5 pr-3 font-semibold text-[#1d2f30]">${esc(h.scoreText)}</td>
              <td class="py-1.5 pr-3"><span class="text-emerald-700 font-bold">${h.correct}</span> / <span class="text-rose-700 font-bold">${h.wrong}</span> / <span class="text-[#607371]">${h.skipped}</span></td>
              <td class="py-1.5 pr-3 text-[#1d2f30]">${h.accuracy}%</td>
              <td class="py-1.5 text-[#607371] font-mono">${esc(h.timeUsed)}</td>
            </tr>`).join("")}</tbody>
          </table>`;
        } else {
          legSec.classList.add("hidden");
        }
      }
    }

    function stopMockTimer() {
      if (mockState.timerId) {
        clearInterval(mockState.timerId);
        mockState.timerId = null;
      }
    }

    function updateMockTimerUI() {
      const el = document.getElementById("mockTimerDisplay");
      if (!el) return;
      el.textContent = formatClock(mockState.remainingSec);
      el.classList.remove("timer-warn", "timer-danger");
      if (mockState.remainingSec <= 300) el.classList.add("timer-danger");
      else if (mockState.remainingSec <= 900) el.classList.add("timer-warn");
    }

    let mockMode = "apsc_mode"; // "apsc_mode" | "upsc_mode" | "cds_mode"

    function updateMockSummaryCard() {
      const poolEl = document.getElementById("mockSourcePool");
      const markEl = document.getElementById("mockMarking");
      const pool = poolEl ? poolEl.value : "all_both";
      const marking = markEl ? markEl.value : "apsc";

      const isCdsMode = (mockMode === "cds_mode");
      const isNoAssam = (mockMode === "upsc_mode" || mockMode === "cds_mode" || pool === "upsc" || pool === "cds" || pool === "nda" || pool === "upsc_cds");
      const targetQ = isCdsMode ? 120 : 100;
      const assamQ = isNoAssam ? 0 : 33;
      const genQ = targetQ - assamQ;

      let maxMarks = "200";
      let markText = "+2 / \u22120.5";
      if (marking === "apsc") { maxMarks = String(targetQ * 2); markText = "+2 / \u22120.5"; }
      else if (marking === "upsc") { maxMarks = String(targetQ * 2); markText = "+2 / \u22120.667"; }
      else if (marking === "cds") {
        maxMarks = targetQ === 120 ? "100" : String(Math.round((targetQ * 100 / 120) * 100) / 100);
        markText = "+0.833 / \u22120.278";
      } else if (marking === "none") { maxMarks = String(targetQ * 2); markText = "+2 / 0"; }
      else if (marking === "raw") { maxMarks = String(targetQ); markText = "+1 / 0"; }

      const setTxt = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
      setTxt("mtSumQuestions", String(targetQ));
      setTxt("mtSumDuration", "2 hours");
      setTxt("mtSumSplit", `${assamQ} / ${genQ}`);
      setTxt("mtSumMaxMarks", maxMarks);
      setTxt("mtSumMarking", markText);

      const startBtn = document.getElementById("btnStartMockTest");
      if (startBtn) {
        startBtn.innerHTML = mockMode === "cds_mode"
          ? "Start CDSE mock test &rarr;"
          : (mockMode === "upsc_mode" ? "Start UPSC mock test &rarr;" : "Start APSC mock test &rarr;");
      }

      // Live eligible bank count note
      const noteEl = document.getElementById("mtBankCountNote");
      if (noteEl && typeof PRELIMS_MCQS !== "undefined") {
        let eligible = PRELIMS_MCQS.filter(qEligible);
        if (pool === "all") eligible = eligible.filter(m => !m.isUpsc && !m.isCds && !m.isCapf && !m.isNda);
        else if (pool === "cce") eligible = eligible.filter(m => m.isCce);
        else if (pool === "allied") eligible = eligible.filter(m => !m.isCce && !m.isUpsc && !m.isCds && !m.isCapf && !m.isNda);
        else if (pool === "upsc") eligible = eligible.filter(m => m.isUpsc);
        else if (pool === "cds") eligible = eligible.filter(m => m.isCds);
        else if (pool === "nda") eligible = eligible.filter(m => m.isNda);
        else if (pool === "upsc_cds") eligible = eligible.filter(m => m.isUpsc || m.isCds || m.isCapf || m.isNda);
        if (isNoAssam) eligible = eligible.filter(m => !m.assam);
        noteEl.textContent = `${eligible.length.toLocaleString("en-IN")} eligible questions in the selected pool`;
      }
    }

    function setMockPreset(mode) {
      mockMode = mode;
      document.querySelectorAll("[data-mock-preset]").forEach(btn => {
        btn.classList.toggle("is-active", btn.dataset.mockPreset === mode);
      });
      const poolEl = document.getElementById("mockSourcePool");
      const markEl = document.getElementById("mockMarking");
      if (mode === "apsc_mode") {
        if (poolEl) poolEl.value = "all_both";
        if (markEl) markEl.value = "apsc";
      } else if (mode === "upsc_mode") {
        if (poolEl) poolEl.value = "upsc_cds";
        if (markEl) markEl.value = "upsc";
      } else if (mode === "cds_mode") {
        if (poolEl) poolEl.value = "upsc_cds";
        if (markEl) markEl.value = "cds";
      }
      updateMockSummaryCard();
    }

    function startMockTest() {
      stopMockTimer();
      const pool = document.getElementById("mockSourcePool").value;
      const marking = document.getElementById("mockMarking").value;
      let base = PRELIMS_MCQS.filter(qEligible);
      if (pool === "all") base = base.filter(m => !m.isUpsc && !m.isCds && !m.isCapf && !m.isNda);
      else if (pool === "cce") base = base.filter(m => m.isCce);
      else if (pool === "allied") base = base.filter(m => !m.isCce && !m.isUpsc && !m.isCds && !m.isCapf && !m.isNda);
      else if (pool === "upsc") base = base.filter(m => m.isUpsc);
      else if (pool === "cds") base = base.filter(m => m.isCds);
      else if (pool === "nda") base = base.filter(m => m.isNda);
      else if (pool === "upsc_cds") base = base.filter(m => m.isUpsc || m.isCds || m.isCapf || m.isNda);

      const isCdsMode = (mockMode === "cds_mode");
      const isNoAssam = (mockMode === "upsc_mode" || mockMode === "cds_mode" || pool === "upsc" || pool === "cds" || pool === "nda" || pool === "upsc_cds");
      const targetTotal = isCdsMode ? 120 : MOCK_TOTAL_Q;
      const targetAssam = isNoAssam ? 0 : MOCK_ASSAM_Q;

      let picked = [];
      if (isNoAssam) {
        const nonAssamPool = fisherYatesShuffle(base.filter(m => !m.assam));
        picked = nonAssamPool.slice(0, Math.min(targetTotal, nonAssamPool.length));
      } else {
        const assamPool = fisherYatesShuffle(base.filter(m => m.assam));
        const nonAssamPool = fisherYatesShuffle(base.filter(m => !m.assam));
        const takeAssam = Math.min(targetAssam, assamPool.length);
        const takeNon = Math.min(targetTotal - takeAssam, nonAssamPool.length);
        picked = assamPool.slice(0, takeAssam).concat(nonAssamPool.slice(0, takeNon));
        if (picked.length < targetTotal) {
          const used = new Set(picked.map(x => x.id));
          const extra = fisherYatesShuffle(base.filter(m => !used.has(m.id)));
          picked = picked.concat(extra.slice(0, targetTotal - picked.length));
        }
      }
      picked = fisherYatesShuffle(picked);

      mockState = {
        phase: "active",
        mode: mockMode,
        targetTotal: picked.length,
        questions: picked,
        answers: {},
        marked: {},
        currentIdx: 0,
        remainingSec: MOCK_DURATION_SEC,
        timerId: null,
        marking,
        pool,
        startedAt: Date.now(),
        submitReason: "Submitted manually",
        reviewFilter: "all",
        reviewDiff: "all",
        reviewTopic: "all",
        lastResult: null,
      };

      renderMockView();
      mockState.timerId = setInterval(() => {
        if (mockState.phase !== "active") { stopMockTimer(); return; }
        mockState.remainingSec--;
        updateMockTimerUI();
        if (mockState.remainingSec <= 0) {
          stopMockTimer();
          finishMockTest("Time's up (2 hrs completed) — Auto-submitted");
        }
      }, 1000);
    }

    function renderMockActiveQuestion() {
      const idx = mockState.currentIdx;
      const m = mockState.questions[idx];
      if (!m) return;
      const total = mockState.questions.length;
      const assamCnt = mockState.questions.filter(q => q.assam).length;

      document.getElementById("mockProgressBadge").textContent = `Q ${idx + 1} / ${total}`;
      document.getElementById("mockPoolBadge").textContent = `${assamCnt} Assam · ${total - assamCnt} Nat./Global`;
      document.getElementById("mockQNumBadge").textContent = `Q${idx + 1}`;
      const srcEl = document.getElementById("mockQSourceBadge");
      srcEl.textContent = `${m.exam} · #${m.qnum}`;
      srcEl.className = `text-[10.5px] font-extrabold px-2 py-0.5 rounded text-white ${m.isCapf ? "bg-amber-700" : (m.isCds ? "bg-teal-700" : (m.isUpsc ? "bg-purple-800" : (m.isCce ? "bg-slate-800" : "bg-indigo-700")))}`;
      document.getElementById("mockQAssamBadge").classList.toggle("hidden", !m.assam);
      document.getElementById("mockQTopicBadge").textContent = m.topicShort;

      const picked = mockState.answers[idx] || null;
      const isMarked = !!mockState.marked[idx];
      const statusEl = document.getElementById("mockQStatusText");
      if (picked && isMarked) statusEl.textContent = "Answered & Marked";
      else if (picked) statusEl.textContent = `Selected: ${picked}`;
      else if (isMarked) statusEl.textContent = "Marked for Review";
      else statusEl.textContent = "Not Answered";

      document.getElementById("mockQStem").innerHTML = formatPreStem(m);
      const optWrap = document.getElementById("mockQOptions");
      optWrap.innerHTML = ["A", "B", "C", "D"].map(L => {
        const sel = picked === L;
        return `<button type="button" data-mock-opt="${L}" class="mock-opt-btn ${sel ? "mock-opt-selected" : ""}">
          <span class="font-extrabold min-w-[1.4rem] ${sel ? "text-indigo-700" : "text-slate-600"}">${L}.</span>
          <span class="flex-1">${qFormatOption(m.options[L])}</span>
        </button>`;
      }).join("");

      optWrap.querySelectorAll("[data-mock-opt]").forEach(btn => {
        btn.addEventListener("click", () => {
          mockState.answers[idx] = btn.getAttribute("data-mock-opt");
          renderMockActiveQuestion();
          renderMockPalette();
        });
      });

      const markBtn = document.getElementById("btnMockMarkReview");
      markBtn.textContent = isMarked ? "Unmark Review" : "Mark for Review";
      document.getElementById("btnMockPrev").disabled = idx === 0;
      document.getElementById("btnMockNext").textContent = idx >= total - 1 ? "Save & Stay" : "Save & Next →";
      updateMockTimerUI();
    }

    function renderMockPalette() {
      const grid = document.getElementById("mockPaletteGrid");
      if (!grid) return;
      let ans = 0, mark = 0, ansMark = 0, unans = 0;
      grid.innerHTML = mockState.questions.map((_, i) => {
        const hasAns = !!mockState.answers[i];
        const isMk = !!mockState.marked[i];
        let cls = "mock-pal-btn";
        if (hasAns && isMk) { cls += " mock-pal-ans-marked"; ansMark++; }
        else if (hasAns) { cls += " mock-pal-answered"; ans++; }
        else if (isMk) { cls += " mock-pal-marked"; mark++; }
        else unans++;
        if (i === mockState.currentIdx) cls += " mock-pal-current";
        return `<button type="button" data-mock-jump="${i}" class="${cls}">${i + 1}</button>`;
      }).join("");

      grid.querySelectorAll("[data-mock-jump]").forEach(b => {
        b.addEventListener("click", () => {
          mockState.currentIdx = Number(b.getAttribute("data-mock-jump"));
          renderMockActiveQuestion();
          renderMockPalette();
        });
      });

      document.getElementById("mockPalAnsweredCount").textContent = `${ans + ansMark}/${mockState.questions.length}`;
      document.getElementById("mockLegAns").textContent = ans;
      document.getElementById("mockLegUnans").textContent = unans;
      document.getElementById("mockLegMark").textContent = mark;
      document.getElementById("mockLegAnsMark").textContent = ansMark;
    }

    function finishMockTest(reason) {
      stopMockTimer();
      mockState.phase = "result";
      mockState.reviewFilter = "all";
      mockState.reviewDiff = "all";
      mockState.reviewTopic = "all";
      mockState.submitReason = reason || "Submitted manually";

      const qs = mockState.questions;
      const total = qs.length;
      let correct = 0, wrong = 0, skipped = 0;
      const reg = { assam: { c: 0, w: 0, s: 0, t: 0 }, nat: { c: 0, w: 0, s: 0, t: 0 } };
      const diffMap = {
        Easy: { c: 0, w: 0, s: 0, t: 0 },
        Medium: { c: 0, w: 0, s: 0, t: 0 },
        Hard: { c: 0, w: 0, s: 0, t: 0 },
      };
      const topicMap = {};
      PRELIMS_TOPICS.forEach(t => { topicMap[t.key] = { key: t.key, short: t.short, c: 0, w: 0, s: 0, t: 0 }; });

      qs.forEach((m, i) => {
        const p = mockState.answers[i];
        const rk = m.assam ? "assam" : "nat";
        const dk = getMockDifficulty(m);
        reg[rk].t++;
        diffMap[dk].t++;
        if (topicMap[m.topic]) topicMap[m.topic].t++;
        if (!p) {
          skipped++; reg[rk].s++; diffMap[dk].s++; if (topicMap[m.topic]) topicMap[m.topic].s++;
        } else if (p === m.answer) {
          correct++; reg[rk].c++; diffMap[dk].c++; if (topicMap[m.topic]) topicMap[m.topic].c++;
          if (typeof recordCanonicalAttempt === "function" && m.id) recordCanonicalAttempt(m.id, p, true, "mock");
        } else {
          wrong++; reg[rk].w++; diffMap[dk].w++; if (topicMap[m.topic]) topicMap[m.topic].w++;
          if (typeof recordCanonicalAttempt === "function" && m.id) recordCanonicalAttempt(m.id, p, false, "mock");
        }
      });

      let score = 0, maxScore = 200;
      let scoreFmt = "0";
      if (mockState.marking === "apsc") {
        score = correct * 2 - wrong * 0.5;
        maxScore = total * 2;
        scoreFmt = Number.isInteger(score) ? String(score) : score.toFixed(1);
      } else if (mockState.marking === "upsc") {
        score = correct * 2 - wrong * (2 / 3);
        maxScore = total * 2;
        scoreFmt = score.toFixed(2);
      } else if (mockState.marking === "cds") {
        score = correct * (100 / 120) - wrong * (100 / 360);
        maxScore = total === 120 ? 100 : Math.round((total * 100 / 120) * 100) / 100;
        scoreFmt = score.toFixed(2);
      } else if (mockState.marking === "none") {
        score = correct * 2;
        maxScore = total * 2;
        scoreFmt = String(score);
      } else {
        score = correct;
        maxScore = total;
        scoreFmt = String(score);
      }

      const attempted = correct + wrong;
      const accuracy = attempted ? Math.round((correct / attempted) * 100) : 0;
      const timeUsedSec = MOCK_DURATION_SEC - Math.max(0, mockState.remainingSec);
      const timeUsed = formatClock(timeUsedSec);
      const modePrefix = mockState.mode === "cds_mode" ? "CDSE Mock · " : (mockState.mode === "upsc_mode" ? "UPSC Mock · " : "APSC Mock · ");
      const poolNames = { all_both: "All Banks", all: "APSC Only", cce: "CCE Prelims", allied: "Allied GS", upsc: "UPSC", cds: "CDSE", upsc_cds: "UPSC+CDSE" };
      const poolLabel = modePrefix + (poolNames[mockState.pool] || "Mixed");

      mockState.lastResult = { correct, wrong, skipped, score: scoreFmt, maxScore, accuracy, timeUsed, reg, diffMap, topicMap };

      const nowIso = new Date().toISOString();
      const dateStr = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
      const dateTimeStr = new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
      const modeKey = (mockState.mode === "cds_mode" || mockState.mode === "upsc_mode" || mockState.mode === "apsc_mode")
        ? mockState.mode
        : (mockState.marking === "cds" ? "cds_mode" : (mockState.marking === "upsc" ? "upsc_mode" : "apsc_mode"));
      const fullRec = {
        id: "mock-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
        timestamp: Date.now(),
        date: dateStr,
        dateTime: dateTimeStr,
        iso: nowIso,
        mode: modeKey,
        pool: mockState.pool,
        poolLabel,
        marking: mockState.marking,
        submitReason: mockState.submitReason,
        questionIds: qs.map(q => q.id),
        answers: { ...mockState.answers },
        marked: { ...mockState.marked },
        correctAnswers: qs.map(q => q.answer),
        score: Number(score.toFixed(3)),
        scoreText: `${scoreFmt} / ${maxScore}`,
        maxScore,
        correct,
        wrong,
        skipped,
        total,
        accuracy,
        timeUsedSec,
        timeUsed,
        subjectStats: topicMap,
        diffStats: diffMap,
        regionStats: modeKey === "apsc_mode" ? reg : null,
      };
      const fullHist = loadMockFullHistory();
      fullHist.unshift(fullRec);
      saveMockFullHistory(fullHist);
      if (typeof updateDashboardPerfCards === "function") updateDashboardPerfCards();

      renderMockView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function renderMockResults() {
      const r = mockState.lastResult;
      if (!r) return;
      document.getElementById("mockResReasonBadge").textContent = mockState.submitReason;
      document.getElementById("mockResTimeTaken").textContent = `Time used: ${r.timeUsed} / 02:00:00`;
      document.getElementById("mockResScore").textContent = `${r.score} / ${r.maxScore}`;
      document.getElementById("mockResCorrect").textContent = r.correct;
      document.getElementById("mockResWrong").textContent = r.wrong;
      document.getElementById("mockResSkipped").textContent = r.skipped;
      document.getElementById("mockResAcc").textContent = `${r.accuracy}%`;

      // Populate topic dropdown in review filters
      const topicSel = document.getElementById("mockReviewTopicSel");
      if (topicSel) {
        topicSel.innerHTML = '<option value="all">All Topics</option>' + PRELIMS_TOPICS.map(t => {
          const d = r.topicMap[t.key] || { t: 0, c: 0 };
          return `<option value="${t.key}">${esc(t.short)} (${d.c}/${d.t})</option>`;
        }).join("");
        topicSel.value = mockState.reviewTopic || "all";
      }

      // Compute sorted topics weakest-first for Recall & Revisit priority
      const topicRows = PRELIMS_TOPICS.map(t => {
        const d = r.topicMap[t.key] || { key: t.key, short: t.short, c: 0, w: 0, s: 0, t: 0 };
        const pct = d.t ? Math.round((d.c / d.t) * 100) : 0;
        const att = d.c + d.w;
        const accPct = att ? Math.round((d.c / att) * 100) : 0;
        let status = "Strong", badgeCls = "bg-emerald-100 text-emerald-800 border-emerald-200", barCls = "bg-emerald-600";
        if (d.t === 0) { status = "No Qs"; badgeCls = "bg-slate-100 text-slate-600 border-slate-200"; barCls = "bg-slate-400"; }
        else if (pct < 50) { status = "Must Revisit"; badgeCls = "bg-rose-100 text-rose-800 border-rose-200"; barCls = "bg-rose-600"; }
        else if (pct < 75) { status = "Should Recall"; badgeCls = "bg-amber-100 text-amber-800 border-amber-200"; barCls = "bg-amber-500"; }
        return { ...d, pct, accPct, att, status, badgeCls, barCls };
      }).filter(x => x.t > 0).sort((a, b) => a.pct - b.pct || b.w - a.w);

      // Revisit & Recall Priority Banner
      const mustRevisit = topicRows.filter(x => x.status === "Must Revisit");
      const shouldRecall = topicRows.filter(x => x.status === "Should Recall");
      const bannerEl = document.getElementById("mockResRecallBanner");
      if (bannerEl) {
        if (!mustRevisit.length && !shouldRecall.length) {
          bannerEl.innerHTML = `<div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900"><strong>Strong across all topics!</strong> You scored 75% or higher in every syllabus topic in this test. Review any skipped or wrong items below to lock in recall.</div>`;
        } else {
          bannerEl.innerHTML = `<div class="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2">
            <div class="text-xs font-extrabold uppercase tracking-wider text-rose-900">Topics to Revisit &amp; Recall Next</div>
            ${mustRevisit.length ? `<div class="flex flex-wrap items-center gap-1.5"><span class="text-[11px] font-bold text-rose-800 mr-1">Must Revisit (&lt;50%):</span>${mustRevisit.map(x => `<button type="button" data-jump-topic="${x.key}" class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-rose-600 text-white hover:bg-rose-500 cursor-pointer">${esc(x.short)} · ${x.pct}%</button>`).join("")}</div>` : ""}
            ${shouldRecall.length ? `<div class="flex flex-wrap items-center gap-1.5"><span class="text-[11px] font-bold text-amber-900 mr-1">Should Recall (50–74%):</span>${shouldRecall.map(x => `<button type="button" data-jump-topic="${x.key}" class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-500 text-white hover:bg-amber-400 cursor-pointer">${esc(x.short)} · ${x.pct}%</button>`).join("")}</div>` : ""}
          </div>`;
          bannerEl.querySelectorAll("[data-jump-topic]").forEach(btn => {
            btn.addEventListener("click", () => {
              mockState.reviewTopic = btn.getAttribute("data-jump-topic");
              if (topicSel) topicSel.value = mockState.reviewTopic;
              renderMockReviewList();
              document.getElementById("mockReviewList").scrollIntoView({ behavior: "smooth", block: "start" });
            });
          });
        }
      }

      // Difficulty Breakdown Cards
      const diffStyles = [
        ["Easy", "border-emerald-200 bg-emerald-50/60", "text-emerald-800", "bg-emerald-600"],
        ["Medium", "border-amber-200 bg-amber-50/60", "text-amber-800", "bg-amber-500"],
        ["Hard", "border-rose-200 bg-rose-50/60", "text-rose-800", "bg-rose-600"],
      ];
      document.getElementById("mockResDiffBreak").innerHTML = diffStyles.map(([lvl, boxCls, txtCls, barCls]) => {
        const d = (r.diffMap && r.diffMap[lvl]) || { c: 0, w: 0, s: 0, t: 0 };
        const pct = d.t ? Math.round((d.c / d.t) * 100) : 0;
        const att = d.c + d.w;
        const acc = att ? Math.round((d.c / att) * 100) : 0;
        return `<button type="button" data-jump-diff="${lvl}" class="text-left p-3 rounded-xl border ${boxCls} hover:shadow-sm transition cursor-pointer">
          <div class="flex items-center justify-between mb-1">
            <span class="font-extrabold text-sm ${txtCls}">${lvl}</span>
            <span class="text-xs font-extrabold ${txtCls}">${pct}% correct</span>
          </div>
          <div class="w-full h-2 bg-white/80 rounded-full overflow-hidden mb-1.5 border border-slate-200/60"><div class="h-full ${barCls}" style="width:${pct}%"></div></div>
          <div class="flex items-center justify-between text-[11px] font-semibold text-slate-700">
            <span>${d.t} Qs · ${d.c}C / ${d.w}W / ${d.s}S</span>
            <span class="text-slate-500">Acc: ${acc}%</span>
          </div>
        </button>`;
      }).join("");
      document.querySelectorAll("[data-jump-diff]").forEach(btn => {
        btn.addEventListener("click", () => {
          mockState.reviewDiff = btn.getAttribute("data-jump-diff");
          renderMockReviewList();
          document.getElementById("mockReviewList").scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });

      // Region breakdown
      document.getElementById("mockResRegionBreak").innerHTML = [
        ["Assam-Specific", r.reg.assam, "border-amber-200 bg-amber-50"],
        ["National / Global", r.reg.nat, "border-slate-200 bg-slate-50"],
      ].map(([lbl, d, cls]) => {
        const pct = d.t ? Math.round((d.c / d.t) * 100) : 0;
        return `<div class="p-2.5 rounded-lg border ${cls}">
          <div class="flex items-center justify-between">
            <div><div class="font-bold text-slate-900">${lbl}</div><div class="text-[11px] text-slate-500">${d.t} questions · ${pct}% right</div></div>
            <div class="text-right font-semibold"><span class="text-emerald-700">${d.c}C</span> · <span class="text-rose-700">${d.w}W</span> · <span class="text-slate-500">${d.s}S</span></div>
          </div>
        </div>`;
      }).join("");

      // Topic breakdown sorted weakest-first
      document.getElementById("mockResTopicBreak").innerHTML = topicRows.map(x => `<button type="button" data-card-topic="${x.key}" class="text-left p-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50/40 transition cursor-pointer">
          <div class="flex items-center justify-between gap-1 mb-1">
            <span class="font-bold text-slate-800 truncate">${esc(x.short)}</span>
            <span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded border shrink-0 ${x.badgeCls}">${x.status}</span>
          </div>
          <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mb-1"><div class="h-full ${x.barCls}" style="width:${x.pct}%"></div></div>
          <div class="flex items-center justify-between text-[11px] font-semibold text-slate-600">
            <span>${x.c}/${x.t} right (${x.pct}%)</span>
            <span>${x.w}W · ${x.s}S</span>
          </div>
        </button>`).join("");
      document.querySelectorAll("[data-card-topic]").forEach(btn => {
        btn.addEventListener("click", () => {
          mockState.reviewTopic = btn.getAttribute("data-card-topic");
          if (topicSel) topicSel.value = mockState.reviewTopic;
          renderMockReviewList();
          document.getElementById("mockReviewList").scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });

      renderMockReviewList();
    }

    function renderMockReviewList() {
      const f = mockState.reviewFilter;
      const df = mockState.reviewDiff || "all";
      const tf = mockState.reviewTopic || "all";
      document.querySelectorAll("[data-rev-filter]").forEach(btn => {
        const active = btn.getAttribute("data-rev-filter") === f;
        btn.className = active
          ? "px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white cursor-pointer"
          : "px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer";
      });
      document.querySelectorAll("[data-rev-diff]").forEach(btn => {
        const lvl = btn.getAttribute("data-rev-diff");
        const active = lvl === df;
        if (active) btn.className = "px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-900 text-white cursor-pointer";
        else if (lvl === "Easy") btn.className = "px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-pointer";
        else if (lvl === "Medium") btn.className = "px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200 cursor-pointer";
        else if (lvl === "Hard") btn.className = "px-2.5 py-1 rounded-lg text-[11px] font-bold bg-rose-50 text-rose-800 border border-rose-200 cursor-pointer";
        else btn.className = "px-2.5 py-1 rounded-lg text-[11px] font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer";
      });

      const items = mockState.questions.map((m, i) => ({ m, i, picked: mockState.answers[i] || null, diff: getMockDifficulty(m) })).filter(x => {
        if (df !== "all" && x.diff !== df) return false;
        if (tf !== "all" && x.m.topic !== tf) return false;
        if (f === "wrong") return x.picked && x.picked !== x.m.answer;
        if (f === "correct") return x.picked === x.m.answer;
        if (f === "skipped") return !x.picked;
        if (f === "assam") return x.m.assam;
        return true;
      });

      document.getElementById("mockRevCount").textContent = `Showing ${items.length} of ${mockState.questions.length} questions`;
      const wrap = document.getElementById("mockReviewList");

      // Consolidated deduplicated Indian Polity Recall Queue from submitted results (NOT CSS classes)
      const polQueueMap = new Map();
      mockState.questions.forEach((mq, idx) => {
        const mod = mq && window.getRecallModule?.(mq);
        if (!mod) return;
        const mid = mod.module_id;
        const pk = mockState.answers[idx] || null;
        const isCorrect = pk === mq.answer;
        const isWrong = Boolean(pk && pk !== mq.answer);
        const isSkipped = !pk;
        if (!polQueueMap.has(mid)) polQueueMap.set(mid, { mod, total: 0, wrong: 0, skipped: 0, correct: 0, qid: mq.id });
        const entry = polQueueMap.get(mid);
        entry.total++;
        if (isWrong) entry.wrong++;
        else if (isSkipped) entry.skipped++;
        else if (isCorrect) entry.correct++;
      });
      const polQueueList = Array.from(polQueueMap.values()).sort((a, b) => (b.wrong + b.skipped) - (a.wrong + a.skipped) || b.total - a.total);
      const polBannerHtml = polQueueList.length ? `
        <div id="polMockRecallBanner" class="pol-review-queue">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <div class="font-bold text-[13.5px] text-[#213537]">Recall Queue (${polQueueList.length} deduplicated ${polQueueList.length === 1 ? "module" : "modules"})</div>
            <span class="text-[11px] font-semibold text-[#5a6f6c]">Built from submitted test results</span>
          </div>
          <div class="text-[12px] text-[#546664] mb-2.5">Review recommended microtopic notes below. Multiple questions from the same module are grouped into one reading recommendation.</div>
          <div class="flex flex-wrap gap-2">
            ${polQueueList.map(e => {
              const rec = (e.wrong + e.skipped) > 0;
              return `<div class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border ${rec ? "border-[#e6c0b8] bg-[#fcf5f3]" : "border-[#cbd9d7] bg-white"} text-[11.5px]">
                <button type="button" class="font-semibold text-[#213537] hover:underline cursor-pointer text-left" onclick="openRecallReader('${esc(e.mod.module_id)}','${esc(e.qid)}',{tab:'concept'})">${esc(e.mod.title)}</button>
                <span class="text-[10.5px] ${rec ? "text-[#9e3727] font-bold" : "text-[#607371]"}">${e.total} Q${e.total > 1 ? "s" : ""}${e.wrong ? ` · ${e.wrong} wrong` : ""}${e.skipped ? ` · ${e.skipped} skipped` : ""}</span>
                <button type="button" class="text-[10.5px] font-semibold text-[#476561] hover:underline cursor-pointer ml-1" onclick="launchRecallPractice('${esc(e.mod.module_id)}')" title="Practise related PYQs">Practise</button>
              </div>`;
            }).join("")}
          </div>
        </div>` : "";

      if (!items.length) {
        wrap.innerHTML = polBannerHtml + '<div class="bg-white rounded-xl border border-slate-200 py-8 text-center text-sm text-slate-500">No questions match the selected filters.</div>';
        return;
      }

      wrap.innerHTML = polBannerHtml + items.map(({ m, i, picked, diff }) => {
        const statusBadge = !picked
          ? '<span class="text-[10.5px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">Unattempted</span>'
          : (picked === m.answer
              ? '<span class="text-[10.5px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">✓ Correct</span>'
              : '<span class="text-[10.5px] font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-800">✗ Wrong</span>');
        const diffBadgeCls = diff === "Easy"
          ? "bg-emerald-50 text-emerald-800 border-emerald-200"
          : (diff === "Hard" ? "bg-rose-50 text-rose-800 border-rose-200" : "bg-amber-50 text-amber-800 border-amber-200");

        const optsHtml = ["A", "B", "C", "D"].map(L => {
          let cls = "mcq-opt-btn cursor-default";
          let tag = "";
          if (L === m.answer) {
            cls += " mcq-opt-correct";
            tag = `<span class="ml-auto text-[11px] font-extrabold text-emerald-700 shrink-0">${picked === L ? "✓ Your Answer" : "✓ Correct"}</span>`;
          } else if (picked === L) {
            cls += " mcq-opt-wrong";
            tag = '<span class="ml-auto text-[11px] font-extrabold text-rose-700 shrink-0">✗ Your Answer</span>';
          }
          return `<div class="${cls}"><span class="mcq-letter">${L}.</span><span class="flex-1">${qFormatOption(m.options[L])}</span>${tag}</div>`;
        }).join("");

        const recallBtnHtml = (typeof window.renderPolityRecallButtonHtml === "function")
          ? (typeof window.renderRecallButton === "function" ? window.renderRecallButton(m.id, (!picked ? "skipped" : (picked === m.answer ? "correct" : "wrong")), { recommend: !picked || picked !== m.answer, label: picked === m.answer ? "Recall Note" : "Recall Note", reason: !picked ? "Unattempted — Recall recommended" : (picked !== m.answer ? "Recall recommended" : "") }) : window.renderPolityRecallButtonHtml(m, { recommend: !picked || picked !== m.answer, label: picked === m.answer ? "Recall Note" : "Recall Note", reason: !picked ? "Unattempted — Recall recommended" : (picked !== m.answer ? "Recall recommended" : "") }))
          : "";
        return `<div class="mcq-card shadow-sm" data-qid="${esc(m.id)}">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[10.5px] font-extrabold px-2 py-0.5 rounded bg-slate-900 text-white">Q${i + 1}</span>
              <span class="text-[10px] font-extrabold px-2 py-0.5 rounded border ${diffBadgeCls}">${diff}</span>
              <span class="text-[10.5px] font-extrabold px-2 py-0.5 rounded ${m.isCce ? "bg-slate-700" : "bg-indigo-700"} text-white">${esc(m.exam)} · #${m.qnum}</span>
              ${m.assam ? '<span class="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-300">Assam</span>' : ''}
              <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">${esc(m.economyMicroTitle || m.polityMicroTitle || m.topicShort)}</span>
            </div>
            ${statusBadge}
          </div>
          <div class="text-[13.5px] font-semibold text-slate-900 leading-relaxed mb-2">${formatPreStem(m)}</div>
          <div class="pl-1 sm:pl-2">${optsHtml}</div>
          ${recallBtnHtml}
        </div>`;
      }).join("");
    }

    function renderMockView() {
      document.getElementById("mockSetupPanel").classList.toggle("hidden", mockState.phase !== "setup");
      document.getElementById("mockActivePanel").classList.toggle("hidden", mockState.phase !== "active");
      document.getElementById("mockResultPanel").classList.toggle("hidden", mockState.phase !== "result");
      if (mockState.phase === "setup") renderMockHistory();
      else if (mockState.phase === "active") { renderMockActiveQuestion(); renderMockPalette(); }
      else if (mockState.phase === "result") renderMockResults();
    }

    // Mock Test event wiring
    { const _el = document.getElementById("btnOpenMockFromDash"); if (_el) _el.addEventListener("click", () => switchView("mock")); }
    document.getElementById("btnStartMockTest").addEventListener("click", startMockTest);
    const _mpSel = document.getElementById("mockSourcePool");
    const _mkSel = document.getElementById("mockMarking");
    if (_mpSel) _mpSel.addEventListener("change", () => {
      const v = _mpSel.value;
      if (v === "cds") { mockMode = "cds_mode"; if (_mkSel) _mkSel.value = "cds"; }
      else if (v === "upsc" || v === "upsc_cds") { mockMode = "upsc_mode"; if (_mkSel) _mkSel.value = "upsc"; }
      else { mockMode = "apsc_mode"; if (_mkSel && (_mkSel.value === "cds" || _mkSel.value === "upsc")) _mkSel.value = "apsc"; }
      document.querySelectorAll("[data-mock-preset]").forEach(btn => {
        const isSel = btn.dataset.mockPreset === mockMode;
        btn.classList.toggle("border-emerald-400", isSel && mockMode === "apsc_mode");
        btn.classList.toggle("bg-emerald-500/20", isSel && mockMode === "apsc_mode");
        btn.classList.toggle("border-purple-400", isSel && mockMode === "upsc_mode");
        btn.classList.toggle("bg-purple-500/25", isSel && mockMode === "upsc_mode");
        btn.classList.toggle("border-teal-400", isSel && mockMode === "cds_mode");
        btn.classList.toggle("bg-teal-500/25", isSel && mockMode === "cds_mode");
        btn.classList.toggle("border-white/20", !isSel);
        btn.classList.toggle("bg-white/5", !isSel);
      });
      const startBtn = document.getElementById("btnStartMockTest");
      if (startBtn) {
        startBtn.textContent = mockMode === "cds_mode" ? "Start CDSE MOCK (120 Qs) →" : (mockMode === "upsc_mode" ? "Start UPSC MOCK (100 Qs) →" : "Start APSC MOCK (100 Qs) →");
      }
    });
    document.getElementById("btnClearMockHistory").addEventListener("click", () => {
      const modeLbl = mtActiveTab === "cds_mode" ? "CDSE GK" : (mtActiveTab === "upsc_mode" ? "UPSC Prelims" : "APSC Prelims");
      if (!confirm(`Clear all detailed ${modeLbl} mock records? (Legacy summaries remain preserved.)`)) return;
      const filtered = loadMockFullHistory().filter(r => r.mode !== mtActiveTab);
      saveMockFullHistory(filtered);
      renderMockHistory();
      if (typeof updateDashboardPerfCards === "function") updateDashboardPerfCards();
      showToast(`${modeLbl} mock history cleared.`);
    });
    document.getElementById("btnMockPrev").addEventListener("click", () => {
      if (mockState.currentIdx > 0) { mockState.currentIdx--; renderMockActiveQuestion(); renderMockPalette(); }
    });
    document.getElementById("btnMockNext").addEventListener("click", () => {
      if (mockState.currentIdx < mockState.questions.length - 1) { mockState.currentIdx++; renderMockActiveQuestion(); renderMockPalette(); }
    });
    document.getElementById("btnMockClearResp").addEventListener("click", () => {
      delete mockState.answers[mockState.currentIdx];
      renderMockActiveQuestion();
      renderMockPalette();
    });
    document.getElementById("btnMockMarkReview").addEventListener("click", () => {
      const i = mockState.currentIdx;
      if (mockState.marked[i]) delete mockState.marked[i];
      else mockState.marked[i] = true;
      renderMockActiveQuestion();
      renderMockPalette();
    });
    document.getElementById("btnSubmitMockNow").addEventListener("click", () => {
      const total = mockState.questions.length;
      const ans = Object.keys(mockState.answers).length;
      const unans = total - ans;
      const msg = unans > 0
        ? `You have answered ${ans} of ${total} questions (${unans} unanswered). Submit now and view your scorecard?`
        : `All ${total} questions answered! Submit now and view your scorecard?`;
      const modal = document.getElementById("mockSubmitModal");
      const msgEl = document.getElementById("mockSubmitModalMsg");
      if (modal && msgEl) {
        msgEl.textContent = msg;
        modal.classList.remove("hidden");
      } else {
        finishMockTest("Submitted manually");
      }
    });
    const _btnCancelSub = document.getElementById("btnCancelSubmitModal");
    if (_btnCancelSub) _btnCancelSub.addEventListener("click", () => {
      document.getElementById("mockSubmitModal")?.classList.add("hidden");
    });
    const _btnConfSub = document.getElementById("btnConfirmSubmitModal");
    if (_btnConfSub) _btnConfSub.addEventListener("click", () => {
      document.getElementById("mockSubmitModal")?.classList.add("hidden");
      finishMockTest("Submitted manually");
    });
    document.getElementById("btnMockRetakeNew").addEventListener("click", startMockTest);
    document.getElementById("btnMockBackSetup").addEventListener("click", () => {
      stopMockTimer();
      mockState.phase = "setup";
      renderMockView();
    });
    document.querySelectorAll("[data-rev-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        mockState.reviewFilter = btn.getAttribute("data-rev-filter");
        renderMockReviewList();
      });
    });
    document.querySelectorAll("[data-rev-diff]").forEach(btn => {
      btn.addEventListener("click", () => {
        mockState.reviewDiff = btn.getAttribute("data-rev-diff");
        renderMockReviewList();
      });
    });
    const revTopicSel = document.getElementById("mockReviewTopicSel");
    if (revTopicSel) {
      revTopicSel.addEventListener("change", () => {
        mockState.reviewTopic = revTopicSel.value;
        renderMockReviewList();
      });
    }

    // Boot moved to end of script so all modules are initialized first
  
    let umPage = 1;
    let umInited = false;
    function initUpscMainsControls() {
      if (umInited) return;
      umInited = true;
      const ySel = document.getElementById("umFilterYear");
      const years = [...new Set(UPSC_MAINS_PYQS.map(q => q.year))].sort((a, b) => b - a);
      years.forEach(y => {
        const opt = document.createElement("option");
        opt.value = String(y);
        opt.textContent = String(y);
        ySel.appendChild(opt);
      });
      ["umSearch", "umFilterPaper", "umFilterYear", "umFilterStatus"].forEach(id => {
        const el = document.getElementById(id);
        el.addEventListener(id === "umSearch" ? "input" : "change", () => { umPage = 1; renderUpscMainsView(); });
      });
      document.getElementById("umResetBtn").addEventListener("click", () => {
        document.getElementById("umSearch").value = "";
        document.getElementById("umFilterPaper").value = "all";
        document.getElementById("umFilterYear").value = "all";
        document.getElementById("umFilterStatus").value = "all";
        umPage = 1;
        renderUpscMainsView();
      });
      ["umPrevBtn", "umPrevBtn2"].forEach(id => {
        document.getElementById(id).addEventListener("click", () => { if (umPage > 1) { umPage--; renderUpscMainsView(); window.scrollTo({top: 0, behavior: "smooth"}); } });
      });
      ["umNextBtn", "umNextBtn2"].forEach(id => {
        document.getElementById(id).addEventListener("click", () => { umPage++; renderUpscMainsView(); window.scrollTo({top: 0, behavior: "smooth"}); });
      });
      document.getElementById("umList").addEventListener("change", (e) => {
        const cb = e.target.closest("input[data-um-cb]");
        if (!cb) return;
        const id = cb.getAttribute("data-um-cb");
        const field = cb.getAttribute("data-um-field");
        if (!state[id]) state[id] = { studied: false, revised: false };
        state[id][field] = cb.checked;
        if (field === "revised" && cb.checked) state[id].studied = true;
        saveState();
        renderUpscMainsView();
      });
      document.getElementById("umPaperStrip").addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-um-paper]");
        if (!btn) return;
        const p = btn.getAttribute("data-um-paper");
        document.getElementById("umFilterPaper").value = p;
        umPage = 1;
        renderUpscMainsView();
      });
    }

    function renderUpscMainsView() {
      initUpscMainsControls();
      const sCount = UPSC_MAINS_PYQS.filter(q => state[q.id] && state[q.id].studied).length;
      const rCount = UPSC_MAINS_PYQS.filter(q => state[q.id] && state[q.id].revised).length;
      document.getElementById("umStudiedStat").textContent = `${sCount}/${UPSC_MAINS_PYQS.length.toLocaleString()}`;
      document.getElementById("umRevisedStat").textContent = `${rCount}/${UPSC_MAINS_PYQS.length.toLocaleString()}`;

      const papers = ["GS-I", "GS-II", "GS-III", "GS-IV"];
      document.getElementById("umPaperStrip").innerHTML = papers.map(p => {
        const pqs = UPSC_MAINS_PYQS.filter(q => q.paper === p);
        const ps = pqs.filter(q => state[q.id] && state[q.id].studied).length;
        return `<button type="button" data-um-paper="${p}" class="text-left p-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-purple-50 hover:border-purple-300 transition cursor-pointer">
          <div class="text-xs font-extrabold text-purple-900">${p}</div>
          <div class="text-[11px] text-slate-600 font-semibold">${pqs.length} Qs · ${ps} studied</div>
        </button>`;
      }).join("");

      const q = document.getElementById("umSearch").value.trim().toLowerCase();
      const fp = document.getElementById("umFilterPaper").value;
      const fy = document.getElementById("umFilterYear").value;
      const fs = document.getElementById("umFilterStatus").value;

      const filtered = UPSC_MAINS_PYQS.filter(item => {
        if (fp !== "all" && item.paper !== fp) return false;
        if (fy !== "all" && String(item.year) !== fy) return false;
        const st = state[item.id] || {};
        if (fs === "pending" && st.studied) return false;
        if (fs === "studied" && !st.studied) return false;
        if (fs === "revised" && !st.revised) return false;
        if (q) {
          const hay = (item.year + " " + item.paper + " " + item.qno + " " + item.text + " " + item.tag).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const totalPages = Math.max(1, Math.ceil(filtered.length / UM_PER_PAGE));
      if (umPage > totalPages) umPage = totalPages;
      const start = (umPage - 1) * UM_PER_PAGE;
      const slice = filtered.slice(start, start + UM_PER_PAGE);

      document.getElementById("umResultCount").textContent =
        `Showing ${filtered.length ? start + 1 : 0}–${Math.min(start + UM_PER_PAGE, filtered.length)} of ${filtered.length} questions (Page ${umPage}/${totalPages})`;

      ["umPrevBtn", "umPrevBtn2"].forEach(id => { document.getElementById(id).disabled = umPage <= 1; });
      ["umNextBtn", "umNextBtn2"].forEach(id => { document.getElementById(id).disabled = umPage >= totalPages; });

      const listEl = document.getElementById("umList");
      if (!filtered.length) {
        listEl.innerHTML = `<div class="bg-white rounded-xl border border-slate-200 py-10 text-center text-sm text-slate-500">No UPSC Mains questions match your filters.</div>`;
        return;
      }

      const paperColor = {
        "GS-I": "bg-amber-800",
        "GS-II": "bg-blue-800",
        "GS-III": "bg-emerald-800",
        "GS-IV": "bg-purple-800",
      };

      listEl.innerHTML = slice.map(item => {
        const st = state[item.id] || { studied: false, revised: false };
        const cardCls = st.revised ? "border-indigo-300 bg-indigo-50/40" : (st.studied ? "border-emerald-300 bg-emerald-50/30" : "border-slate-200 bg-white");
        return `<div class="rounded-xl border ${cardCls} p-4 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[10.5px] font-extrabold px-2 py-0.5 rounded ${paperColor[item.paper] || 'bg-slate-800'} text-white">${item.paper} · ${item.year} · ${item.qno}</span>
              ${item.marks ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">${esc(item.marks)}</span>` : ''}
              ${item.words ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">${esc(item.words)}</span>` : ''}
              ${item.tag ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-purple-50 text-purple-800 border border-purple-200">${esc(item.tag)}</span>` : ''}
            </div>
            <div class="flex items-center gap-3 no-print">
              <label class="inline-flex items-center gap-1.5 cursor-pointer text-[11px] font-semibold ${st.studied ? "text-emerald-700" : "text-slate-500"}">
                <input type="checkbox" class="cb-custom cb-studied !w-4 !h-4" data-um-cb="${item.id}" data-um-field="studied" ${st.studied ? "checked" : ""} />
                Studied
              </label>
              <label class="inline-flex items-center gap-1.5 cursor-pointer text-[11px] font-semibold ${st.revised ? "text-indigo-700" : "text-slate-500"}">
                <input type="checkbox" class="cb-custom cb-revised !w-4 !h-4" data-um-cb="${item.id}" data-um-field="revised" ${st.revised ? "checked" : ""} />
                Revised
              </label>
            </div>
          </div>
          <div class="text-sm text-slate-800 leading-relaxed font-medium">${formatPreStem(item)}</div>
        </div>`;
      }).join("");
    }

  
    document.querySelectorAll("[data-mock-preset]").forEach(btn => {
      btn.addEventListener("click", () => setMockPreset(btn.dataset.mockPreset));
    });
    if (typeof setMockPreset === "function") setMockPreset("apsc_mode");
    const _mtTimeEl = document.getElementById("mtTimeFilter");
    if (_mtTimeEl) _mtTimeEl.addEventListener("change", () => { mtTimePeriod = _mtTimeEl.value; renderMockHistory(); });
    const _poolChangeEl = document.getElementById("mockSourcePool");
    if (_poolChangeEl) _poolChangeEl.addEventListener("change", () => { if (typeof updateMockSummaryCard === "function") updateMockSummaryCard(); });
    const _markChangeEl = document.getElementById("mockMarking");
    if (_markChangeEl) _markChangeEl.addEventListener("change", () => { if (typeof updateMockSummaryCard === "function") updateMockSummaryCard(); });
  
    function openPrelimsBucket(val) {
      if (typeof prePracticeCollection !== 'undefined') prePracticeCollection = null;
      if (val === 'group:upsc_qb') {
        if (typeof preQb !== 'undefined') preQb = 'upsc_qb';
      } else if (val === 'group:entire_qb') {
        if (typeof preQb !== 'undefined') preQb = 'entire_qb';
      } else {
        if (typeof preQb !== 'undefined') preQb = 'apsc_qb';
      }
      const qbSel = document.getElementById('preQbSelect');
      if (qbSel && typeof preQb !== 'undefined') qbSel.value = preQb;
      if (typeof prePage !== 'undefined') prePage = 1;
      if (typeof preFocusIdx !== 'undefined') preFocusIdx = 0;
      switchView('prelims');
    }
    function openUpscMainsPaper(paperId) {
      switchView('upsc-mains');
      const sel = document.getElementById('umFilterPaper');
      if (sel) { sel.value = paperId; }
      if (typeof umPage !== 'undefined') umPage = 1;
      if (typeof renderUpscMainsView === 'function') renderUpscMainsView();
    }
    (function(){
      const btnPQ = document.getElementById('btnTogglePriorityQueue');
      const drwPQ = document.getElementById('priorityQueueDrawer');
      if (btnPQ && drwPQ) {
        btnPQ.addEventListener('click', () => {
          drwPQ.classList.toggle('hidden');
          if (!drwPQ.classList.contains('hidden')) drwPQ.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
    })();


      if (typeof renderPrelimsProgressPanel === "function") renderPrelimsProgressPanel();
  
    // =========================================================================
    // SAFE STORAGE HELPERS & ENHANCED MOCK / DAILY QUIZ PERSISTENCE
    // =========================================================================
    const DAILY_QUIZ_STATE_KEY = "apsc_daily_quiz_state_v1";
    const DAILY_QUIZ_HISTORY_KEY = "apsc_daily_quiz_history_v1";
    const MOCK_FULL_HISTORY_KEY = "apsc_mock_full_history_v1";
    const DQ_TOTAL_Q = 25;
    const DQ_TARGET_ASSAM = 8;
    const DQ_SUBJECT_KEYS = ["i", "ii", "iii", "iv", "v", "vi", "vii"];

    function showStorageWarning(msg) {
      const el = document.getElementById("storageWarningBar");
      if (!el) return;
      el.textContent = msg;
      el.classList.remove("hidden");
      showToast(msg);
    }

    function safeSetStorage(key, value) {
      try {
        localStorage.setItem(key, value);
        return true;
      } catch (e) {
        showStorageWarning("Browser storage is full or unavailable. Please download a Backup JSON immediately to avoid losing progress or test histories.");
        return false;
      }
    }

    function loadMockFullHistory() {
      try {
        const raw = localStorage.getItem(MOCK_FULL_HISTORY_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
      } catch (e) {
        return [];
      }
    }

    function saveMockFullHistory(list) {
      return safeSetStorage(MOCK_FULL_HISTORY_KEY, JSON.stringify(list));
    }

    function loadDailyQuizState() {
      try {
        const raw = localStorage.getItem(DAILY_QUIZ_STATE_KEY);
        const obj = raw ? JSON.parse(raw) : null;
        if (obj && typeof obj === "object") {
          if (!obj.upsc) obj.upsc = {};
          if (!obj.apsc) obj.apsc = {};
          return obj;
        }
      } catch (e) {}
      return { upsc: {}, apsc: {} };
    }

    function saveDailyQuizState(obj) {
      return safeSetStorage(DAILY_QUIZ_STATE_KEY, JSON.stringify(obj));
    }

    function loadDailyQuizHistory() {
      try {
        const raw = localStorage.getItem(DAILY_QUIZ_HISTORY_KEY);
        const obj = raw ? JSON.parse(raw) : null;
        if (obj && typeof obj === "object") {
          if (!Array.isArray(obj.upsc)) obj.upsc = [];
          if (!Array.isArray(obj.apsc)) obj.apsc = [];
          return obj;
        }
      } catch (e) {}
      return { upsc: [], apsc: [] };
    }

    function saveDailyQuizHistory(obj) {
      return safeSetStorage(DAILY_QUIZ_HISTORY_KEY, JSON.stringify(obj));
    }

    // =========================================================================
    // DAILY MCQ QUIZ ENGINE (25 Qs · 7-Subject Rotating Allocation · Persistent)
    // =========================================================================
    var dqMode = "upsc";           // "upsc" | "apsc"
    var dqPhase = "overview";      // "overview" | "active" | "review"
    var dqActiveDate = null;       // YYYY-MM-DD
    var dqCurrentIdx = 0;
    var dqTimerId = null;
    var dqReviewRecord = null;
    var dqReviewFilter = "all";
    var dqChartInstance = null;

    function getTodayDateKey() {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, "0");
      const d = String(now.getDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    }

    function formatDisplayDate(dateKey) {
      const parts = String(dateKey || "").split("-").map(Number);
      if (parts.length !== 3) return dateKey;
      const dt = new Date(parts[0], parts[1] - 1, parts[2]);
      return dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    }

    function getDailySubjectAllocation(dateKey) {
      const [y, m, d] = String(dateKey).split("-").map(Number);
      const dayIndex = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
      const alloc = {};
      DQ_SUBJECT_KEYS.forEach(k => { alloc[k] = 3; });
      const start = ((dayIndex * 4) % 7 + 7) % 7;
      for (let i = 0; i < 4; i++) {
        alloc[DQ_SUBJECT_KEYS[(start + i) % 7]]++;
      }
      return alloc;
    }

    function isEligibleForDailyQuiz(q) {
      if (!qEligible(q)) return false;
      if (!q || !q.id) return false;
      if (!["A", "B", "C", "D"].includes(q.answer) || q.answerStatus === "unverified") return false;
      if (!q.options || !["A", "B", "C", "D"].every(k => String(q.options[k] || "").trim().length > 0)) return false;
      const stem = String(q.stem || "").trim();
      if (stem.length < 10) return false;
      const combined = (stem + " " + String(q.expl || "")).toLowerCase();
      if (/\b(question dropped|dropped by|cancelled question|ambiguous question)\b/.test(combined)) return false;
      return true;
    }

    function getUsedQuestionIdsForMode(mode) {
      const hist = loadDailyQuizHistory();
      const used = new Set();
      (hist[mode] || []).forEach(rec => {
        (rec.questionIds || []).forEach(id => used.add(id));
      });
      return used;
    }

    function pickFromPool(unusedPool, usedPool, count) {
      const u = fisherYatesShuffle(unusedPool);
      const picked = u.slice(0, count);
      if (picked.length < count) {
        const prev = fisherYatesShuffle(usedPool);
        picked.push(...prev.slice(0, count - picked.length));
      }
      return picked;
    }

    function generateDailyQuizForDate(mode, dateKey) {
      const alloc = getDailySubjectAllocation(dateKey);
      const usedIds = getUsedQuestionIdsForMode(mode);
      let pool = PRELIMS_MCQS.filter(isEligibleForDailyQuiz);
      if (mode === "upsc") pool = pool.filter(q => !q.assam);

      const bySubj = {};
      DQ_SUBJECT_KEYS.forEach(k => { bySubj[k] = pool.filter(q => q.topic === k); });

      let selected = [];

      if (mode === "upsc") {
        DQ_SUBJECT_KEYS.forEach(k => {
          const unused = bySubj[k].filter(q => !usedIds.has(q.id));
          const used = bySubj[k].filter(q => usedIds.has(q.id));
          selected.push(...pickFromPool(unused, used, alloc[k]));
        });
      } else {
        // APSC mode: target ~8 Assam-specific Qs distributed inside subject quotas (never an 8th subject)
        const assamQuota = {};
        DQ_SUBJECT_KEYS.forEach(k => { assamQuota[k] = 0; });
        let rem = DQ_TARGET_ASSAM;

        // First pass: up to 1 unused/available Assam Q per subject (prioritise subjects with more Assam Qs)
        const availBySubj = {};
        DQ_SUBJECT_KEYS.forEach(k => { availBySubj[k] = bySubj[k].filter(q => q.assam); });

        // Round-robin pass (respecting alloc[k] and available Assam count)
        const shuffledOrder = fisherYatesShuffle(DQ_SUBJECT_KEYS);
        for (let cap = 1; cap <= 3 && rem > 0; cap++) {
          for (const k of shuffledOrder) {
            if (rem <= 0) break;
            if (assamQuota[k] < cap && assamQuota[k] < alloc[k] && assamQuota[k] < availBySubj[k].length) {
              assamQuota[k]++;
              rem--;
            }
          }
        }

        DQ_SUBJECT_KEYS.forEach(k => {
          const aCount = assamQuota[k];
          const nCount = alloc[k] - aCount;
          if (aCount > 0) {
            const aUnused = availBySubj[k].filter(q => !usedIds.has(q.id));
            const aUsed = availBySubj[k].filter(q => usedIds.has(q.id));
            selected.push(...pickFromPool(aUnused, aUsed, aCount));
          }
          if (nCount > 0) {
            const nonAssam = bySubj[k].filter(q => !q.assam);
            const nUnused = nonAssam.filter(q => !usedIds.has(q.id));
            const nUsed = nonAssam.filter(q => usedIds.has(q.id));
            selected.push(...pickFromPool(nUnused, nUsed, nCount));
          }
        });
      }

      selected = fisherYatesShuffle(selected);
      const quizObj = {
        date: dateKey,
        mode,
        alloc,
        questionIds: selected.map(q => q.id),
        answers: {},
        submitted: false,
        startedAt: null,
        elapsedSec: 0,
        resultId: null,
      };
      const st = loadDailyQuizState();
      st[mode][dateKey] = quizObj;
      saveDailyQuizState(st);
      return quizObj;
    }

    function getOrCreateTodayQuiz(mode) {
      const today = getTodayDateKey();
      const st = loadDailyQuizState();
      if (st[mode] && st[mode][today] && Array.isArray(st[mode][today].questionIds) && st[mode][today].questionIds.length === DQ_TOTAL_Q) {
        return st[mode][today];
      }
      return generateDailyQuizForDate(mode, today);
    }

    function pauseDailyQuizTimer() {
      if (typeof dqTimerId !== "undefined" && dqTimerId) {
        clearInterval(dqTimerId);
        dqTimerId = null;
      }
    }

    function startDailyQuizTimer() {
      pauseDailyQuizTimer();
      dqTimerId = setInterval(() => {
        if (currentView !== "daily-quiz" || dqPhase !== "active") {
          pauseDailyQuizTimer();
          return;
        }
        const st = loadDailyQuizState();
        const qz = st[dqMode] && st[dqMode][dqActiveDate];
        if (!qz || qz.submitted) {
          pauseDailyQuizTimer();
          return;
        }
        qz.elapsedSec = (qz.elapsedSec || 0) + 1;
        const el = document.getElementById("dqElapsedDisplay");
        if (el) el.textContent = formatClock(qz.elapsedSec);
        if (qz.elapsedSec % 5 === 0) saveDailyQuizState(st);
      }, 1000);
    }

    function formatDqScore(mode, score) {
      return mode === "upsc" ? Number(score).toFixed(2) : (Number.isInteger(score) ? String(score) : Number(score).toFixed(1));
    }

    function renderDailyQuizView() {
      document.getElementById("dqModeUpscBtn").classList.toggle("dq-tab-active", dqMode === "upsc");
      document.getElementById("dqModeApscBtn").classList.toggle("dq-tab-active", dqMode === "apsc");

      document.getElementById("dqOverviewPanel").classList.toggle("hidden", dqPhase !== "overview");
      document.getElementById("dqActivePanel").classList.toggle("hidden", dqPhase !== "active");
      document.getElementById("dqReviewPanel").classList.toggle("hidden", dqPhase !== "review");

      if (dqPhase === "overview") {
        pauseDailyQuizTimer();
        renderDailyQuizOverview();
      } else if (dqPhase === "active") {
        renderDailyQuizActive();
        startDailyQuizTimer();
      } else if (dqPhase === "review") {
        pauseDailyQuizTimer();
        renderDailyQuizReview();
      }
    }

    function renderDailyQuizOverview() {
      const today = getTodayDateKey();
      const qz = getOrCreateTodayQuiz(dqMode);
      const answeredCnt = Object.keys(qz.answers || {}).length;

      document.getElementById("dqTodayDateBadge").textContent = formatDisplayDate(today);
      document.getElementById("dqTodayTitle").textContent = dqMode === "upsc"
        ? "UPSC Daily Quiz — 25 Questions"
        : "APSC Daily Quiz — 25 Questions";
      document.getElementById("dqTodayMeta").textContent = dqMode === "upsc"
        ? "Excludes Assam-specific questions · +2 / −0.667 marking · Max 50 marks · Untimed"
        : "Includes ~8 Assam-specific questions inside subjects · +2 / −0.5 marking · Max 50 marks · Untimed";

      // Allocation pills
      const alloc = qz.alloc || getDailySubjectAllocation(today);
      document.getElementById("dqTodayAllocStrip").innerHTML = PRELIMS_TOPICS.map(t =>
        `<span class="text-[11px] font-medium px-2 py-0.5 rounded bg-[#f4f7f6] border border-[#e0e8e5] text-[#4b5e5d]">${esc(t.short)}: <strong class="text-[#1d2f30]">${alloc[t.key] || 0}</strong></span>`
      ).join("");

      const statusBadge = document.getElementById("dqTodayStatusBadge");
      const primaryBtn = document.getElementById("btnDqPrimaryAction");
      const reviewBtn = document.getElementById("btnDqViewLastReview");

      if (qz.submitted) {
        statusBadge.textContent = "Completed";
        primaryBtn.classList.add("hidden");
        reviewBtn.classList.remove("hidden");
        reviewBtn.textContent = "Review Today's Quiz";
      } else if (answeredCnt > 0 || (qz.elapsedSec || 0) > 0) {
        statusBadge.textContent = `In Progress (${answeredCnt}/${DQ_TOTAL_Q})`;
        primaryBtn.classList.remove("hidden");
        primaryBtn.textContent = "Resume Today's Quiz";
        reviewBtn.classList.add("hidden");
      } else {
        statusBadge.textContent = "Ready";
        primaryBtn.classList.remove("hidden");
        primaryBtn.textContent = "Start Today's Quiz";
        reviewBtn.classList.add("hidden");
      }

      // Stats from history
      const hist = loadDailyQuizHistory()[dqMode] || [];
      const cnt = hist.length;
      const avgScore = cnt ? (hist.reduce((a, r) => a + Number(r.score || 0), 0) / cnt) : null;
      const bestScore = cnt ? Math.max(...hist.map(r => Number(r.score || 0))) : null;
      const avgAcc = cnt ? Math.round(hist.reduce((a, r) => a + Number(r.accuracy || 0), 0) / cnt) : null;

      document.getElementById("dqStatCount").textContent = cnt;
      document.getElementById("dqStatAvg").textContent = avgScore !== null ? formatDqScore(dqMode, avgScore) : "—";
      document.getElementById("dqStatBest").textContent = bestScore !== null ? formatDqScore(dqMode, bestScore) : "—";
      document.getElementById("dqStatAcc").textContent = avgAcc !== null ? `${avgAcc}%` : "—";
      document.getElementById("dqHistCountLbl").textContent = `${cnt} ${cnt === 1 ? "record" : "records"}`;

      // Line chart
      const canvas = document.getElementById("dqScoreChart");
      const empty = document.getElementById("dqScoreChartEmpty");
      if (dqChartInstance) { dqChartInstance.destroy(); dqChartInstance = null; }
      if (canvas && empty) {
        if (!cnt) {
          empty.classList.remove("hidden");
        } else {
          empty.classList.add("hidden");
          const chron = hist.slice().reverse();
          if (typeof Chart !== "undefined") dqChartInstance = new Chart(canvas.getContext("2d"), {
            type: "line",
            data: {
              labels: chron.map(r => formatDisplayDate(r.date)),
              datasets: [{
                label: "Score (/50)",
                data: chron.map(r => Number(Number(r.score || 0).toFixed(2))),
                borderColor: "#4e7069",
                backgroundColor: "rgba(78, 112, 105, 0.12)",
                tension: 0.25,
                fill: true,
                pointRadius: 3.5,
                pointBackgroundColor: "#1d2f30",
              }],
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { display: false } },
              scales: {
                y: { suggestedMin: 0, suggestedMax: 50, grid: { color: "#e8efec" }, ticks: { font: { size: 10 }, color: "#607371" } },
                x: { grid: { display: false }, ticks: { font: { size: 10 }, color: "#607371", maxRotation: 25 } },
              },
            },
          });
        }
      }

      // Cumulative subject accuracy
      const agg = {};
      PRELIMS_TOPICS.forEach(t => { agg[t.key] = { c: 0, w: 0, s: 0, t: 0 }; });
      hist.forEach(r => {
        const sm = r.subjectStats || {};
        DQ_SUBJECT_KEYS.forEach(k => {
          if (sm[k]) {
            agg[k].c += sm[k].c || 0;
            agg[k].w += sm[k].w || 0;
            agg[k].s += sm[k].s || 0;
            agg[k].t += sm[k].t || 0;
          }
        });
      });
      document.getElementById("dqSubjectStatsWrap").innerHTML = PRELIMS_TOPICS.map(t => {
        const d = agg[t.key];
        const att = d.c + d.w;
        const acc = att ? Math.round((d.c / att) * 100) : null;
        return `<div>
          <div class="flex items-center justify-between gap-2 mb-0.5">
            <span class="font-medium text-[#1d2f30]">${esc(t.short)}</span>
            <span class="text-[#607371]">${acc !== null ? `<strong class="text-[#1d2f30]">${acc}%</strong> (${d.c}/${att} att.)` : "—"}</span>
          </div>
          <div class="min-bar-track"><div class="min-bar-fill" style="width:${acc !== null ? acc : 0}%"></div></div>
        </div>`;
      }).join("");

      // Historical table
      const hWrap = document.getElementById("dqHistoryWrap");
      if (!cnt) {
        hWrap.innerHTML = 'No completed quizzes yet for this mode.';
      } else {
        hWrap.innerHTML = `<div class="overflow-x-auto"><table class="w-full text-left text-xs border-collapse">
          <thead><tr class="border-b border-[#e5ece9] text-[#607371] uppercase text-[10px]">
            <th class="py-2 pr-3">Date</th>
            <th class="py-2 pr-3">Score</th>
            <th class="py-2 pr-3">C / W / S</th>
            <th class="py-2 pr-3">Accuracy</th>
            <th class="py-2 pr-3">Time Taken</th>
            <th class="py-2 text-right">Action</th>
          </tr></thead>
          <tbody>${hist.map(r => `<tr class="border-b border-[#eef2f0]">
            <td class="py-2 pr-3 font-medium text-[#1d2f30] whitespace-nowrap">${esc(formatDisplayDate(r.date))}</td>
            <td class="py-2 pr-3 font-bold text-[#1d2f30] whitespace-nowrap">${esc(formatDqScore(r.mode, r.score))} / 50</td>
            <td class="py-2 pr-3 whitespace-nowrap"><span class="text-emerald-700 font-bold">${r.correct}</span> / <span class="text-rose-700 font-bold">${r.wrong}</span> / <span class="text-[#607371]">${r.skipped}</span></td>
            <td class="py-2 pr-3 font-semibold text-[#1d2f30]">${r.accuracy}%</td>
            <td class="py-2 pr-3 font-mono text-[#607371] whitespace-nowrap">${esc(r.timeUsed || formatClock(r.timeUsedSec || 0))}</td>
            <td class="py-2 text-right"><button type="button" onclick="openDailyQuizReview('${esc(r.mode)}','${esc(r.id)}')" class="px-2.5 py-1 rounded border border-[#d7e0dd] bg-white hover:bg-[#eaf1ef] text-[11px] font-semibold text-[#1d2f30] cursor-pointer">Review</button></td>
          </tr>`).join("")}</tbody>
        </table></div>`;
      }
    }

    function getQuestionById(id) {
      if (!window._preMcqMap) {
        window._preMcqMap = {};
        PRELIMS_MCQS.forEach(q => { window._preMcqMap[q.id] = q; });
      }
      return window._preMcqMap[id] || null;
    }

    function startOrResumeTodayQuiz() {
      const today = getTodayDateKey();
      const qz = getOrCreateTodayQuiz(dqMode);
      if (qz.submitted && qz.resultId) {
        openDailyQuizReview(dqMode, qz.resultId);
        return;
      }
      dqActiveDate = today;
      dqCurrentIdx = 0;
      dqPhase = "active";
      renderDailyQuizView();
    }

    function renderDailyQuizActive() {
      const st = loadDailyQuizState();
      const qz = st[dqMode] && st[dqMode][dqActiveDate];
      if (!qz) { dqPhase = "overview"; renderDailyQuizView(); return; }
      const qId = qz.questionIds[dqCurrentIdx];
      const q = getQuestionById(qId);
      if (!q) return;

      document.getElementById("dqRunModeBadge").textContent = dqMode === "upsc" ? "UPSC Daily Quiz" : "APSC Daily Quiz";
      document.getElementById("dqRunProgress").textContent = `Question ${dqCurrentIdx + 1} of ${qz.questionIds.length}`;
      document.getElementById("dqRunAnsweredCount").textContent = `${Object.keys(qz.answers || {}).length} answered`;
      document.getElementById("dqElapsedDisplay").textContent = formatClock(qz.elapsedSec || 0);

      document.getElementById("dqRunMetaTags").innerHTML = `
        <span class="text-[10.5px] font-semibold px-2 py-0.5 rounded bg-[#f1f5f4] text-[#4b5e5d] border border-[#dce4e1]">${esc(q.topicShort || q.topic)}</span>
        <span class="text-[10.5px] font-medium px-2 py-0.5 rounded bg-white text-[#607371] border border-[#e5ece9]">${esc(q.exam)}</span>
        ${q.assam ? '<span class="text-[10.5px] font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">Assam</span>' : ''}
      `;
      document.getElementById("dqRunStem").innerHTML = formatPreStem(q);

      const selected = (qz.answers || {})[dqCurrentIdx] || null;
      document.getElementById("dqRunOptions").innerHTML = ["A", "B", "C", "D"].map(opt => {
        const isSel = selected === opt;
        return `<button type="button" data-dq-opt="${opt}" class="dq-opt-btn ${isSel ? "dq-opt-selected" : ""}">
          <span class="inline-flex items-center justify-center w-6 h-6 rounded-full border ${isSel ? "bg-[#4e7069] border-[#46645e] text-white" : "border-[#cbd5d1] text-[#4b5e5d]"} text-[11px] font-bold mr-2.5">${opt}</span>
          <span>${qFormatOption(q.options[opt] || "")}</span>
        </button>`;
      }).join("");

      document.querySelectorAll("[data-dq-opt]").forEach(btn => {
        btn.addEventListener("click", () => {
          const st2 = loadDailyQuizState();
          const qz2 = st2[dqMode][dqActiveDate];
          if (!qz2 || qz2.submitted) return;
          qz2.answers[dqCurrentIdx] = btn.dataset.dqOpt;
          saveDailyQuizState(st2);
          renderDailyQuizActive();
        });
      });

      document.getElementById("btnDqPrev").disabled = dqCurrentIdx === 0;
      document.getElementById("btnDqNext").textContent = dqCurrentIdx === qz.questionIds.length - 1 ? "Review & Submit" : "Next →";

      // Palette
      document.getElementById("dqRunPalette").innerHTML = qz.questionIds.map((_, i) => {
        const ans = (qz.answers || {})[i];
        const cls = ["dq-pal-btn"];
        if (ans) cls.push("dq-pal-answered");
        if (i === dqCurrentIdx) cls.push("dq-pal-current");
        return `<button type="button" data-dq-pal="${i}" class="${cls.join(" ")}">${i + 1}</button>`;
      }).join("");
      document.querySelectorAll("[data-dq-pal]").forEach(btn => {
        btn.addEventListener("click", () => {
          dqCurrentIdx = Number(btn.dataset.dqPal);
          renderDailyQuizActive();
        });
      });
    }

    function submitDailyQuiz() {
      const st = loadDailyQuizState();
      const qz = st[dqMode] && st[dqMode][dqActiveDate];
      if (!qz || qz.submitted) return;

      const answered = Object.keys(qz.answers || {}).length;
      if (answered < qz.questionIds.length) {
        if (!confirm(`You have answered ${answered} of ${qz.questionIds.length} questions. Submit now?`)) return;
      }

      pauseDailyQuizTimer();
      const qs = qz.questionIds.map(id => getQuestionById(id));
      let correct = 0, wrong = 0, skipped = 0;
      const subjectStats = {};
      PRELIMS_TOPICS.forEach(t => { subjectStats[t.key] = { key: t.key, short: t.short, c: 0, w: 0, s: 0, t: 0 }; });
      const correctAnswers = [];

      qs.forEach((q, i) => {
        const cAns = q ? q.answer : "";
        correctAnswers.push(cAns);
        const pick = (qz.answers || {})[i];
        const tk = q ? q.topic : "i";
        if (subjectStats[tk]) subjectStats[tk].t++;
        if (!pick) {
          skipped++;
          if (subjectStats[tk]) subjectStats[tk].s++;
        } else if (pick === cAns) {
          correct++;
          if (subjectStats[tk]) subjectStats[tk].c++;
          if (typeof recordCanonicalAttempt === "function" && q && q.id) recordCanonicalAttempt(q.id, pick, true, "daily_quiz");
        } else {
          wrong++;
          if (subjectStats[tk]) subjectStats[tk].w++;
          if (typeof recordCanonicalAttempt === "function" && q && q.id) recordCanonicalAttempt(q.id, pick, false, "daily_quiz");
        }
      });

      const penalty = dqMode === "upsc" ? (2 / 3) : 0.5;
      const rawScore = correct * 2 - wrong * penalty;
      const score = Number(rawScore.toFixed(3));
      const attempted = correct + wrong;
      const accuracy = attempted ? Math.round((correct / attempted) * 100) : 0;
      const timeUsedSec = qz.elapsedSec || 0;
      const recId = `dq-${dqMode}-${qz.date}-${Date.now()}`;

      const record = {
        id: recId,
        date: qz.date,
        completedAt: new Date().toISOString(),
        mode: dqMode,
        questionIds: qz.questionIds.slice(),
        answers: { ...(qz.answers || {}) },
        correctAnswers,
        score,
        maxScore: 50,
        correct,
        wrong,
        skipped,
        accuracy,
        timeUsedSec,
        timeUsed: formatClock(timeUsedSec),
        subjectStats,
      };

      qz.submitted = true;
      qz.resultId = recId;
      saveDailyQuizState(st);

      const hist = loadDailyQuizHistory();
      hist[dqMode].unshift(record);
      saveDailyQuizHistory(hist);

      updateDashboardPerfCards();
      dqReviewRecord = record;
      dqReviewFilter = "all";
      dqPhase = "review";
      renderDailyQuizView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function openDailyQuizReview(mode, recId) {
      const hist = loadDailyQuizHistory()[mode] || [];
      const rec = hist.find(r => r.id === recId);
      if (!rec) { showToast("Quiz record not found."); return; }
      dqMode = mode;
      dqReviewRecord = rec;
      dqReviewFilter = "all";
      dqPhase = "review";
      renderDailyQuizView();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function renderDailyQuizReview() {
      const r = dqReviewRecord;
      if (!r) { dqPhase = "overview"; renderDailyQuizView(); return; }

      document.getElementById("dqRevModeBadge").textContent = r.mode === "upsc" ? "UPSC Daily Quiz" : "APSC Daily Quiz";
      document.getElementById("dqRevDateText").textContent = formatDisplayDate(r.date);
      document.getElementById("dqRevScore").textContent = `${formatDqScore(r.mode, r.score)} / 50`;
      document.getElementById("dqRevCorrect").textContent = r.correct;
      document.getElementById("dqRevWrong").textContent = r.wrong;
      document.getElementById("dqRevSkipped").textContent = r.skipped;
      document.getElementById("dqRevAcc").textContent = `${r.accuracy}%`;
      document.getElementById("dqRevTime").textContent = r.timeUsed || formatClock(r.timeUsedSec || 0);

      // Subject breakdown cards
      const sm = r.subjectStats || {};
      document.getElementById("dqRevSubjectGrid").innerHTML = PRELIMS_TOPICS.map(t => {
        const d = sm[t.key] || { c: 0, w: 0, s: 0, t: 0 };
        const pct = d.t ? Math.round((d.c / d.t) * 100) : 0;
        return `<div class="border border-[#e5ece9] rounded-lg p-2.5 bg-[#fafcfb]">
          <div class="text-[10.5px] font-semibold text-[#4b5e5d] truncate">${esc(t.short)}</div>
          <div class="text-[15px] font-bold text-[#1d2f30] mt-0.5">${d.c}/${d.t}</div>
          <div class="text-[10px] text-[#607371]">${pct}% correct</div>
        </div>`;
      }).join("");

      // Filter buttons
      document.querySelectorAll("[data-dq-rev-filter]").forEach(btn => {
        btn.classList.toggle("dq-tab-active", btn.dataset.dqRevFilter === dqReviewFilter);
      });

      const listEl = document.getElementById("dqRevQuestionsList");
      const items = (r.questionIds || []).map((id, i) => {
        const q = getQuestionById(id);
        const pick = (r.answers || {})[i] || null;
        const cAns = (r.correctAnswers && r.correctAnswers[i]) || (q ? q.answer : "");
        const status = !pick ? "skipped" : (pick === cAns ? "correct" : "wrong");
        return { i, q, pick, cAns, status };
      }).filter(x => dqReviewFilter === "all" || x.status === dqReviewFilter);

      // Consolidated deduplicated Indian Polity Recall Queue for completed Daily Quiz
      const dqPolMap = new Map();
      (r.questionIds || []).forEach((id, i) => {
        const q = getQuestionById(id);
        const mod = q && window.getRecallModule?.(q);
        if (!mod) return;
        const pick = (r.answers || {})[i] || null;
        const cAns = (r.correctAnswers && r.correctAnswers[i]) || q.answer;
        const st = !pick ? "skipped" : (pick === cAns ? "correct" : "wrong");
        const mid = mod.module_id;
        if (!dqPolMap.has(mid)) dqPolMap.set(mid, { mod, total: 0, wrong: 0, skipped: 0, qid: q.id });
        const entry = dqPolMap.get(mid);
        entry.total++;
        if (st === "wrong") entry.wrong++;
        else if (st === "skipped") entry.skipped++;
      });
      const dqPolList = Array.from(dqPolMap.values()).sort((a, b) => (b.wrong + b.skipped) - (a.wrong + a.skipped) || b.total - a.total);
      const dqPolBanner = dqPolList.length ? `
        <div id="polDqRecallBanner" class="pol-review-queue">
          <div class="font-bold text-[13px] text-[#213537] mb-1">Daily Quiz — Recall Queue (${dqPolList.length} deduplicated ${dqPolList.length === 1 ? "module" : "modules"})</div>
          <div class="text-[11.5px] text-[#546664] mb-2">Open any module below to revise its Quick Recall, Concept Revision, and Source References.</div>
          <div class="flex flex-wrap gap-1.5">
            ${dqPolList.map(e => {
              const rec = (e.wrong + e.skipped) > 0;
              return `<button type="button" class="pol-btn outline ${rec ? "!border-[#c97c6e] !bg-[#fcf5f3] !text-[#8b2e21]" : ""}" style="font-size:11px;padding:4px 9px;" onclick="openRecallReader('${esc(e.mod.module_id)}','${esc(e.qid)}',{tab:'concept'})">${esc(e.mod.title)}${rec ? " · Recall" : ""}</button>`;
            }).join("")}
          </div>
        </div>` : "";

      if (!items.length) {
        listEl.innerHTML = dqPolBanner + '<div class="text-[12px] text-[#607371] py-3">No questions match this filter.</div>';
        return;
      }

      listEl.innerHTML = dqPolBanner + items.map(({ i, q, pick, cAns, status }) => {
        if (!q) return '';
        const statusBadge = status === "correct"
          ? '<span class="text-[10.5px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">Correct</span>'
          : status === "wrong"
            ? '<span class="text-[10.5px] font-semibold px-2 py-0.5 rounded bg-rose-50 text-rose-800 border border-rose-200">Incorrect</span>'
            : '<span class="text-[10.5px] font-semibold px-2 py-0.5 rounded bg-[#f1f5f4] text-[#607371] border border-[#dce4e1]">Unattempted</span>';
        const optsHtml = ["A", "B", "C", "D"].map(k => {
          let cls = "border-[#e5ece9] bg-white text-[#1d2f30]";
          if (k === cAns) cls = "border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold";
          else if (k === pick && pick !== cAns) cls = "border-rose-400 bg-rose-50 text-rose-950 font-semibold";
          return `<div class="px-3 py-1.5 rounded-md border text-[12px] ${cls}"><strong class="mr-1.5">${k}.</strong>${qFormatOption(q.options[k] || "")}</div>`;
        }).join("");
        const recallBtnHtml = (typeof window.renderPolityRecallButtonHtml === "function")
          ? (typeof window.renderRecallButton === "function" ? window.renderRecallButton(q.id, status, { recommend: status !== "correct", reason: status === "skipped" ? "Unattempted — Recall recommended" : (status === "wrong" ? "Recall recommended" : "") }) : window.renderPolityRecallButtonHtml(q, { recommend: status !== "correct", reason: status === "skipped" ? "Unattempted — Recall recommended" : (status === "wrong" ? "Recall recommended" : "") }))
          : "";
        return `<div class="border border-[#e5ece9] rounded-xl p-4 space-y-2.5 bg-white" data-qid="${esc(q.id)}">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[11px] font-bold text-[#1d2f30]">Q${i + 1}.</span>
              <span class="text-[10.5px] font-semibold px-2 py-0.5 rounded bg-[#f1f5f4] text-[#4b5e5d] border border-[#dce4e1]">${esc(q.economyMicroTitle || q.polityMicroTitle || q.topicShort || q.topic)}</span>
              <span class="text-[10.5px] px-2 py-0.5 rounded bg-white text-[#607371] border border-[#e5ece9]">${esc(q.exam)}</span>
              ${q.assam ? '<span class="text-[10.5px] font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">Assam</span>' : ''}
            </div>
            ${statusBadge}
          </div>
          <div class="text-[13px] text-[#1d2f30] leading-relaxed">${formatPreStem(q)}</div>
          <div class="grid grid-cols-1 ${shouldUseSingleColOptions(q) ? "" : "sm:grid-cols-2"} gap-1.5">${optsHtml}</div>
          ${q.expl ? `<div class="p-2.5 rounded-lg bg-[#f6f9f8] border border-[#e0e8e5] text-[12px] text-[#354948] leading-relaxed"><strong class="text-[#1d2f30]">Explanation:</strong> ${esc(q.expl)}</div>` : ''}
          ${recallBtnHtml}
        </div>`;
      }).join("");
    }

    function updateDashboardPerfCards() {
      // Daily Quiz summary card
      const dqSt = loadDailyQuizState();
      const dqHist = loadDailyQuizHistory();
      const today = getTodayDateKey();
      const uDone = !!(dqSt.upsc && dqSt.upsc[today] && dqSt.upsc[today].submitted);
      const aDone = !!(dqSt.apsc && dqSt.apsc[today] && dqSt.apsc[today].submitted);
      const elToday = document.getElementById("dashDqToday");
      if (elToday) elToday.textContent = `UPSC: ${uDone ? "Done" : "Pending"} · APSC: ${aDone ? "Done" : "Pending"}`;

      const uLatest = dqHist.upsc && dqHist.upsc[0] ? `${formatDqScore("upsc", dqHist.upsc[0].score)}/50` : "—";
      const aLatest = dqHist.apsc && dqHist.apsc[0] ? `${formatDqScore("apsc", dqHist.apsc[0].score)}/50` : "—";
      const elDqLat = document.getElementById("dashDqLatest");
      if (elDqLat) elDqLat.textContent = `U: ${uLatest} · A: ${aLatest}`;

      const uAvg = dqHist.upsc && dqHist.upsc.length ? formatDqScore("upsc", dqHist.upsc.reduce((s, r) => s + Number(r.score || 0), 0) / dqHist.upsc.length) : "—";
      const aAvg = dqHist.apsc && dqHist.apsc.length ? formatDqScore("apsc", dqHist.apsc.reduce((s, r) => s + Number(r.score || 0), 0) / dqHist.apsc.length) : "—";
      const elDqAvg = document.getElementById("dashDqAvg");
      if (elDqAvg) elDqAvg.textContent = `U: ${uAvg} · A: ${aAvg}`;

      const cardSub = document.getElementById("dashDailyCardSub");
      if (cardSub) cardSub.textContent = `${formatDisplayDate(today)}`;

      // Mock Test summary card (never mixing raw scores across modes!)
      const mtAll = loadMockFullHistory();
      const byMode = {
        apsc_mode: mtAll.filter(r => r.mode === "apsc_mode"),
        upsc_mode: mtAll.filter(r => r.mode === "upsc_mode"),
        cds_mode: mtAll.filter(r => r.mode === "cds_mode"),
      };
      const elMtCnt = document.getElementById("dashMtCount");
      if (elMtCnt) {
        const legCnt = (loadMockHistory() || []).length;
        elMtCnt.textContent = mtAll.length
          ? `${mtAll.length} (A:${byMode.apsc_mode.length} · U:${byMode.upsc_mode.length} · C:${byMode.cds_mode.length})`
          : (legCnt ? `${legCnt} legacy` : "0");
      }
      const elMtLat = document.getElementById("dashMtLatest");
      if (elMtLat) {
        if (mtAll.length) {
          const l = mtAll[0];
          const tag = l.mode === "cds_mode" ? "CDSE" : (l.mode === "upsc_mode" ? "UPSC" : "APSC");
          elMtLat.textContent = `${tag} ${l.scoreText}`;
        } else {
          elMtLat.textContent = "—";
        }
      }
      const elMtAvg = document.getElementById("dashMtAvg");
      if (elMtAvg) {
        const parts = [];
        if (byMode.apsc_mode.length) parts.push(`A:${(byMode.apsc_mode.reduce((s, r) => s + Number(r.score || 0), 0) / byMode.apsc_mode.length).toFixed(1)}/200`);
        if (byMode.upsc_mode.length) parts.push(`U:${(byMode.upsc_mode.reduce((s, r) => s + Number(r.score || 0), 0) / byMode.upsc_mode.length).toFixed(1)}/200`);
        if (byMode.cds_mode.length) parts.push(`C:${(byMode.cds_mode.reduce((s, r) => s + Number(r.score || 0), 0) / byMode.cds_mode.length).toFixed(1)}/100`);
        elMtAvg.textContent = parts.length ? parts.join(" · ") : "—";
      }
    }

    // Wire Daily Quiz & Enhanced Mock Tracker Listeners
    document.getElementById("dqModeUpscBtn").addEventListener("click", () => {
      pauseDailyQuizTimer();
      dqMode = "upsc";
      dqPhase = "overview";
      renderDailyQuizView();
    });
    document.getElementById("dqModeApscBtn").addEventListener("click", () => {
      pauseDailyQuizTimer();
      dqMode = "apsc";
      dqPhase = "overview";
      renderDailyQuizView();
    });
    document.getElementById("btnDqPrimaryAction").addEventListener("click", startOrResumeTodayQuiz);
    document.getElementById("btnDqViewLastReview").addEventListener("click", () => {
      const qz = getOrCreateTodayQuiz(dqMode);
      if (qz.resultId) openDailyQuizReview(dqMode, qz.resultId);
    });
    document.getElementById("btnDqSaveExit").addEventListener("click", () => {
      pauseDailyQuizTimer();
      const st = loadDailyQuizState();
      saveDailyQuizState(st);
      dqPhase = "overview";
      renderDailyQuizView();
      updateDashboardPerfCards();
      showToast("Quiz progress saved. Resume anytime today.");
    });
    document.getElementById("btnDqSubmit").addEventListener("click", submitDailyQuiz);
    document.getElementById("btnDqClearOpt").addEventListener("click", () => {
      const st = loadDailyQuizState();
      const qz = st[dqMode] && st[dqMode][dqActiveDate];
      if (!qz || qz.submitted) return;
      delete qz.answers[dqCurrentIdx];
      saveDailyQuizState(st);
      renderDailyQuizActive();
    });
    document.getElementById("btnDqPrev").addEventListener("click", () => {
      if (dqCurrentIdx > 0) { dqCurrentIdx--; renderDailyQuizActive(); }
    });
    document.getElementById("btnDqNext").addEventListener("click", () => {
      const st = loadDailyQuizState();
      const qz = st[dqMode] && st[dqMode][dqActiveDate];
      if (!qz) return;
      if (dqCurrentIdx < qz.questionIds.length - 1) {
        dqCurrentIdx++;
        renderDailyQuizActive();
      } else {
        submitDailyQuiz();
      }
    });
    document.getElementById("btnDqBackToOverview").addEventListener("click", () => {
      dqPhase = "overview";
      renderDailyQuizView();
    });
    document.querySelectorAll("[data-dq-rev-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        dqReviewFilter = btn.dataset.dqRevFilter;
        renderDailyQuizReview();
      });
    });
    document.querySelectorAll("[data-mt-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        mtActiveTab = btn.dataset.mtTab;
        renderMockHistory();
      });
    });

    // =========================================================================
    // REDESIGNED PRELIMS QB, REVISION BANK & GLOBAL NOTEPAD MODULE
    // =========================================================================
    const TRACKER_META_KEY = "apsc_upsc_tracker_meta_v1";

    const PRE_SUBJECT_META = [
      { key: "i",   label: "Current Affairs",                        short: "Current Affairs" },
      { key: "ii",  label: "History and Indian National Movement",   short: "History & Culture" },
      { key: "iii", label: "Geography",                              short: "Geography" },
      { key: "iv",  label: "Polity and Governance",                  short: "Polity" },
      { key: "v",   label: "Economy and Social Development",         short: "Economy" },
      { key: "vi",  label: "Environment",                            short: "Environment" },
      { key: "vii", label: "General Science",                        short: "Science & Technology" },
    ];

    const COLLECTION_META = {
      revise:   { key: "revise",   label: "Revise",   pillCls: "col-pill-revise",   desc: "Questions that require another revision or recall session", numColor: "#2d5a51" },
      critical: { key: "critical", label: "Critical", pillCls: "col-pill-critical", desc: "Important, difficult, high-value or easily forgotten questions", numColor: "#9a6400" },
      wrong:    { key: "wrong",    label: "Wrong",    pillCls: "col-pill-wrong",    desc: "Incorrect attempts and manually identified errors", numColor: "#a03535" },
    };

    // Fast canonical lookup map by unique Question ID (no question duplication!)
    const MCQ_BY_ID = new Map();
    PRELIMS_MCQS.forEach(m => { MCQ_BY_ID.set(m.id, m); });

    // Canonical metadata store (collections, attempts, notes, revision history)
    function defaultTrackerMeta() {
      return {
        version: 1,
        migratedPreQuiz: false,
        collections: {},        // { [qid]: { revise?: bool, critical?: bool, wrong?: bool } }
        attemptHistory: {},     // { [qid]: [ { ts, picked, correct, source } ] }
        lastAttempted: {},      // { [qid]: { ts, picked, correct, source } }
        revisionHistory: {},    // { [qid]: [ { ts, action } ] }
        questionNotes: {},      // { [qid]: { text, updatedAt } }
        quickNotes: "",
        quickNotesUpdatedAt: null,
      };
    }

    function loadTrackerMeta() {
      try {
        const raw = localStorage.getItem(TRACKER_META_KEY);
        if (raw) {
          const obj = JSON.parse(raw);
          if (obj && typeof obj === "object") {
            return {
              ...defaultTrackerMeta(),
              ...obj,
              collections: obj.collections && typeof obj.collections === "object" ? obj.collections : {},
              attemptHistory: obj.attemptHistory && typeof obj.attemptHistory === "object" ? obj.attemptHistory : {},
              lastAttempted: obj.lastAttempted && typeof obj.lastAttempted === "object" ? obj.lastAttempted : {},
              revisionHistory: obj.revisionHistory && typeof obj.revisionHistory === "object" ? obj.revisionHistory : {},
              questionNotes: obj.questionNotes && typeof obj.questionNotes === "object" ? obj.questionNotes : {},
            };
          }
        }
      } catch (e) {}
      return defaultTrackerMeta();
    }

    let trackerMeta = loadTrackerMeta();

    function saveTrackerMeta() {
      try {
        safeSetStorage(TRACKER_META_KEY, JSON.stringify(trackerMeta));
      } catch (e) {}
    }

    function restoreTrackerMeta(incoming) {
      if (!incoming || typeof incoming !== "object") return;
      trackerMeta = {
        ...defaultTrackerMeta(),
        ...incoming,
        collections: incoming.collections || {},
        attemptHistory: incoming.attemptHistory || {},
        lastAttempted: incoming.lastAttempted || {},
        revisionHistory: incoming.revisionHistory || {},
        questionNotes: incoming.questionNotes || {},
      };
      saveTrackerMeta();
      if (npOpen) renderNotepadEditor();
    }

    // One-time seamless migration of pre-existing quiz attempts into canonical meta store
    function migrateExistingAttemptsToMeta() {
      if (trackerMeta.migratedPreQuiz) return;
      const nowIso = new Date().toISOString();
      if (typeof preQuizAttempts === "object" && preQuizAttempts) {
        Object.keys(preQuizAttempts).forEach(qid => {
          const att = preQuizAttempts[qid];
          if (!att) return;
          const m = MCQ_BY_ID.get(qid);
          if (!m) return;
          const wrongs = Array.isArray(att.wrongs) ? att.wrongs : [];
          if (wrongs.length > 0) {
            if (!trackerMeta.attemptHistory[qid]) trackerMeta.attemptHistory[qid] = [];
            wrongs.forEach(w => {
              trackerMeta.attemptHistory[qid].push({ ts: nowIso, picked: w, correct: false, source: "prelims_migrated" });
            });
            ensureCollectionEntry(qid).wrong = true;
          }
          if (att.solved) {
            if (!trackerMeta.attemptHistory[qid]) trackerMeta.attemptHistory[qid] = [];
            trackerMeta.attemptHistory[qid].push({ ts: nowIso, picked: m.answer, correct: true, source: "prelims_migrated" });
            trackerMeta.lastAttempted[qid] = { ts: nowIso, picked: m.answer, correct: true, source: "prelims_migrated" };
          } else if (wrongs.length > 0) {
            trackerMeta.lastAttempted[qid] = { ts: nowIso, picked: wrongs[wrongs.length - 1], correct: false, source: "prelims_migrated" };
          }
        });
      }
      trackerMeta.migratedPreQuiz = true;
      saveTrackerMeta();
    }

    function ensureCollectionEntry(qid) {
      if (!trackerMeta.collections[qid]) {
        trackerMeta.collections[qid] = { revise: false, critical: false, wrong: false };
      }
      return trackerMeta.collections[qid];
    }

    function isInCollection(qid, colKey) {
      const c = trackerMeta.collections[qid];
      return Boolean(c && c[colKey]);
    }

    function getQuestionCollections(qid) {
      const c = trackerMeta.collections[qid];
      if (!c) return [];
      const out = [];
      if (c.revise) out.push("revise");
      if (c.critical) out.push("critical");
      if (c.wrong) out.push("wrong");
      return out;
    }

    function setCollectionMembership(qid, colKey, val, skipRender) {
      if (!["revise", "critical", "wrong"].includes(colKey)) return;
      const entry = ensureCollectionEntry(qid);
      entry[colKey] = Boolean(val);
      if (!trackerMeta.revisionHistory[qid]) trackerMeta.revisionHistory[qid] = [];
      trackerMeta.revisionHistory[qid].push({
        ts: new Date().toISOString(),
        action: `${val ? "added" : "removed"}:${colKey}`,
      });
      saveTrackerMeta();
      if (!skipRender) {
        if (currentView === "prelims") renderPrelimsView();
        else if (currentView === "revision-bank") renderRevisionBankView();
      }
    }

    function recordCanonicalAttempt(qid, picked, isCorrect, source) {
      const ts = new Date().toISOString();
      if (!trackerMeta.attemptHistory[qid]) trackerMeta.attemptHistory[qid] = [];
      trackerMeta.attemptHistory[qid].push({ ts, picked, correct: Boolean(isCorrect), source: source || "prelims" });
      trackerMeta.lastAttempted[qid] = { ts, picked, correct: Boolean(isCorrect), source: source || "prelims" };
      // Automatically add incorrectly answered questions to Wrong (NEVER auto-remove from Critical)
      if (!isCorrect) {
        ensureCollectionEntry(qid).wrong = true;
      }
      saveTrackerMeta();
      if (typeof window.recordUnifiedRecallAttempt === "function") window.recordUnifiedRecallAttempt(qid, Boolean(isCorrect));
      else if (typeof window.recordPolityAttemptFromCanonical === "function") {
        window.recordPolityAttemptFromCanonical(qid, isCorrect);
      }
    }

    function getLastAttemptInfo(qid) {
      if (trackerMeta.lastAttempted[qid]) return trackerMeta.lastAttempted[qid];
      const att = preQuizAttempts[qid];
      if (att) {
        if (att.solved) return { correct: true, picked: att.picked, source: "prelims" };
        if (att.wrongs && att.wrongs.length) return { correct: false, picked: att.wrongs[att.wrongs.length - 1], source: "prelims" };
      }
      return null;
    }

    function getRecallBadgeHtml(qid) {
      const info = getLastAttemptInfo(qid);
      if (!info) return '<span class="text-[11.5px] font-medium text-[#7c8f8c]">Not attempted</span>';
      if (info.correct) return '<span class="text-[11.5px] font-semibold text-[#2d6a56]">Correct</span>';
      return '<span class="text-[11.5px] font-semibold text-[#9c3434]">Incorrect</span>';
    }

    function getCollectionPillsHtml(qid) {
      const cols = getQuestionCollections(qid);
      if (!cols.length) return "";
      return cols.map(k => `<span class="col-pill ${COLLECTION_META[k].pillCls}">${COLLECTION_META[k].label}</span>`).join(" ");
    }

    function hasHistoricalWrong(qid) {
      const hist = trackerMeta.attemptHistory[qid];
      if (Array.isArray(hist) && hist.some(a => !a.correct)) return true;
      const att = preQuizAttempts[qid];
      return Boolean(att && att.wrongs && att.wrongs.length);
    }

    // QB Classifier Helpers
    function isCdsQ(m) {
      return Boolean(m.isCds || /\bCDS/i.test(m.exam || ""));
    }
    function isCapfQ(m) {
      return Boolean(m.isCapf || /\bCAPF/i.test(m.exam || ""));
    }
    function isNdaQ(m) {
      return Boolean(m.isNda || /\bNDA/i.test(m.exam || ""));
    }
    function isUpscQbQ(m) {
      return Boolean(m.isUpsc || isCdsQ(m) || isCapfQ(m) || isNdaQ(m));
    }
    function getQbPool(qbKey) {
      if (qbKey === "upsc_qb") return PRELIMS_MCQS.filter(isUpscQbQ);
      if (qbKey === "entire_qb") return PRELIMS_MCQS.filter(m => !m.assam);
      return PRELIMS_MCQS;
    }
    function getSubTopicLabel(m) {
      if (m.topicSub && String(m.topicSub).trim()) {
        // Keep clean concise subtopic label (left side before em-dash if very long)
        const s = String(m.topicSub).trim();
        return s.split("—")[0].split("–")[0].trim();
      }
      if (typeof classifyPreSubTopic === "function") {
        return classifyPreSubTopic(m.topic, m);
      }
      return "General";
    }
    function getSubjectMeta(key) {
      return PRE_SUBJECT_META.find(s => s.key === key) || { key, label: key, short: key };
    }

    // ==================== PRELIMS WORKSPACE STATE ====================
    let preQb = "all_qb";
    let preSubject = "all";        // "all" | "i".."vii"
    let preSubtopic = "all";       // "all" | exact subtopic string
    let prePage = 1;
    let preShowAnswers = false;
    let preViewMode = "list";      // "list" | "focus"
    let preFocusIdx = 0;
    let prePracticeCollection = null; // null | "revise" | "critical" | "wrong"
    let prePracticePresetFilters = null;
    let preLastFiltered = [];
    let preExamYear = "all";
    let preCollectionFilter = "all";
    let preControlsSeeded = false;
    PRE_PER_PAGE = 10;

    function initPrelimsControls() {
      if (preControlsSeeded) return;
      preControlsSeeded = true;

      // Subject filter dropdown
      const topicSel = document.getElementById("preFilterTopic");
      if (topicSel) {
        topicSel.innerHTML = `<option value="all">All Subjects</option>` +
          PRE_SUBJECT_META.map(s => `<option value="${s.key}">${esc(s.label)}</option>`).join("");
      }

      // Exam Source / Paper dropdown
      const ySel = document.getElementById("preFilterYear");
      if (ySel) {
        const addGroup = (label, items) => {
          if (!items || !items.length) return;
          const grp = document.createElement("optgroup");
          grp.label = label;
          items.forEach(ex => {
            const opt = document.createElement("option");
            opt.value = "exam:" + ex.name;
            opt.textContent = `${ex.name} (${ex.count})`;
            grp.appendChild(opt);
          });
          ySel.appendChild(grp);
        };
        if (typeof PRELIMS_EXAMS !== "undefined") {
          addGroup("APSC CCE Prelims", PRELIMS_EXAMS.filter(e => e.isCce));
          addGroup("APSC Allied GS/GK", PRELIMS_EXAMS.filter(e => !e.isCce));
        }
        if (typeof UPSC_PRELIMS_EXAMS !== "undefined") addGroup("UPSC CSE Prelims", UPSC_PRELIMS_EXAMS);
        if (typeof CDS_PRELIMS_EXAMS !== "undefined") addGroup("UPSC CDSE GK", CDS_PRELIMS_EXAMS);
        if (typeof CAPF_PRELIMS_EXAMS !== "undefined") addGroup("UPSC CAPF (AC) Paper I", CAPF_PRELIMS_EXAMS);
        if (typeof NDA_PRELIMS_EXAMS !== "undefined") addGroup("UPSC NDA GAT GK", NDA_PRELIMS_EXAMS);
      }

      // Exam Year dropdown (unique years descending)
      const yrSel = document.getElementById("preFilterExamYear");
      if (yrSel) {
        const yrs = Array.from(new Set(PRELIMS_MCQS.map(m => String(m.year || "").trim()).filter(Boolean)))
          .sort((a, b) => Number(b) - Number(a));
        yrSel.innerHTML = `<option value="all">All Years</option>` +
          yrs.map(y => `<option value="${esc(y)}">${esc(y)}</option>`).join("");
      }
    }

    function getPrelimsFilteredSet() {
      let pool = getQbPool(preQb);

      // Collection Practice Mode override
      if (prePracticeCollection) {
        pool = pool.filter(m => isInCollection(m.id, prePracticeCollection));
      }

      const q = (document.getElementById("preSearch")?.value || "").trim().toLowerCase();
      const fy = document.getElementById("preFilterYear")?.value || "all";
      const fyr = document.getElementById("preFilterExamYear")?.value || "all";
      const fa = document.getElementById("preFilterAssam")?.value || "all";
      const fs = document.getElementById("preFilterStatus")?.value || "all";
      const fc = document.getElementById("preFilterCollection")?.value || "all";
      const fm = document.getElementById("preFilterMicrotopic")?.value || "all";

      // Update active filter badge count
      let activeCount = 0;
      if (preSubject !== "all") activeCount++;
      if (preSubtopic !== "all") activeCount++;
      if (fy !== "all") activeCount++;
      if (fyr !== "all") activeCount++;
      if (fa !== "all") activeCount++;
      if (fs !== "all") activeCount++;
      if (fc !== "all") activeCount++;
      if (fm !== "all") activeCount++;
      const badgeEl = document.getElementById("preActiveFilterBadge");
      if (badgeEl) {
        badgeEl.textContent = String(activeCount);
        badgeEl.classList.toggle("hidden", activeCount === 0);
      }

      return pool.filter(m => {
        if (preSubject !== "all" && m.topic !== preSubject) return false;
        if (preSubtopic !== "all") {
          const tax = getRefinedSubjectTaxonomy(preSubject);
          if (tax) {
            if (m[tax.parentKey] !== preSubtopic) return false;
          } else if (getSubTopicLabel(m) !== preSubtopic) {
            return false;
          }
        }
        if (fm !== "all") {
          if (fm.startsWith("POL-M")) {
            if ((m.polityMicroId || m.polityRecallModuleId || "") !== fm) return false;
          } else if (fm.startsWith("ECO-M")) {
            if ((m.economyMicroId || m.economyRecallModuleId || "") !== fm) return false;
        } else if (fm.startsWith("GEO-M")) {
          if ((m.geographyMicroId || m.geographyRecallModuleId || "") !== fm) return false;
          } else if (fm.startsWith("ENV-M")) {
            if ((m.environmentMicroId || m.environmentRecallModuleId || "") !== fm) return false;
          } else if (fm.startsWith("HIS-M")) {
            if ((m.historyMicroId || m.historyRecallModuleId || "") !== fm) return false;
          } else if (fm.startsWith("SCI-M")) {
            if ((m.scienceMicroId || m.scienceRecallModuleId || "") !== fm) return false;
          } else if ((m.microtopic || "") !== fm) {
            return false;
          }
        }

        if (fy === "group:apsc" && isUpscQbQ(m)) return false;
        else if (fy === "group:cce" && !m.isCce) return false;
        else if (fy === "group:allied" && (m.isCce || isUpscQbQ(m))) return false;
        else if (fy === "group:upsc" && !m.isUpsc) return false;
        else if (fy === "group:cds" && !isCdsQ(m)) return false;
        else if (fy === "group:capf" && !isCapfQ(m)) return false;
        else if (fy === "group:nda" && !isNdaQ(m)) return false;
        else if (fy.startsWith("exam:") && m.exam !== fy.slice(5)) return false;

        if (fyr !== "all" && String(m.year || "").trim() !== fyr) return false;
        if (fa === "assam" && !m.assam) return false;
        if (fa === "non-assam" && m.assam) return false;

        const st = state[m.id] || {};
        const lastAtt = getLastAttemptInfo(m.id);
        if (fs === "pending" && st.studied) return false;
        if (fs === "studied" && !st.studied) return false;
        if (fs === "revised" && !st.revised) return false;
        if (fs === "studied-not-revised" && !(st.studied && !st.revised)) return false;
        if (fs === "attempted" && !lastAtt) return false;
        if (fs === "unattempted" && lastAtt) return false;
        if (fs === "correct" && !(lastAtt && lastAtt.correct)) return false;
        if (fs === "incorrect" && !(lastAtt && !lastAtt.correct)) return false;

        if (fc === "any" && !getQuestionCollections(m.id).length) return false;
        else if (fc !== "all" && fc !== "any" && !isInCollection(m.id, fc)) return false;

        if (q) {
          const hay = (m.exam + " q" + m.qnum + " " + m.stem + " " + Object.values(m.options || {}).join(" ") + " " + (m.topicFull || "") + " " + (m.topicSub || "")).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function renderPrelimsSidebar() {
      let pool = getQbPool(preQb);
      if (prePracticeCollection) {
        pool = pool.filter(m => isInCollection(m.id, prePracticeCollection));
      }
      const subjCounts = {};
      PRE_SUBJECT_META.forEach(s => { subjCounts[s.key] = 0; });
      pool.forEach(m => { subjCounts[m.topic] = (subjCounts[m.topic] || 0) + 1; });

      const subjEl = document.getElementById("preSidebarSubjects");
      if (subjEl) {
        const allBtn = `<button type="button" data-pre-subj="all" class="pre-subj-btn ${preSubject === "all" ? "is-active" : ""}">
          <span class="truncate">All Subjects</span>
          <span class="text-[11.5px] font-semibold text-[#5a6f6c] tabular-nums">${pool.length.toLocaleString()}</span>
        </button>`;
        const items = PRE_SUBJECT_META.map(s => `
          <button type="button" data-pre-subj="${s.key}" class="pre-subj-btn ${preSubject === s.key ? "is-active" : ""}">
            <span class="truncate">${esc(s.short)}</span>
            <span class="text-[11.5px] font-semibold text-[#5a6f6c] tabular-nums">${(subjCounts[s.key] || 0).toLocaleString()}</span>
          </button>`).join("");
        subjEl.innerHTML = allBtn + items;
        subjEl.querySelectorAll("[data-pre-subj]").forEach(btn => {
          btn.addEventListener("click", () => {
            preSubject = btn.getAttribute("data-pre-subj");
            preSubtopic = "all";
            const tSel = document.getElementById("preFilterTopic");
            if (tSel) tSel.value = preSubject;
            const mSel = document.getElementById("preFilterMicrotopic");
            if (mSel) mSel.value = "all";
            prePage = 1;
            preFocusIdx = 0;
            renderPrelimsView();
          });
        });
      }

      const subWrap = document.getElementById("preSidebarSubtopics");
      if (subWrap) {
        if (preSubject === "all") {
          subWrap.classList.add("hidden");
          subWrap.innerHTML = "";
        } else {
          const sMeta = getSubjectMeta(preSubject);
          const sPool = pool.filter(m => m.topic === preSubject);
          let entries = [];
          let headingLabel = `${sMeta.short} topics`;
          const refinedTax = getRefinedSubjectTaxonomy(preSubject);
          if (refinedTax) {
            headingLabel = refinedTax.label + " topics";
            const counts = {};
            sPool.forEach(m => {
              const id = m[refinedTax.parentKey];
              if (id) counts[id] = (counts[id] || 0) + 1;
            });
            entries = refinedTax.parents.map(pt => ({value:pt.topic_id,label:pt.title,count:counts[pt.topic_id] || 0})).filter(e => e.count > 0);
          } else {
            const subMap = {};
            sPool.forEach(m => {
              const k = getSubTopicLabel(m);
              subMap[k] = (subMap[k] || 0) + 1;
            });
            entries = Object.entries(subMap).sort((a, b) => b[1] - a[1]).slice(0, 14)
              .map(([name, cnt]) => ({ value: name, label: name, count: cnt }));
          }
          subWrap.classList.remove("hidden");
          subWrap.innerHTML = `
            <div class="text-[11.5px] font-bold text-[#1d2f30] px-2 mb-1.5">${esc(headingLabel)}</div>
            <div class="space-y-0.5">
              <button type="button" data-pre-sub="all" class="pre-subtopic-btn ${preSubtopic === "all" ? "is-active" : ""}">
                <span class="truncate">All topics</span>
                <span class="tabular-nums">${sPool.length.toLocaleString()}</span>
              </button>
              ${entries.map(e => `
                <button type="button" data-pre-sub="${esc(e.value)}" class="pre-subtopic-btn ${preSubtopic === e.value ? "is-active" : ""}" title="${esc(e.label)}">
                  <span class="truncate">${esc(e.label)}</span>
                  <span class="tabular-nums">${e.count.toLocaleString()}</span>
                </button>`).join("")}
            </div>`;
          subWrap.querySelectorAll("[data-pre-sub]").forEach(btn => {
            btn.addEventListener("click", () => {
              preSubtopic = btn.getAttribute("data-pre-sub");
              if (getRefinedSubjectTaxonomy(preSubject)) {
                const mSel = document.getElementById("preFilterMicrotopic");
                if (mSel && mSel.value && mSel.value !== "all") {
                  const mod = (typeof POLITY_RECALL_BANK !== "undefined" && POLITY_RECALL_BANK.modules[mSel.value]) || (typeof ECONOMY_RECALL_BANK !== "undefined" && ECONOMY_RECALL_BANK.modules[mSel.value]) || (typeof GEOGRAPHY_RECALL_BANK !== "undefined" && GEOGRAPHY_RECALL_BANK.modules[mSel.value]) || (typeof ENVIRONMENT_RECALL_BANK !== "undefined" && ENVIRONMENT_RECALL_BANK.modules[mSel.value]) || (typeof SCIENCE_RECALL_BANK !== "undefined" && SCIENCE_RECALL_BANK.modules[mSel.value]);
                  if (mod && preSubtopic !== "all" && mod.parent_topic_id !== preSubtopic) {
                    mSel.value = "all";
                  }
                }
              }
              prePage = 1;
              preFocusIdx = 0;
              renderPrelimsView();
            });
          });
        }
      }
    }

    function shouldUseSingleColOptions(m) {
      const opts = m.options || {};
      return ["A", "B", "C", "D"].some(L => /\n/.test(String(opts[L] || "")) || qText(opts[L]).length > 55) || ["passage","figure_or_table"].includes(qParse(m.stem).type);
    }

    function handlePrelimsOptionClick(qid, letter) {
      const m = MCQ_BY_ID.get(qid);
      if (!m || qIsQuarantined(m)) return;
      if (!preQuizAttempts[qid]) preQuizAttempts[qid] = { picked: null, wrongs: [], solved: false };
      preQuizAttempts[qid].picked = letter;
      const isCorrect = (letter === m.answer);
      if (isCorrect) {
        preQuizAttempts[qid].solved = true;
      } else {
        if (!preQuizAttempts[qid].wrongs) preQuizAttempts[qid].wrongs = [];
        if (!preQuizAttempts[qid].wrongs.includes(letter)) preQuizAttempts[qid].wrongs.push(letter);
      }
      try { localStorage.setItem(PRE_QUIZ_KEY, JSON.stringify(preQuizAttempts)); } catch (e) {}
      recordCanonicalAttempt(qid, letter, isCorrect, "prelims");
      renderPrelimsView();
    }

    function renderPrelimsView() {
      initPrelimsControls();

      // Sync QB dropdown & view mode toggle
      const qbSel = document.getElementById("preQbSelect");
      if (qbSel && qbSel.value !== preQb) qbSel.value = preQb;
      document.getElementById("btnPreViewFocus")?.classList.toggle("is-active", preViewMode === "focus");
      document.getElementById("btnPreViewList")?.classList.toggle("is-active", preViewMode === "list");
      const showAnsCb = document.getElementById("preShowAllAnswers");
      if (showAnsCb && showAnsCb.checked !== preShowAnswers) showAnsCb.checked = preShowAnswers;
      const ansLabel = document.getElementById("preAnswersLabel");
      if (ansLabel) ansLabel.textContent = preShowAnswers ? "Answers shown" : "Answers hidden";

      // Collection practice banner
      const pracBanner = document.getElementById("preCollectionPracticeBanner");
      if (pracBanner) {
        pracBanner.classList.toggle("hidden", !prePracticeCollection);
        if (prePracticeCollection) {
          const cm = COLLECTION_META[prePracticeCollection];
          document.getElementById("prePracticeBadge").innerHTML = `<span class="col-pill ${cm.pillCls}">${cm.label}</span>`;
        }
      }

      // Keep Microtopic dropdown & chips synced with Subject and active QB
      if (typeof populateMicrotopicSelect === "function") populateMicrotopicSelect();
      if (typeof renderMicrotopicStrip === "function") renderMicrotopicStrip();

      // Dynamic top-line counts (scoped to selected QB)
      const qbPool = getQbPool(preQb);
      const qbLabel = preQb === "upsc_qb" ? "UPSC QB" : (preQb === "entire_qb" ? "Entire QB (excl. Assam)" : "APSC QB (all banks)");
      const hdrTotal = document.getElementById("preHeaderTotalLabel");
      if (hdrTotal) hdrTotal.textContent = `${qbPool.length.toLocaleString()} questions in ${qbLabel}`;

      const sCount = qbPool.filter(m => state[m.id] && state[m.id].studied).length;
      const rCount = qbPool.filter(m => state[m.id] && state[m.id].revised).length;
      document.getElementById("preStudiedStat").textContent = `${sCount.toLocaleString()}/${qbPool.length.toLocaleString()}`;
      document.getElementById("preRevisedStat").textContent = `${rCount.toLocaleString()}/${qbPool.length.toLocaleString()}`;

      const attemptKeys = Object.keys(preQuizAttempts);
      const correctCount = attemptKeys.filter(id => MCQ_BY_ID.has(id) && preQuizAttempts[id].solved).length;
      document.getElementById("preScoreStat").textContent = `${correctCount}/${attemptKeys.length}`;

      // Render collapsible left subject/topic sidebar
      renderPrelimsSidebar();

      // Compute filtered set
      const filtered = getPrelimsFilteredSet();
      preLastFiltered = filtered;

      // Breadcrumb
      const bc = document.getElementById("preBreadcrumb");
      if (bc) {
        if (preSubject === "all") {
          bc.textContent = prePracticeCollection ? `${COLLECTION_META[prePracticeCollection].label} Collection` : "All Subjects";
        } else if (getRefinedSubjectTaxonomy(preSubject)) {
          const tax = getRefinedSubjectTaxonomy(preSubject);
          const parts = [tax.label];
          if (preSubtopic !== "all") {
            const parent = tax.parents.find(t => t.topic_id === preSubtopic);
            parts.push(parent ? parent.title : preSubtopic);
          }
          const fmVal = document.getElementById("preFilterMicrotopic")?.value || "all";
          if (fmVal !== "all") parts.push(getActiveMicrotopicLabel(fmVal));
          bc.textContent = parts.join(" / ");
        } else {
          const sName = getSubjectMeta(preSubject).short;
          bc.textContent = preSubtopic !== "all" ? `${sName} / ${preSubtopic}` : sName;
        }
      }

      const listEl = document.getElementById("preList");
      const focusEl = document.getElementById("preFocusContainer");
      const pagEl = document.getElementById("prePagination");

      if (preViewMode === "focus") {
        // ==================== FOCUS VIEW ====================
        listEl.classList.add("hidden");
        pagEl.innerHTML = "";
        focusEl.classList.remove("hidden");

        if (!filtered.length) {
          document.getElementById("preResultCount").textContent = "0 matching questions";
          focusEl.innerHTML = `<div class="pre-card py-12 text-center text-sm text-[#607371]">No questions match your current filters.</div>`;
          return;
        }
        if (preFocusIdx >= filtered.length) preFocusIdx = filtered.length - 1;
        if (preFocusIdx < 0) preFocusIdx = 0;

        const m = filtered[preFocusIdx];
        const st = state[m.id] || { studied: false, revised: false };
        const att = preQuizAttempts[m.id] || { picked: null, wrongs: [], solved: false };
        const lastInfo = getLastAttemptInfo(m.id);
        const revealCorrect = !qIsQuarantined(m) && (preShowAnswers || att.solved);
        const noteObj = trackerMeta.questionNotes[m.id];
        const hasNote = Boolean(noteObj && noteObj.text && noteObj.text.trim());
        const colsHtml = getCollectionPillsHtml(m.id);
        const hasAnyCol = getQuestionCollections(m.id).length > 0;
        const subLbl = getSubTopicLabel(m);

        // Keep Question Notes linked to active Focus View question when drawer is open
        if (typeof setActiveNoteQuestion === "function") {
          setActiveNoteQuestion(m.id, false);
        }

        document.getElementById("preResultCount").textContent = `Question ${preFocusIdx + 1} of ${filtered.length.toLocaleString()}`;

        const optsHtml = ["A", "B", "C", "D"].map(L => {
          const isCorrect = L === m.answer;
          const isWrongPicked = att.wrongs && att.wrongs.includes(L);
          let cls = "pre-opt-btn";
          let icon = "";
          let rightTag = "";
          if (revealCorrect && isCorrect) {
            cls += " is-correct";
            icon = "✓";
            rightTag = `<span class="ml-auto text-[11px] font-bold text-[#2d6a56] shrink-0">Correct</span>`;
          } else if (isWrongPicked) {
            cls += " is-wrong";
            icon = "×";
            rightTag = `<span class="ml-auto text-[11px] font-bold text-[#9c3434] shrink-0">Your answer</span>`;
          }
          return `<button type="button" data-pre-pick="${esc(m.id)}" data-pre-letter="${L}" ${qIsQuarantined(m) ? "disabled aria-disabled=\"true\"" : ""} class="${cls}">
            <span class="pre-opt-circle">${icon}</span>
            <span class="flex-1"><strong class="mr-1.5">${L}.</strong>${qFormatOption((m.options && m.options[L]) || "")}</span>
            ${rightTag}
          </button>`;
        }).join("");

        const hasAttempted = Boolean(att.solved || (att.wrongs && att.wrongs.length > 0));
        const isWrongAttempt = Boolean(!att.solved && att.wrongs && att.wrongs.length > 0);
        const recallHtml = hasAttempted && typeof window.renderRecallButton === "function" ? window.renderRecallButton(m.id, isWrongAttempt ? "wrong" : "correct", { recommend: isWrongAttempt }) : "";
        const displaySubLbl = (m.topic === "iv" && m.polityParentTitle)
          ? `${m.polityParentTitle}${m.polityMicroTitle ? " · " + m.polityMicroTitle : ""}`
          : (m.topic === "v" && m.economyParentTitle ? [m.economyParentTitle, m.economyMicroTitle].filter(Boolean).join(" · ") : subLbl);

        const showExpl = revealCorrect && (m.expl || m.answer === "X" || hasNote);
        const explHtml = showExpl ? `
          <div class="mt-4 pt-3.5 border-t border-[#e8eeec]">
            ${m.answer === "X" ? '<div class="text-xs font-semibold text-[#8c5a00] mb-1.5">Official key marked this question dropped / bonus / ambiguous.</div>' : ''}
            ${m.expl ? `<div class="text-[12.5px] font-bold text-[#1d2f30] mb-1">Explanation</div><div class="text-[13px] text-[#415654] leading-relaxed">${esc(m.expl)}</div>` : ''}
            <div class="flex flex-wrap items-center gap-3 mt-3">
              <button type="button" data-open-qnote="${esc(m.id)}" class="btn-outline-sage px-3.5 py-1.5 text-[12px]">${hasNote ? "Re-read my notes" : "Add question note"}</button>
              ${hasHistoricalWrong(m.id) ? '<span class="text-[11.5px] text-[#607371]">Previously answered incorrectly — kept in history</span>' : ''}
            </div>
          </div>` : '';

        focusEl.innerHTML = `
          <div class="pre-card ${st.revised ? "is-revised" : (st.studied ? "is-studied" : "")} p-5 sm:p-6" data-qid="${esc(m.id)}">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-[11.5px] font-semibold text-[#607371]">${esc(m.exam)} · Q${m.qnum} · ${esc(m.topic === "iv" ? "Indian Polity" : getSubjectMeta(m.topic).short)} · ${esc(displaySubLbl)}</span>
                ${m.assam ? '<span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#fbf1d8] text-[#8c5a00] border border-[#edd9a6]">Assam</span>' : ''}
                ${colsHtml}
              </div>
              <div class="flex items-center gap-2 no-print">
                ${typeof getFreqIndicatorHtml === "function" ? getFreqIndicatorHtml(m) : ""}
                <button type="button" data-open-qnote="${esc(m.id)}" class="btn-outline-sage px-2.5 py-1 text-[11.5px]">${hasNote ? "Question note •" : "Question note"}</button>
                <button type="button" data-col-trigger="${esc(m.id)}" class="col-plus-btn ${hasAnyCol ? "has-any" : ""}" title="Add to collection">+</button>
              </div>
            </div>

            <div class="text-[16px] sm:text-[17px] font-semibold text-[#1d2f30] leading-snug mb-4">${formatPreStem(m)}</div>

            ${qIsQuarantined(m) ? "" : `<div class="space-y-2.5">${optsHtml}</div>`}

            ${qIsQuarantined(m) ? "" : explHtml}
            ${qIsQuarantined(m) ? "" : recallHtml}

            <div class="flex flex-wrap items-center justify-between gap-3 mt-5 pt-3.5 border-t border-[#e8eeec] no-print">
              <div class="flex items-center gap-4">
                <label class="inline-flex items-center gap-1.5 cursor-pointer text-[12.5px] font-medium ${st.studied ? "text-[#2d6a56]" : "text-[#607371]"}">
                  <input type="checkbox" class="cb-custom cb-studied !w-4 !h-4" data-pre-cb="${esc(m.id)}" data-pre-field="studied" ${st.studied ? "checked" : ""} />
                  Studied
                </label>
                <label class="inline-flex items-center gap-1.5 cursor-pointer text-[12.5px] font-medium ${st.revised ? "text-[#1d2f30]" : "text-[#607371]"}">
                  <input type="checkbox" class="cb-custom cb-revised !w-4 !h-4" data-pre-cb="${esc(m.id)}" data-pre-field="revised" ${st.revised ? "checked" : ""} />
                  Revised
                </label>
              </div>
              <div class="flex items-center gap-2">
                <button type="button" id="btnFocusPrev" ${preFocusIdx <= 0 ? "disabled" : ""} class="btn-outline-sage px-4 py-1.5 text-[12.5px]">Previous</button>
                <button type="button" id="btnFocusNext" ${preFocusIdx >= filtered.length - 1 ? "disabled" : ""} class="btn-sage px-5 py-1.5 text-[12.5px]">Next</button>
              </div>
            </div>
          </div>`;

        document.getElementById("btnFocusPrev")?.addEventListener("click", () => {
          if (preFocusIdx > 0) { preFocusIdx--; renderPrelimsView(); }
        });
        document.getElementById("btnFocusNext")?.addEventListener("click", () => {
          if (preFocusIdx < filtered.length - 1) { preFocusIdx++; renderPrelimsView(); }
        });
        bindMcqCardActions(focusEl);
      } else {
        // ==================== LIST VIEW ====================
        focusEl.classList.add("hidden");
        listEl.classList.remove("hidden");

        const totalPages = Math.max(1, Math.ceil(filtered.length / PRE_PER_PAGE));
        if (prePage > totalPages) prePage = totalPages;
        const start = (prePage - 1) * PRE_PER_PAGE;
        const slice = filtered.slice(start, start + PRE_PER_PAGE);

        document.getElementById("preResultCount").textContent =
          `${filtered.length.toLocaleString()} matching questions · Page ${prePage} of ${totalPages}`;

        if (!filtered.length) {
          listEl.innerHTML = `<div class="pre-card py-10 text-center text-sm text-[#607371]">No Prelims MCQs match your filters.</div>`;
        } else {
          listEl.innerHTML = slice.map(m => {
            const st = state[m.id] || { studied: false, revised: false };
            const att = preQuizAttempts[m.id] || { picked: null, wrongs: [], solved: false };
            const revealCorrect = !qIsQuarantined(m) && (preShowAnswers || att.solved);
            const singleCol = shouldUseSingleColOptions(m);
            const noteObj = trackerMeta.questionNotes[m.id];
            const hasNote = Boolean(noteObj && noteObj.text && noteObj.text.trim());
            const hasAnyCol = getQuestionCollections(m.id).length > 0;
            const colsHtml = getCollectionPillsHtml(m.id);
            const subLbl = getSubTopicLabel(m);

            const optsHtml = ["A", "B", "C", "D"].map(L => {
              const isCorrect = L === m.answer;
              const isWrongPicked = att.wrongs && att.wrongs.includes(L);
              let cls = "pre-opt-btn";
              let icon = "";
              if (revealCorrect && isCorrect) { cls += " is-correct"; icon = "✓"; }
              else if (isWrongPicked) { cls += " is-wrong"; icon = "×"; }
              return `<button type="button" data-pre-pick="${esc(m.id)}" data-pre-letter="${L}" ${qIsQuarantined(m) ? "disabled aria-disabled=\"true\"" : ""} class="${cls}">
                <span class="pre-opt-circle">${icon}</span>
                <span class="flex-1"><strong class="mr-1">${L}.</strong>${qFormatOption((m.options && m.options[L]) || "")}</span>
              </button>`;
            }).join("");

            const hasAttempted = Boolean(att.solved || (att.wrongs && att.wrongs.length > 0));
            const isWrongAttempt = Boolean(!att.solved && att.wrongs && att.wrongs.length > 0);
            const recallHtml = hasAttempted && typeof window.renderRecallButton === "function" ? window.renderRecallButton(m.id, isWrongAttempt ? "wrong" : "correct", { recommend: isWrongAttempt }) : "";
            const displaySubLbl = (m.topic === "iv" && m.polityParentTitle)
              ? `${m.polityParentTitle}${m.polityMicroTitle ? " · " + m.polityMicroTitle : ""}`
              : (m.topic === "v" && m.economyParentTitle ? [m.economyParentTitle, m.economyMicroTitle].filter(Boolean).join(" · ") : subLbl);

            const explHtml = (revealCorrect && (m.expl || m.answer === "X")) ? `
              <div class="mt-3 p-2.5 rounded-lg bg-[#f6f9f8] border border-[#e3eae8] text-[12px] text-[#415654] leading-relaxed">
                ${m.answer === "X" ? '<div class="font-bold text-[#8c5a00] mb-0.5">Note: Official key marked this question dropped / bonus / ambiguous.</div>' : ''}
                ${m.expl ? `<span class="font-bold text-[#1d2f30]">Explanation:</span> ${esc(m.expl)}` : ''}
              </div>` : "";

            return `<div class="pre-card ${st.revised ? "is-revised" : (st.studied ? "is-studied" : "")}" data-qid="${esc(m.id)}">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div class="flex flex-wrap items-center gap-1.5 text-[11.5px] text-[#607371]">
                  <span class="font-semibold text-[#3c5350]">${esc(m.exam)} · Q${m.qnum}</span>
                  <span>·</span>
                  <span>${esc(displaySubLbl)}</span>
                  ${m.assam ? '<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#fbf1d8] text-[#8c5a00] border border-[#edd9a6]">Assam</span>' : ''}
                </div>
                <div class="flex items-center gap-2 no-print">
                  ${typeof getFreqIndicatorHtml === "function" ? getFreqIndicatorHtml(m) : ""}
                <button type="button" data-open-qnote="${esc(m.id)}" class="btn-outline-sage px-2.5 py-1 text-[11.5px]">${hasNote ? "Question note •" : "Question note"}</button>
                  <button type="button" data-col-trigger="${esc(m.id)}" class="col-plus-btn ${hasAnyCol ? "has-any" : ""}" title="Add to collection">+</button>
                </div>
              </div>

              <div class="text-[14px] font-semibold text-[#1d2f30] leading-relaxed mb-3">${formatPreStem(m)}</div>

              ${qIsQuarantined(m) ? "" : `<div class="pre-opts-grid ${singleCol ? "is-single-col" : ""}">${optsHtml}</div>`}
              ${qIsQuarantined(m) ? "" : explHtml}
              ${qIsQuarantined(m) ? "" : recallHtml}

              <div class="flex flex-wrap items-center justify-between gap-2 mt-3 pt-2.5 border-t border-[#edf2f0] no-print">
                <div class="flex flex-wrap items-center gap-3">
                  <label class="inline-flex items-center gap-1.5 cursor-pointer text-[12px] font-medium ${st.studied ? "text-[#2d6a56]" : "text-[#607371]"}">
                    <input type="checkbox" class="cb-custom cb-studied !w-3.5 !h-3.5" data-pre-cb="${esc(m.id)}" data-pre-field="studied" ${st.studied ? "checked" : ""} />
                    Studied
                  </label>
                  <label class="inline-flex items-center gap-1.5 cursor-pointer text-[12px] font-medium ${st.revised ? "text-[#1d2f30]" : "text-[#607371]"}">
                    <input type="checkbox" class="cb-custom cb-revised !w-3.5 !h-3.5" data-pre-cb="${esc(m.id)}" data-pre-field="revised" ${st.revised ? "checked" : ""} />
                    Revised
                  </label>
                  ${colsHtml}
                </div>
                <button type="button" data-open-focus-id="${esc(m.id)}" class="text-[11.5px] font-semibold text-[#4e7069] hover:underline cursor-pointer">Open in Focus View</button>
              </div>
            </div>`;
          }).join("");

          bindMcqCardActions(listEl);
        }

        if (totalPages <= 1) {
          pagEl.innerHTML = "";
        } else {
          pagEl.innerHTML = `
            <button type="button" id="prePrev" ${prePage <= 1 ? "disabled" : ""} class="btn-outline-sage px-4 py-1.5 text-[12px]">Previous</button>
            <span class="text-[12px] text-[#607371] px-2">Page ${prePage} of ${totalPages}</span>
            <button type="button" id="preNext" ${prePage >= totalPages ? "disabled" : ""} class="btn-sage px-4 py-1.5 text-[12px]">Next page</button>
          `;
          document.getElementById("prePrev").addEventListener("click", () => { if (prePage > 1) { prePage--; renderPrelimsView(); window.scrollTo({ top: 0, behavior: "smooth" }); } });
          document.getElementById("preNext").addEventListener("click", () => { if (prePage < totalPages) { prePage++; renderPrelimsView(); window.scrollTo({ top: 0, behavior: "smooth" }); } });
        }
      }
    }

    function bindMcqCardActions(container) {
      container.querySelectorAll("[data-pre-pick]").forEach(btn => {
        btn.addEventListener("click", () => {
          handlePrelimsOptionClick(btn.getAttribute("data-pre-pick"), btn.getAttribute("data-pre-letter"));
        });
      });
      container.querySelectorAll("[data-pre-cb]").forEach(cb => {
        cb.addEventListener("change", e => {
          const id = e.target.getAttribute("data-pre-cb");
          const field = e.target.getAttribute("data-pre-field");
          if (!state[id]) state[id] = { studied: false, revised: false, note: "" };
          state[id][field] = e.target.checked;
          if (field === "revised" && e.target.checked) state[id].studied = true;
          saveState();
          renderPrelimsView();
        });
      });
      container.querySelectorAll("[data-col-trigger]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          openCollectionPopover(btn.getAttribute("data-col-trigger"), btn);
        });
      });
      container.querySelectorAll("[data-open-qnote]").forEach(btn => {
        btn.addEventListener("click", () => {
          openQuestionNote(btn.getAttribute("data-open-qnote"));
        });
      });
      container.querySelectorAll("[data-open-focus-id]").forEach(btn => {
        btn.addEventListener("click", () => {
          const qid = btn.getAttribute("data-open-focus-id");
          const idx = preLastFiltered.findIndex(x => x.id === qid);
          preFocusIdx = idx >= 0 ? idx : 0;
          preViewMode = "focus";
          renderPrelimsView();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      });
    }

    // ==================== SHARED COLLECTION POPOVER ====================
    let activePopoverQid = null;
    const colPopover = document.getElementById("collectionPopover");

    function openCollectionPopover(qid, anchorEl) {
      if (!colPopover || !anchorEl) return;
      if (activePopoverQid === qid && !colPopover.classList.contains("hidden")) {
        closeCollectionPopover();
        return;
      }
      activePopoverQid = qid;
      colPopover.querySelectorAll("[data-col-check]").forEach(cb => {
        cb.checked = isInCollection(qid, cb.getAttribute("data-col-check"));
      });
      colPopover.classList.remove("hidden");

      const rect = anchorEl.getBoundingClientRect();
      const popW = 224;
      const popH = 190;
      let left = rect.right - popW;
      if (left < 12) left = 12;
      if (left + popW > window.innerWidth - 12) left = window.innerWidth - popW - 12;
      let top = rect.bottom + 8;
      if (top + popH > window.innerHeight - 12) top = Math.max(12, rect.top - popH - 8);
      colPopover.style.left = `${left}px`;
      colPopover.style.top = `${top}px`;
    }

    function closeCollectionPopover() {
      if (colPopover) colPopover.classList.add("hidden");
      activePopoverQid = null;
    }

    colPopover?.querySelectorAll("[data-col-check]").forEach(cb => {
      cb.addEventListener("change", () => {
        if (!activePopoverQid) return;
        setCollectionMembership(activePopoverQid, cb.getAttribute("data-col-check"), cb.checked, false);
      });
    });
    document.getElementById("btnCloseColPopover")?.addEventListener("click", closeCollectionPopover);
    document.addEventListener("click", e => {
      if (!colPopover || colPopover.classList.contains("hidden")) return;
      if (colPopover.contains(e.target) || e.target.closest("[data-col-trigger]")) return;
      closeCollectionPopover();
    });

    // ==================== REVISION BANK MODULE ====================
    let rbQb = "apsc_qb";
    let rbActiveCollection = null; // null = overview | "revise" | "critical" | "wrong"
    let rbSubject = "all";
    let rbSearch = "";
    let rbTopicFilter = "all";
    let rbSourceFilter = "all";
    let rbStatusFilter = "all";
    let rbPage = 1;
    const RB_PER_PAGE = 12;

    function getRbCollectionQuestions(colKey) {
      return getQbPool(rbQb).filter(m => isInCollection(m.id, colKey));
    }

    function renderRevisionBankView() {
      const qbSel = document.getElementById("rbQbSelect");
      if (qbSel && qbSel.value !== rbQb) qbSel.value = rbQb;

      const ovEl = document.getElementById("rbOverviewContainer");
      const colEl = document.getElementById("rbCollectionContainer");

      if (!rbActiveCollection) {
        ovEl.classList.remove("hidden");
        colEl.classList.add("hidden");
        renderRbOverview(ovEl);
      } else {
        ovEl.classList.add("hidden");
        colEl.classList.remove("hidden");
        renderRbCollectionPage(colEl, rbActiveCollection);
      }
    }

    function renderRbOverview(container) {
      const pool = getQbPool(rbQb);
      const counts = { revise: 0, critical: 0, wrong: 0 };
      const bySubj = {};
      PRE_SUBJECT_META.forEach(s => { bySubj[s.key] = { label: s.short, revise: 0, critical: 0, wrong: 0 }; });

      pool.forEach(m => {
        const c = trackerMeta.collections[m.id];
        if (!c) return;
        if (c.revise) { counts.revise++; if (bySubj[m.topic]) bySubj[m.topic].revise++; }
        if (c.critical) { counts.critical++; if (bySubj[m.topic]) bySubj[m.topic].critical++; }
        if (c.wrong) { counts.wrong++; if (bySubj[m.topic]) bySubj[m.topic].wrong++; }
      });

      const cardsHtml = ["revise", "critical", "wrong"].map(k => {
        const cm = COLLECTION_META[k];
        return `<button type="button" data-rb-open="${k}" class="rb-stat-card flex flex-col justify-between">
          <div class="flex items-center justify-between w-full">
            <span class="text-[14px] font-bold" style="color:${cm.numColor}">${cm.label}</span>
            <span class="text-[#7d918e] text-sm">→</span>
          </div>
          <div class="text-[36px] font-bold tracking-tight mt-2 leading-none" style="color:${cm.numColor}">${counts[k].toLocaleString()}</div>
          <div class="text-[12px] text-[#607371] mt-2">${esc(cm.desc)}</div>
        </button>`;
      }).join("");

      const previewHtml = ["revise", "critical", "wrong"].map(k => {
        const cm = COLLECTION_META[k];
        const qs = getRbCollectionQuestions(k).slice(0, 3);
        const rows = qs.length
          ? qs.map(m => `
            <button type="button" data-rb-jump-q="${esc(m.id)}" data-rb-jump-col="${k}" class="w-full text-left flex items-center justify-between gap-3 py-2.5 px-3 rounded-lg hover:bg-[#f6f9f8] border-t border-[#eef3f1] transition cursor-pointer">
              <div class="min-w-0">
                <div class="text-[13px] font-semibold text-[#1d2f30] truncate">${esc(m.stem.slice(0, 95))}${m.stem.length > 95 ? "…" : ""}</div>
                <div class="text-[11.5px] text-[#607371] mt-0.5">${esc(getSubjectMeta(m.topic).short)} · ${esc(getSubTopicLabel(m))} · ${esc(m.exam)}</div>
              </div>
              <span class="text-[#7d918e] shrink-0">→</span>
            </button>`).join("")
          : `<div class="py-4 px-3 text-[12.5px] text-[#7c8f8c] border-t border-[#eef3f1]">No questions in ${cm.label} yet. Use the + button next to any question to add it.</div>`;
        return `<div class="min-card p-4">
          <div class="flex items-center justify-between gap-2 pb-2.5">
            <span class="text-[15px] font-bold" style="color:${cm.numColor}">${cm.label}</span>
            <button type="button" data-rb-open="${k}" class="btn-outline-sage px-3 py-1 text-[12px]">Open collection</button>
          </div>
          ${rows}
        </div>`;
      }).join("");

      container.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">${cardsHtml}</div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div class="lg:col-span-5 min-card p-5">
            <h2 class="text-[16px] font-bold text-[#1d2f30] mb-3">Subject-wise distribution</h2>
            <div class="overflow-x-auto">
              <table class="w-full text-[12.5px]">
                <thead>
                  <tr class="text-[11px] font-semibold text-[#607371] border-b border-[#e3eae8]">
                    <th class="text-left py-2 pr-2">Subject</th>
                    <th class="text-right py-2 px-2">Revise</th>
                    <th class="text-right py-2 px-2">Critical</th>
                    <th class="text-right py-2 pl-2">Wrong</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#eef3f1]">
                  ${PRE_SUBJECT_META.map(s => {
                    const row = bySubj[s.key];
                    return `<tr>
                      <td class="py-2.5 pr-2 font-medium text-[#1d2f30]">${esc(row.label)}</td>
                      <td class="py-2.5 px-2 text-right font-semibold tabular-nums text-[#2d5a51]">${row.revise}</td>
                      <td class="py-2.5 px-2 text-right font-semibold tabular-nums text-[#9a6400]">${row.critical}</td>
                      <td class="py-2.5 pl-2 text-right font-semibold tabular-nums text-[#a03535]">${row.wrong}</td>
                    </tr>`;
                  }).join("")}
                </tbody>
                <tfoot>
                  <tr class="border-t border-[#d5dfdc] font-bold text-[#1d2f30]">
                    <td class="pt-3 pr-2">Total</td>
                    <td class="pt-3 px-2 text-right tabular-nums">${counts.revise}</td>
                    <td class="pt-3 px-2 text-right tabular-nums">${counts.critical}</td>
                    <td class="pt-3 pl-2 text-right tabular-nums">${counts.wrong}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <div class="text-[11px] text-[#7a8f8c] mt-3">Questions can belong to multiple collections simultaneously.</div>
          </div>
          <div class="lg:col-span-7 space-y-3">${previewHtml}</div>
        </div>`;

      container.querySelectorAll("[data-rb-open]").forEach(btn => {
        btn.addEventListener("click", () => {
          rbActiveCollection = btn.getAttribute("data-rb-open");
          rbSubject = "all"; rbTopicFilter = "all"; rbSourceFilter = "all"; rbStatusFilter = "all"; rbSearch = ""; rbPage = 1;
          renderRevisionBankView();
        });
      });
      container.querySelectorAll("[data-rb-jump-q]").forEach(btn => {
        btn.addEventListener("click", () => {
          startPracticeFromCollection(btn.getAttribute("data-rb-jump-col"), btn.getAttribute("data-rb-jump-q"));
        });
      });
    }

    function renderRbCollectionPage(container, colKey) {
      const cm = COLLECTION_META[colKey];
      const allCounts = {
        revise: getRbCollectionQuestions("revise").length,
        critical: getRbCollectionQuestions("critical").length,
        wrong: getRbCollectionQuestions("wrong").length,
      };
      const basePool = getRbCollectionQuestions(colKey);

      const subjCounts = {};
      PRE_SUBJECT_META.forEach(s => { subjCounts[s.key] = 0; });
      basePool.forEach(m => { subjCounts[m.topic] = (subjCounts[m.topic] || 0) + 1; });

      const q = rbSearch.trim().toLowerCase();
      const filtered = basePool.filter(m => {
        if (rbSubject !== "all" && m.topic !== rbSubject) return false;
        if (rbTopicFilter !== "all" && m.topic !== rbTopicFilter) return false;
        if (rbSourceFilter === "apsc" && isUpscQbQ(m)) return false;
        else if (rbSourceFilter === "upsc" && !m.isUpsc) return false;
        else if (rbSourceFilter === "cds" && !isCdsQ(m)) return false;
        else if (rbSourceFilter === "capf" && !isCapfQ(m)) return false;
        else if (rbSourceFilter === "nda" && !isNdaQ(m)) return false;
        const st = state[m.id] || {};
        const last = getLastAttemptInfo(m.id);
        if (rbStatusFilter === "studied" && !st.studied) return false;
        if (rbStatusFilter === "revised" && !st.revised) return false;
        if (rbStatusFilter === "pending" && st.studied) return false;
        if (rbStatusFilter === "incorrect" && !(last && !last.correct)) return false;
        if (rbStatusFilter === "correct" && !(last && last.correct)) return false;
        if (q) {
          const hay = (m.stem + " " + m.exam + " " + (m.topicFull || "") + " " + (m.topicSub || "")).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const totalPages = Math.max(1, Math.ceil(filtered.length / RB_PER_PAGE));
      if (rbPage > totalPages) rbPage = totalPages;
      const start = (rbPage - 1) * RB_PER_PAGE;
      const slice = filtered.slice(start, start + RB_PER_PAGE);

      const rowsHtml = slice.length ? slice.map(m => {
        const st = state[m.id] || {};
        return `<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-4 py-3 border-t border-[#eef3f1] hover:bg-[#f8fbfa] transition">
          <div class="min-w-0 flex-1">
            <button type="button" data-rb-prac-q="${esc(m.id)}" class="text-left text-[13.5px] font-semibold text-[#1d2f30] hover:text-[#4e7069] leading-snug cursor-pointer">
              ${esc(m.stem.slice(0, 125))}${m.stem.length > 125 ? "…" : ""}
            </button>
            <span class="inline-block ml-2 align-middle">${typeof getFreqIndicatorHtml === "function" ? getFreqIndicatorHtml(m) : ""}</span>
            <div class="flex flex-wrap items-center gap-2 text-[11.5px] text-[#607371] mt-1">
              <span>${esc(getSubjectMeta(m.topic).short)} · ${esc(getSubTopicLabel(m))}</span>
              <span>·</span>
              <span>${esc(m.exam)} · Q${m.qnum}</span>
              ${st.revised ? '<span class="text-[#1d2f30] font-semibold">· Revised</span>' : (st.studied ? '<span class="text-[#2d6a56] font-semibold">· Studied</span>' : '')}
            </div>
          </div>
          <div class="flex items-center gap-2.5 shrink-0">
            <div class="flex flex-wrap items-center gap-1">${getCollectionPillsHtml(m.id)}</div>
            <div class="min-w-[82px] text-right">${getRecallBadgeHtml(m.id)}</div>
            <button type="button" data-col-trigger="${esc(m.id)}" class="col-plus-btn has-any" title="Edit collection membership">+</button>
          </div>
        </div>`;
      }).join("") : `<div class="px-4 py-10 text-center text-[13px] text-[#607371] border-t border-[#eef3f1]">No questions match your filters in ${cm.label}.</div>`;

      container.innerHTML = `
        <!-- Collection Switcher + Start Practice -->
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" data-rb-switch="revise" class="rb-switch-tab ${colKey === "revise" ? "is-active-revise" : ""}">
              <span>Revise</span><span class="tabular-nums text-[#5a6f6c]">${allCounts.revise}</span>
            </button>
            <button type="button" data-rb-switch="critical" class="rb-switch-tab ${colKey === "critical" ? "is-active-critical" : ""}">
              <span>Critical</span><span class="tabular-nums text-[#5a6f6c]">${allCounts.critical}</span>
            </button>
            <button type="button" data-rb-switch="wrong" class="rb-switch-tab ${colKey === "wrong" ? "is-active-wrong" : ""}">
              <span>Wrong</span><span class="tabular-nums text-[#5a6f6c]">${allCounts.wrong}</span>
            </button>
          </div>
          <button type="button" id="btnRbStartPractice" ${!filtered.length ? "disabled" : ""} class="btn-sage px-5 py-2 text-[13px]">Start practice</button>
        </div>

        <!-- Compact Search & Filter Bar -->
        <div class="pre-toolbar">
          <div class="flex flex-wrap items-center gap-2.5">
            <div class="relative flex-1 min-w-[180px]">
              <svg class="w-4 h-4 text-[#7d918e] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input id="rbSearchInput" type="text" value="${esc(rbSearch)}" placeholder="Search collection..." class="w-full pl-8 pr-3 py-1.5 text-[13px] bg-transparent focus:outline-none text-[#1d2f30]" />
            </div>
            <select id="rbTopicSel" class="text-[12.5px] font-medium text-[#1d2f30] bg-transparent border-l border-[#dde5e2] pl-3 pr-2 py-1.5 cursor-pointer focus:outline-none">
              <option value="all">All topics</option>
              ${PRE_SUBJECT_META.map(s => `<option value="${s.key}" ${rbTopicFilter === s.key ? "selected" : ""}>${esc(s.short)}</option>`).join("")}
            </select>
            <select id="rbSourceSel" class="text-[12.5px] font-medium text-[#1d2f30] bg-transparent border-l border-[#dde5e2] pl-3 pr-2 py-1.5 cursor-pointer focus:outline-none">
              <option value="all" ${rbSourceFilter === "all" ? "selected" : ""}>All exam sources</option>
              <option value="apsc" ${rbSourceFilter === "apsc" ? "selected" : ""}>APSC only</option>
              <option value="upsc" ${rbSourceFilter === "upsc" ? "selected" : ""}>UPSC CSE only</option>
              <option value="cds" ${rbSourceFilter === "cds" ? "selected" : ""}>CDSE only</option>
              <option value="capf" ${rbSourceFilter === "capf" ? "selected" : ""}>CAPF only</option>
              <option value="nda" ${rbSourceFilter === "nda" ? "selected" : ""}>NDA GAT only</option>
            </select>
            <select id="rbStatusSel" class="text-[12.5px] font-medium text-[#1d2f30] bg-transparent border-l border-[#dde5e2] pl-3 pr-2 py-1.5 cursor-pointer focus:outline-none">
              <option value="all" ${rbStatusFilter === "all" ? "selected" : ""}>All statuses</option>
              <option value="pending" ${rbStatusFilter === "pending" ? "selected" : ""}>Not studied</option>
              <option value="studied" ${rbStatusFilter === "studied" ? "selected" : ""}>Studied</option>
              <option value="revised" ${rbStatusFilter === "revised" ? "selected" : ""}>Revised</option>
              <option value="incorrect" ${rbStatusFilter === "incorrect" ? "selected" : ""}>Last recall incorrect</option>
              <option value="correct" ${rbStatusFilter === "correct" ? "selected" : ""}>Last recall correct</option>
            </select>
            <button type="button" id="btnRbClearFilters" class="text-[12px] font-medium text-[#607371] hover:text-[#1d2f30] px-2 cursor-pointer">Clear filters</button>
          </div>
        </div>

        <!-- Two-Column Workspace -->
        <div class="pre-workspace">
          <aside class="pre-sidebar">
            <h2 class="text-[14px] font-bold text-[#1d2f30] px-2 mb-2">Subjects</h2>
            <div class="space-y-0.5">
              <button type="button" data-rb-subj="all" class="pre-subj-btn ${rbSubject === "all" ? "is-active" : ""}">
                <span>All subjects</span><span class="tabular-nums text-[#5a6f6c] text-[11.5px] font-semibold">${basePool.length}</span>
              </button>
              ${PRE_SUBJECT_META.map(s => `
                <button type="button" data-rb-subj="${s.key}" class="pre-subj-btn ${rbSubject === s.key ? "is-active" : ""}">
                  <span class="truncate">${esc(s.short)}</span>
                  <span class="tabular-nums text-[#5a6f6c] text-[11.5px] font-semibold">${subjCounts[s.key] || 0}</span>
                </button>`).join("")}
            </div>
            <button type="button" id="btnRbBackOverview" class="btn-outline-sage w-full py-2 text-[12px] mt-5">Back to overview</button>
          </aside>

          <div class="min-card overflow-hidden">
            <div class="px-5 py-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 class="text-[20px] font-bold text-[#1d2f30] leading-tight">${cm.label}</h2>
                <div class="text-[12.5px] text-[#607371] mt-0.5">${filtered.length} question${filtered.length === 1 ? "" : "s"} · ${esc(cm.desc)}</div>
              </div>
            </div>
            <div>${rowsHtml}</div>
            <div class="px-5 py-3 border-t border-[#eef3f1] flex items-center justify-between text-[12px] text-[#607371]">
              <span>Showing ${filtered.length ? start + 1 : 0}–${Math.min(start + RB_PER_PAGE, filtered.length)} of ${filtered.length} questions</span>
              <div class="flex items-center gap-2">
                ${rbPage > 1 ? `<button type="button" id="btnRbPrev" class="font-semibold text-[#1d2f30] hover:underline cursor-pointer">Previous</button>` : ""}
                ${rbPage < totalPages ? `<button type="button" id="btnRbNext" class="font-semibold text-[#1d2f30] hover:underline cursor-pointer">Next page</button>` : ""}
              </div>
            </div>
          </div>
        </div>`;

      // Bind collection page events
      container.querySelectorAll("[data-rb-switch]").forEach(btn => {
        btn.addEventListener("click", () => {
          rbActiveCollection = btn.getAttribute("data-rb-switch");
          rbPage = 1;
          renderRevisionBankView();
        });
      });
      container.querySelectorAll("[data-rb-subj]").forEach(btn => {
        btn.addEventListener("click", () => {
          rbSubject = btn.getAttribute("data-rb-subj");
          rbPage = 1;
          renderRevisionBankView();
        });
      });
      container.querySelectorAll("[data-col-trigger]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          openCollectionPopover(btn.getAttribute("data-col-trigger"), btn);
        });
      });
      container.querySelectorAll("[data-rb-prac-q]").forEach(btn => {
        btn.addEventListener("click", () => {
          startPracticeFromCollection(colKey, btn.getAttribute("data-rb-prac-q"));
        });
      });
      document.getElementById("btnRbBackOverview")?.addEventListener("click", () => {
        rbActiveCollection = null;
        renderRevisionBankView();
      });
      document.getElementById("btnRbStartPractice")?.addEventListener("click", () => {
        startPracticeFromCollection(colKey, null);
      });
      document.getElementById("rbSearchInput")?.addEventListener("input", e => {
        rbSearch = e.target.value;
        rbPage = 1;
        renderRevisionBankView();
        const el = document.getElementById("rbSearchInput");
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      });
      document.getElementById("rbTopicSel")?.addEventListener("change", e => { rbTopicFilter = e.target.value; rbPage = 1; renderRevisionBankView(); });
      document.getElementById("rbSourceSel")?.addEventListener("change", e => { rbSourceFilter = e.target.value; rbPage = 1; renderRevisionBankView(); });
      document.getElementById("rbStatusSel")?.addEventListener("change", e => { rbStatusFilter = e.target.value; rbPage = 1; renderRevisionBankView(); });
      document.getElementById("btnRbClearFilters")?.addEventListener("click", () => {
        rbSearch = ""; rbSubject = "all"; rbTopicFilter = "all"; rbSourceFilter = "all"; rbStatusFilter = "all"; rbPage = 1;
        renderRevisionBankView();
      });
      document.getElementById("btnRbPrev")?.addEventListener("click", () => { if (rbPage > 1) { rbPage--; renderRevisionBankView(); } });
      document.getElementById("btnRbNext")?.addEventListener("click", () => { if (rbPage < totalPages) { rbPage++; renderRevisionBankView(); } });
    }

    function startPracticeFromCollection(colKey, targetQid) {
      prePracticeCollection = colKey;
      preQb = rbQb;
      preSubject = rbSubject !== "all" ? rbSubject : (rbTopicFilter !== "all" ? rbTopicFilter : "all");
      preSubtopic = "all";
      preViewMode = "focus";

      const searchEl = document.getElementById("preSearch");
      if (searchEl) searchEl.value = rbSearch;
      const tSel = document.getElementById("preFilterTopic");
      if (tSel) tSel.value = preSubject;
      const sSel = document.getElementById("preFilterYear");
      if (sSel) sSel.value = rbSourceFilter === "apsc" ? "group:apsc" : (rbSourceFilter === "upsc" ? "group:upsc" : (rbSourceFilter === "cds" ? "group:cds" : (rbSourceFilter === "capf" ? "group:capf" : (rbSourceFilter === "nda" ? "group:nda" : "all"))));
      const stSel = document.getElementById("preFilterStatus");
      if (stSel) stSel.value = rbStatusFilter === "all" ? "all" : rbStatusFilter;
      const cSel = document.getElementById("preFilterCollection");
      if (cSel) cSel.value = "all";

      const filtered = getPrelimsFilteredSet();
      if (targetQid) {
        const idx = filtered.findIndex(x => x.id === targetQid);
        preFocusIdx = idx >= 0 ? idx : 0;
      } else {
        preFocusIdx = 0;
      }
      switchView("prelims");
    }

    // ==================== GLOBAL RIGHT-HAND NOTEPAD DRAWER ====================
    let npOpen = false;
    let npMode = "quick"; // "quick" | "question"
    let npActiveQid = null;

    function openNotepadDrawer(mode) {
      npOpen = true;
      if (mode) npMode = mode;
      document.getElementById("globalNotepadDrawer")?.classList.add("is-open");
      document.getElementById("notepadBackdrop")?.classList.add("is-open");
      document.getElementById("btnToggleNotepad")?.classList.add("is-active");
      renderNotepadEditor();
    }

    function closeNotepadDrawer() {
      npOpen = false;
      document.getElementById("globalNotepadDrawer")?.classList.remove("is-open");
      document.getElementById("notepadBackdrop")?.classList.remove("is-open");
      document.getElementById("btnToggleNotepad")?.classList.remove("is-active");
    }

    function setActiveNoteQuestion(qid, autoSwitch) {
      npActiveQid = qid;
      if (autoSwitch) npMode = "question";
      if (npOpen) renderNotepadEditor();
    }

    function openQuestionNote(qid) {
      setActiveNoteQuestion(qid, true);
      openNotepadDrawer("question");
    }

    function renderNotepadEditor() {
      document.getElementById("btnNpModeQuick")?.classList.toggle("is-active", npMode === "quick");
      document.getElementById("btnNpModeQuestion")?.classList.toggle("is-active", npMode === "question");

      const bar = document.getElementById("npLinkedQuestionBar");
      const lbl = document.getElementById("npLinkedQuestionLabel");
      const hint = document.getElementById("npLinkedQuestionHint");
      const ta = document.getElementById("npEditorTextarea");
      const stEl = document.getElementById("npSaveStatus");
      if (!ta) return;

      if (npMode === "quick") {
        bar?.classList.add("hidden");
        ta.disabled = false;
        ta.placeholder = "Write quick notes, formulas, mnemonics, or revision reminders...";
        ta.value = trackerMeta.quickNotes || "";
        stEl.textContent = trackerMeta.quickNotesUpdatedAt ? "Saved automatically" : "Ready";
      } else {
        bar?.classList.remove("hidden");
        const m = npActiveQid ? MCQ_BY_ID.get(npActiveQid) : null;
        if (!m) {
          lbl.textContent = "No question selected";
          hint?.classList.remove("hidden");
          ta.disabled = true;
          ta.value = "";
          ta.placeholder = "Click 'Question note' on any MCQ to attach a note.";
          stEl.textContent = "Select a question";
        } else {
          lbl.textContent = `${getSubjectMeta(m.topic).short} · ${getSubTopicLabel(m)} · ${m.exam} Q${m.qnum}`;
          hint?.classList.add("hidden");
          ta.disabled = false;
          ta.placeholder = "Attach your note to this specific question...";
          const noteObj = trackerMeta.questionNotes[m.id];
          ta.value = (noteObj && noteObj.text) ? noteObj.text : "";
          stEl.textContent = (noteObj && noteObj.updatedAt) ? "Saved automatically" : "Ready";
        }
      }
      document.getElementById("npCharCount").textContent = `${ta.value.length} chars`;
    }

    document.getElementById("btnToggleNotepad")?.addEventListener("click", () => {
      if (npOpen) closeNotepadDrawer();
      else openNotepadDrawer();
    });
    document.getElementById("btnCloseNotepad")?.addEventListener("click", closeNotepadDrawer);
    document.getElementById("btnNpModeQuick")?.addEventListener("click", () => { npMode = "quick"; renderNotepadEditor(); });
    document.getElementById("btnNpModeQuestion")?.addEventListener("click", () => { npMode = "question"; renderNotepadEditor(); });

    document.getElementById("npEditorTextarea")?.addEventListener("input", e => {
      const val = e.target.value;
      const now = new Date().toISOString();
      if (npMode === "quick") {
        trackerMeta.quickNotes = val;
        trackerMeta.quickNotesUpdatedAt = now;
      } else if (npActiveQid) {
        if (val.trim()) {
          trackerMeta.questionNotes[npActiveQid] = { text: val, updatedAt: now };
        } else {
          delete trackerMeta.questionNotes[npActiveQid];
        }
      }
      saveTrackerMeta();
      document.getElementById("npSaveStatus").textContent = "Saved automatically";
      document.getElementById("npCharCount").textContent = `${val.length} chars`;
    });

    document.getElementById("btnNpClear")?.addEventListener("click", () => {
      const ta = document.getElementById("npEditorTextarea");
      if (!ta || ta.disabled) return;
      if (npMode === "quick") {
        trackerMeta.quickNotes = "";
        trackerMeta.quickNotesUpdatedAt = new Date().toISOString();
      } else if (npActiveQid) {
        delete trackerMeta.questionNotes[npActiveQid];
      }
      saveTrackerMeta();
      renderNotepadEditor();
      if (currentView === "prelims") renderPrelimsView();
      showToast("Note cleared.");
    });

    document.getElementById("btnNpCopy")?.addEventListener("click", () => {
      const ta = document.getElementById("npEditorTextarea");
      if (!ta || !ta.value) { showToast("Nothing to copy."); return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(ta.value).then(() => showToast("Note copied to clipboard.")).catch(() => {
          ta.select(); document.execCommand("copy"); showToast("Note copied.");
        });
      } else {
        ta.select(); document.execCommand("copy"); showToast("Note copied.");
      }
    });

    // ==================== WIRE PRELIMS & REVISION BANK EVENTS ====================
    document.getElementById("preQbSelect")?.addEventListener("change", e => {
      preQb = e.target.value;
      prePage = 1;
      preFocusIdx = 0;
      renderPrelimsView();
    });
    document.getElementById("rbQbSelect")?.addEventListener("change", e => {
      rbQb = e.target.value;
      rbPage = 1;
      renderRevisionBankView();
    });
    document.getElementById("btnPreViewFocus")?.addEventListener("click", () => {
      preViewMode = "focus";
      preFocusIdx = 0;
      renderPrelimsView();
    });
    document.getElementById("btnPreViewList")?.addEventListener("click", () => {
      preViewMode = "list";
      renderPrelimsView();
    });
    document.getElementById("btnTogglePreFilters")?.addEventListener("click", () => {
      document.getElementById("preFiltersPanel")?.classList.toggle("hidden");
    });
    document.getElementById("btnTogglePreSidebar")?.addEventListener("click", () => {
      document.getElementById("preSidebar")?.classList.toggle("is-collapsed-mobile");
    });
    document.getElementById("btnExitCollectionPractice")?.addEventListener("click", () => {
      prePracticeCollection = null;
      prePage = 1; preFocusIdx = 0;
      renderPrelimsView();
    });
    document.getElementById("btnBackToRbFromPractice")?.addEventListener("click", () => {
      const col = prePracticeCollection;
      prePracticeCollection = null;
      rbActiveCollection = col;
      switchView("revision-bank");
    });

    ["preSearch", "preFilterTopic", "preFilterYear", "preFilterExamYear", "preFilterAssam", "preFilterStatus", "preFilterCollection"].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener(el.tagName === "INPUT" ? "input" : "change", () => {
        if (id === "preFilterTopic") {
          preSubject = el.value;
          preSubtopic = "all";
        }
        prePage = 1;
        preFocusIdx = 0;
        renderPrelimsView();
      });
    });

    document.getElementById("btnPreClear")?.addEventListener("click", () => {
      preSubject = "all";
      preSubtopic = "all";
      prePracticeCollection = null;
      ["preSearch"].forEach(id => { const el = document.getElementById(id); if (el) el.value = ""; });
      ["preFilterTopic", "preFilterMicrotopic", "preFilterYear", "preFilterExamYear", "preFilterAssam", "preFilterStatus", "preFilterCollection"].forEach(id => {
        const el = document.getElementById(id); if (el) el.value = "all";
      });
      if (typeof closeMicrotopicDropdown === "function") closeMicrotopicDropdown();
      prePage = 1;
      preFocusIdx = 0;
      renderPrelimsView();
    });

    document.getElementById("preShowAllAnswers")?.addEventListener("change", e => {
      preShowAnswers = e.target.checked;
      renderPrelimsView();
    });

    function resetPrelimsPracticeAnswers() {
      preQuizAttempts = {};
      try { localStorage.removeItem(PRE_QUIZ_KEY); } catch (e) {}
      preShowAnswers = false;
      const showAnsCb = document.getElementById("preShowAllAnswers");
      if (showAnsCb) showAnsCb.checked = false;
      renderPrelimsView();
      showToast("All answers reset. You can now attempt the questions afresh.");
    }

    const preResetAnswersModal = document.getElementById("preResetAnswersModal");
    function openPreResetAnswersModal() {
      if (preResetAnswersModal) preResetAnswersModal.classList.remove("hidden");
    }
    function closePreResetAnswersModal() {
      if (preResetAnswersModal) preResetAnswersModal.classList.add("hidden");
    }

    document.getElementById("btnPreResetAnswers")?.addEventListener("click", openPreResetAnswersModal);
    document.getElementById("btnPreResetQuiz")?.addEventListener("click", openPreResetAnswersModal);
    document.getElementById("btnCancelPreResetAnswers")?.addEventListener("click", closePreResetAnswersModal);
    document.getElementById("btnConfirmPreResetAnswers")?.addEventListener("click", () => {
      closePreResetAnswersModal();
      resetPrelimsPracticeAnswers();
    });
    preResetAnswersModal?.addEventListener("click", e => {
      if (e.target === preResetAnswersModal) closePreResetAnswersModal();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && preResetAnswersModal && !preResetAnswersModal.classList.contains("hidden")) {
        closePreResetAnswersModal();
      }
    });

    // Keyboard Left/Right navigation in Focus View
    document.addEventListener("keydown", e => {
      if (currentView !== "prelims" || preViewMode !== "focus") return;
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      if (["input", "textarea", "select"].includes(tag)) return;
      if (e.key === "ArrowLeft" && preFocusIdx > 0) {
        preFocusIdx--;
        renderPrelimsView();
      } else if (e.key === "ArrowRight" && preFocusIdx < preLastFiltered.length - 1) {
        preFocusIdx++;
        renderPrelimsView();
      }
    });

    // Run one-time migration on startup (safe & idempotent)
    migrateExistingAttemptsToMeta();

    // Startup view switched at end of script after all modules initialize

  
    (function wireMicrotopicUI() {
      const mSel = document.getElementById("preFilterMicrotopic");
      const tSel = document.getElementById("preFilterTopic");
      if (mSel) {
        mSel.addEventListener("change", () => { prePage = 1; renderPrelimsView(); });
      }
      if (tSel) {
        tSel.addEventListener("change", () => {
          if (typeof preSubject !== "undefined") preSubject = tSel.value;
          if (typeof preSubtopic !== "undefined") preSubtopic = "all";
          if (mSel) mSel.value = "all";
          prePage = 1;
          renderPrelimsView();
        });
      }
      const clr = document.getElementById("preClearFilters");
      if (clr) {
        clr.addEventListener("click", () => {
          if (mSel) mSel.value = "all";
        });
      }
      document.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-card-micro]");
        if (!btn) return;
        const tp = btn.dataset.cardTopic;
        const mt = btn.dataset.cardMicro;
        if (tSel && tp) tSel.value = tp;
        populateMicrotopicSelect();
        if (mSel && mt) mSel.value = mt;
        prePage = 1;
        renderPrelimsView();
        const fp = document.getElementById("preFiltersPanel");
        if (fp) fp.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    })();

  
    // =========================================================================
    // SINGLE UNIFIED FREQUENCY CALCULATION ENGINE & QUESTION ANALYTICS MODULE
    // =========================================================================
    const QA_FREQ_META = {
      "very-frequent": { key: "very-frequent", label: "Very frequent", shortLabel: "Very frequent", cls: "qa-freq-very-frequent", rank: 4, rule: "≥25%" },
      "frequent":      { key: "frequent",      label: "Frequent",      shortLabel: "Frequent",      cls: "qa-freq-frequent",      rank: 3, rule: "10–24.9%" },
      "occasional":    { key: "occasional",    label: "Occasional",    shortLabel: "Occasional",    cls: "qa-freq-occasional",    rank: 2, rule: "5–9.9%" },
      "rare":          { key: "rare",          label: "Rare",          shortLabel: "Rare",          cls: "qa-freq-rare",          rank: 1, rule: "<5%" },
      "insufficient":  { key: "insufficient",  label: "Insufficient data", shortLabel: "Insuff. data", cls: "qa-freq-insufficient", rank: 0, rule: "<10 papers" },
    };

    const QA_SUBJECT_LABELS = {
      i: "Current Affairs",
      ii: "History & Indian National Movement",
      iii: "Geography",
      iv: "Polity & Governance",
      v: "Economy & Social Development",
      vi: "Environment",
      vii: "General Science & Technology",
    };

    let qaState = {
      qb: "all_qb",       // "all_qb" | "apsc_qb" | "upsc_qb"
      examSource: "all",  // "all" | "group:upsc" | "group:cds" | "group:capf" | "group:cce" | "group:allied" | "exam:..."
      yearRange: "all",   // "all" | "2020-2026" | ... | "2025"
      freqFilter: "all",
      subject: "iv",      // default Polity like mockup (or "all")
      mode: "hierarchy",  // "hierarchy" | "microtopics"
      expandedTopics: new Set(["Parliament"]),
    };

    const _freqCache = new Map();

    function getQbScopeMatch(m, qb) {
      if (qb === "upsc_qb") return (m.examGroup === "upsc" || m.examGroup === "cds" || m.examGroup === "capf" || m.examGroup === "nda" || m.isUpsc || m.isCds || m.isCapf || m.isNda);
      if (qb === "entire_qb") return !m.assam;
      return true; // "all_qb" / "apsc_qb": All sources incl. Assam & NDA
    }

    function getYearRangeBounds(yrRange) {
      if (!yrRange || yrRange === "all") return null;
      if (yrRange.includes("-")) {
        const [a, b] = yrRange.split("-").map(Number);
        return [a, b];
      }
      const n = Number(yrRange);
      return Number.isFinite(n) ? [n, n] : null;
    }

    function getScopeLabel(scope) {
      const qbMap = { all_qb: "Entire QB", apsc_qb: "APSC QB", upsc_qb: "UPSC QB" };
      let exLbl = "All exam sources";
      if (scope.examSource === "group:upsc") exLbl = "UPSC CSE";
      else if (scope.examSource === "group:cds") exLbl = "UPSC CDSE";
      else if (scope.examSource === "group:capf") exLbl = "UPSC CAPF";
      else if (scope.examSource === "group:nda") exLbl = "UPSC NDA GAT";
      else if (scope.examSource === "group:cce") exLbl = "APSC CCE";
      else if (scope.examSource === "group:allied") exLbl = "APSC Allied";
      else if (scope.examSource && scope.examSource.startsWith("exam:")) exLbl = scope.examSource.slice(5);
      const yrLbl = (!scope.yearRange || scope.yearRange === "all") ? "All years" : scope.yearRange;
      return `${qbMap[scope.qb] || "Entire QB"} · ${exLbl} · ${yrLbl}`;
    }

    function classifyFrequency(pct, eligiblePaperCount, isUnclassified) {
      if (isUnclassified || eligiblePaperCount < 10) return "insufficient";
      if (pct >= 25) return "very-frequent";
      if (pct >= 10) return "frequent";
      if (pct >= 5) return "occasional";
      return "rare";
    }

    // SINGLE CANONICAL ENGINE — ignores search, study status, and revision collection filters!
    function computeFrequencyStats(scope) {
      const s = {
        qb: scope?.qb || "all_qb",
        examSource: scope?.examSource || "all",
        yearRange: scope?.yearRange || "all",
      };
      const cacheKey = `${s.qb}|${s.examSource}|${s.yearRange}`;
      if (_freqCache.has(cacheKey)) return _freqCache.get(cacheKey);

      const bounds = getYearRangeBounds(s.yearRange);
      const eligiblePapers = new Set();
      const eligibleQuestions = [];
      const subjectCounts = { all: 0, i: 0, ii: 0, iii: 0, iv: 0, v: 0, vi: 0, vii: 0 };

      // Aggregators (using Sets of canonical paperKey -> ZERO double-counting!)
      const topicMap = new Map(); // key: `${subj}|${stdTopic}`
      const microMap = new Map(); // key: `${subj}|${stdTopic}|${microtopic}`

      for (let idx = 0; idx < PRELIMS_MCQS.length; idx++) {
        const m = PRELIMS_MCQS[idx];
        if (!getQbScopeMatch(m, s.qb)) continue;
        if (s.examSource && s.examSource !== "all") {
          if (s.examSource === "group:upsc" && m.examGroup !== "upsc") continue;
          else if (s.examSource === "group:cds" && m.examGroup !== "cds") continue;
          else if (s.examSource === "group:capf" && m.examGroup !== "capf") continue;
          else if (s.examSource === "group:cce" && m.examGroup !== "cce") continue;
          else if (s.examSource === "group:allied" && m.examGroup !== "allied") continue;
          else if (s.examSource.startsWith("exam:") && m.exam !== s.examSource.slice(5)) continue;
        }
        const yrNum = parseInt(m.year, 10);
        if (bounds) {
          if (!Number.isFinite(yrNum) || yrNum < bounds[0] || yrNum > bounds[1]) continue;
        }

        const pKey = m.paperKey || m.exam;
        eligiblePapers.add(pKey);
        eligibleQuestions.push(m);
        subjectCounts.all++;
        if (subjectCounts[m.topic] !== undefined) subjectCounts[m.topic]++;

        const stdTopic = m.stdTopic || "General";
        const micro = m.microtopic || "Unclassified";
        const isUncl = Boolean(m.isUnclassified || stdTopic === "Unclassified" || micro === "Unclassified / Metadata");

        const tKey = `${m.topic}|${stdTopic}`;
        if (!topicMap.has(tKey)) {
          topicMap.set(tKey, {
            key: tKey, subject: m.topic, stdTopic, isUnclassified: isUncl,
            qCount: 0, papers: new Set(), lastYear: 0, micros: new Set(),
          });
        }
        const tRec = topicMap.get(tKey);
        tRec.qCount++;
        tRec.papers.add(pKey);
        if (Number.isFinite(yrNum) && yrNum > tRec.lastYear) tRec.lastYear = yrNum;
        tRec.micros.add(`${m.topic}|${stdTopic}|${micro}`);

        const mKey = `${m.topic}|${stdTopic}|${micro}`;
        if (!microMap.has(mKey)) {
          microMap.set(mKey, {
            key: mKey, subject: m.topic, stdTopic, microtopic: micro, isUnclassified: isUncl,
            qCount: 0, papers: new Set(), lastYear: 0,
          });
        }
        const mRec = microMap.get(mKey);
        mRec.qCount++;
        mRec.papers.add(pKey);
        if (Number.isFinite(yrNum) && yrNum > mRec.lastYear) mRec.lastYear = yrNum;
      }

      const totalPapers = eligiblePapers.size;
      const microStats = {};
      microMap.forEach((rec, key) => {
        const paperCount = rec.papers.size;
        const pct = totalPapers > 0 ? (paperCount / totalPapers) * 100 : 0;
        const band = classifyFrequency(pct, totalPapers, rec.isUnclassified);
        microStats[key] = {
          key, subject: rec.subject, stdTopic: rec.stdTopic, microtopic: rec.microtopic,
          qCount: rec.qCount, paperCount, totalPapers, pct,
          lastYear: rec.lastYear || "—", band, isUnclassified: rec.isUnclassified,
        };
      });

      const topicStats = {};
      topicMap.forEach((rec, key) => {
        const paperCount = rec.papers.size;
        const pct = totalPapers > 0 ? (paperCount / totalPapers) * 100 : 0;
        const band = classifyFrequency(pct, totalPapers, rec.isUnclassified);
        const childMicros = Array.from(rec.micros).map(mk => microStats[mk]).filter(Boolean);
        childMicros.sort((a, b) => (b.pct - a.pct) || (b.qCount - a.qCount) || a.microtopic.localeCompare(b.microtopic));
        topicStats[key] = {
          key, subject: rec.subject, stdTopic: rec.stdTopic,
          qCount: rec.qCount, paperCount, totalPapers, pct,
          lastYear: rec.lastYear || "—", band, isUnclassified: rec.isUnclassified,
          micros: childMicros,
        };
      });

      const result = {
        scope: s,
        scopeLabel: getScopeLabel(s),
        totalQuestions: eligibleQuestions.length,
        totalPapers,
        subjectCounts,
        topicStats,
        microStats,
        insufficientScope: totalPapers < 10,
      };
      _freqCache.set(cacheKey, result);
      return result;
    }

    function getActivePrelimsFreqScope() {
      const qbEl = document.getElementById("preQbSelect");
      const exEl = document.getElementById("preFilterYear");
      const yrEl = document.getElementById("preFilterExamYear");
      const qb = qbEl ? qbEl.value : "all_qb";
      const ex = exEl ? exEl.value : "all";
      const yr = yrEl ? yrEl.value : "all";
      return { qb: (qb === "apsc_qb" || qb === "upsc_qb" || qb === "all_qb") ? qb : "all_qb", examSource: ex || "all", yearRange: yr || "all" };
    }

    function getQuestionFreqStat(m, statsObj) {
      const stats = statsObj || computeFrequencyStats(getActivePrelimsFreqScope());
      const stdTopic = m.stdTopic || "General";
      const micro = m.microtopic || "Unclassified";
      const mk = `${m.topic}|${stdTopic}|${micro}`;
      return stats.microStats[mk] || {
        key: mk, subject: m.topic, stdTopic, microtopic: micro,
        qCount: 0, paperCount: 0, totalPapers: stats.totalPapers, pct: 0,
        lastYear: "—", band: "insufficient", isUnclassified: true,
      };
    }

    function getFreqIndicatorHtml(m) {
      const stats = computeFrequencyStats(getActivePrelimsFreqScope());
      const fs = getQuestionFreqStat(m, stats);
      const meta = QA_FREQ_META[fs.band] || QA_FREQ_META.insufficient;
      const pctText = fs.band === "insufficient" ? (m.isUnclassified ? "Unclassified" : "Insufficient data") : `${fs.pct.toFixed(1)}%`;
      const payload = esc(JSON.stringify({
        band: fs.band,
        label: meta.label,
        stdTopic: fs.stdTopic,
        microtopic: fs.microtopic,
        qCount: fs.qCount,
        paperCount: fs.paperCount,
        totalPapers: stats.totalPapers,
        pctText,
        scopeLabel: stats.scopeLabel,
        insufficient: fs.band === "insufficient",
        uncl: Boolean(m.isUnclassified),
      }));
      return `<button type="button" class="fq-chip ${meta.cls}" data-fq-tip="${payload}" aria-label="${esc(meta.label)} frequency for ${esc(fs.microtopic)}"><span class="fq-dot"></span><span>${esc(meta.shortLabel)}</span></button>`;
    }

    // Floating Tooltip (hover on desktop, tap on mobile)
    let _fqTipEl = null;
    function ensureFqTooltip() {
      if (_fqTipEl) return _fqTipEl;
      _fqTipEl = document.createElement("div");
      _fqTipEl.id = "fqGlobalTooltip";
      _fqTipEl.className = "fq-tooltip hidden";
      document.body.appendChild(_fqTipEl);
      return _fqTipEl;
    }

    function showFqTooltip(btn) {
      let data;
      try { data = JSON.parse(btn.getAttribute("data-fq-tip") || "{}"); } catch (e) { return; }
      const meta = QA_FREQ_META[data.band] || QA_FREQ_META.insufficient;
      const el = ensureFqTooltip();
      el.className = `fq-tooltip ${meta.cls}`;
      const bodyLine = data.uncl
        ? `Unclassified / metadata item — excluded from ratings`
        : (data.insufficient
            ? `Appeared in ${data.paperCount} of ${data.totalPapers} papers (&lt;10 papers in scope)`
            : `Appeared in ${data.paperCount} of ${data.totalPapers} papers (${data.pctText})`);
      el.innerHTML = `
        <div class="fq-tooltip-head"><span class="fq-dot"></span><span>${esc(data.label)}</span></div>
        <div class="fq-tooltip-title">${esc(data.microtopic)} — ${data.qCount} PYQs</div>
        <div class="fq-tooltip-meta">Topic: ${esc(data.stdTopic)}</div>
        <div class="fq-tooltip-meta">${bodyLine}</div>
        <div class="fq-tooltip-scope">${esc(data.scopeLabel)}</div>
      `;
      el.style.display = "block";
      const r = btn.getBoundingClientRect();
      const tw = 270;
      let left = r.right - tw;
      if (left < 10) left = 10;
      if (left + tw > window.innerWidth - 10) left = window.innerWidth - tw - 10;
      let top = r.bottom + 8;
      if (top + 130 > window.innerHeight) top = Math.max(10, r.top - 120);
      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
    }

    function hideFqTooltip() {
      if (_fqTipEl) _fqTipEl.style.display = "none";
    }

    document.addEventListener("mouseover", e => {
      const btn = e.target.closest("[data-fq-tip]");
      if (btn) showFqTooltip(btn);
    });
    document.addEventListener("mouseout", e => {
      if (e.target.closest("[data-fq-tip]")) hideFqTooltip();
    });
    document.addEventListener("click", e => {
      const btn = e.target.closest("[data-fq-tip]");
      if (btn) {
        e.stopPropagation();
        if (_fqTipEl && _fqTipEl.style.display === "block" && btn.classList.contains("is-open")) {
          btn.classList.remove("is-open");
          hideFqTooltip();
        } else {
          document.querySelectorAll(".fq-chip.is-open").forEach(x => x.classList.remove("is-open"));
          btn.classList.add("is-open");
          showFqTooltip(btn);
        }
      } else {
        document.querySelectorAll(".fq-chip.is-open").forEach(x => x.classList.remove("is-open"));
        hideFqTooltip();
      }
    });

    // ==================== QUESTION ANALYTICS VIEW RENDERER ====================
    function renderQuestionAnalyticsView() {
      const stats = computeFrequencyStats({
        qb: qaState.qb,
        examSource: qaState.examSource,
        yearRange: qaState.yearRange,
      });

      // Sync filter dropdowns
      const qbEl = document.getElementById("qaQbSelect");
      const exEl = document.getElementById("qaExamSource");
      const yrEl = document.getElementById("qaYearRange");
      const fqEl = document.getElementById("qaFreqFilter");
      if (qbEl) qbEl.value = qaState.qb;
      if (exEl) exEl.value = qaState.examSource;
      if (yrEl) yrEl.value = qaState.yearRange;
      if (fqEl) fqEl.value = qaState.freqFilter;

      document.getElementById("btnQaModeHierarchy")?.classList.toggle("is-active", qaState.mode === "hierarchy");
      document.getElementById("btnQaModeMicro")?.classList.toggle("is-active", qaState.mode === "microtopics");

      const sumEl = document.getElementById("qaScopeSummary");
      if (sumEl) sumEl.textContent = `${stats.totalQuestions.toLocaleString()} questions · ${stats.totalPapers} papers`;

      const insBanner = document.getElementById("qaInsufficientBanner");
      if (insBanner) insBanner.classList.toggle("hidden", !stats.insufficientScope);

      // Render left Subjects sidebar
      const sbEl = document.getElementById("qaSidebarSubjects");
      if (sbEl) {
        const items = [{ key: "all", label: "All subjects", cnt: stats.subjectCounts.all }];
        ["i", "ii", "iii", "iv", "v", "vi", "vii"].forEach(k => {
          items.push({ key: k, label: QA_SUBJECT_LABELS[k], cnt: stats.subjectCounts[k] || 0 });
        });
        sbEl.innerHTML = items.map(it => {
          const active = qaState.subject === it.key;
          return `<button type="button" data-qa-subj="${it.key}" class="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[12.5px] cursor-pointer transition ${active ? "bg-[#e7f0ed] text-[#1d2f30] font-bold" : "text-[#425856] hover:bg-[#f4f7f6] font-medium"}">
            <span class="truncate text-left">${esc(it.label)}</span>
            <span class="text-[11.5px] ${active ? "text-[#35554e] font-bold" : "text-[#7a8d8a]"}">${it.cnt.toLocaleString()}</span>
          </button>`;
        }).join("");
        sbEl.querySelectorAll("[data-qa-subj]").forEach(btn => {
          btn.addEventListener("click", () => {
            qaState.subject = btn.getAttribute("data-qa-subj");
            renderQuestionAnalyticsView();
          });
        });
      }

      const subjTitle = qaState.subject === "all" ? "All Subjects" : (QA_SUBJECT_LABELS[qaState.subject] || "Subject");
      const subjCount = qaState.subject === "all" ? stats.subjectCounts.all : (stats.subjectCounts[qaState.subject] || 0);
      document.getElementById("qaTableTitle").textContent = `${subjTitle} — Topic frequency`;
      document.getElementById("qaTableSubtitle").textContent = `${subjCount.toLocaleString()} questions · ${stats.totalPapers} eligible papers`;
      document.getElementById("qaSortNote").textContent = qaState.mode === "hierarchy"
        ? "Sort: most frequent first within topic"
        : "Sort: all microtopics ranked by frequency";

      const tbody = document.getElementById("qaTableBody");
      if (!tbody) return;

      const matchFreq = band => (qaState.freqFilter === "all" || band === qaState.freqFilter);

      if (qaState.mode === "hierarchy") {
        const topics = Object.values(stats.topicStats).filter(t => qaState.subject === "all" || t.subject === qaState.subject);
        topics.sort((a, b) => (b.pct - a.pct) || (b.qCount - a.qCount) || a.stdTopic.localeCompare(b.stdTopic));

        const rows = [];
        topics.forEach(t => {
          const matchingMicros = t.micros.filter(m => matchFreq(m.band));
          if (qaState.freqFilter !== "all" && !matchFreq(t.band) && !matchingMicros.length) return;
          const isOpen = qaState.expandedTopics.has(t.key) || qaState.expandedTopics.has(t.stdTopic) || qaState.freqFilter !== "all";
          const tMeta = QA_FREQ_META[t.band] || QA_FREQ_META.insufficient;
          const tPctHtml = t.band === "insufficient"
            ? `<span class="inline-flex items-center gap-1.5 text-[12px] font-semibold" style="color:var(--fq-color)"><span class="fq-dot"></span>Insuff. data</span>`
            : `<span class="inline-flex items-center gap-1.5 text-[12.5px] font-bold" style="color:var(--fq-color)"><span class="fq-dot"></span>${t.pct.toFixed(1)}%</span>`;

          rows.push(`<tr class="qa-topic-row ${tMeta.cls}" data-qa-toggle-topic="${esc(t.key)}">
            <td>
              <span class="inline-block w-4 text-[#5b716e] font-normal">${isOpen ? "▾" : "▸"}</span>
              <span>${esc(t.stdTopic)}</span>
              ${qaState.subject === "all" ? `<span class="ml-2 text-[10.5px] font-medium text-[#6f8380]">(${esc(QA_SUBJECT_LABELS[t.subject] || t.subject)})</span>` : ""}
            </td>
            <td class="font-bold">${t.qCount}</td>
            <td class="text-[#566a68] font-medium">${t.paperCount} / ${stats.totalPapers}</td>
            <td>${tPctHtml}</td>
            <td class="text-[#566a68] font-medium">${t.lastYear}</td>
            <td style="text-align:right;"><button type="button" class="qa-practise-btn" data-qa-prac-subj="${esc(t.subject)}" data-qa-prac-topic="${esc(t.stdTopic)}">Practise</button></td>
          </tr>`);

          if (isOpen) {
            const listToShow = qaState.freqFilter === "all" ? t.micros : matchingMicros;
            listToShow.forEach(mc => {
              const mMeta = QA_FREQ_META[mc.band] || QA_FREQ_META.insufficient;
              const mPctHtml = mc.band === "insufficient"
                ? `<span class="inline-flex items-center gap-1.5 text-[11.5px] font-semibold" style="color:var(--fq-color)"><span class="fq-dot"></span>Insuff. data</span>`
                : `<span class="inline-flex items-center gap-1.5 text-[12px] font-bold" style="color:var(--fq-color)"><span class="fq-dot"></span>${mc.pct.toFixed(1)}%</span>`;
              rows.push(`<tr class="qa-micro-row ${mMeta.cls}">
                <td><span class="qa-tree-elbow"></span><span class="text-[#2b4040]">${esc(mc.microtopic)}</span></td>
                <td class="font-semibold">${mc.qCount}</td>
                <td class="text-[#627673]">${mc.paperCount} / ${stats.totalPapers}</td>
                <td>${mPctHtml}</td>
                <td class="text-[#627673]">${mc.lastYear}</td>
                <td style="text-align:right;"><button type="button" class="qa-practise-btn" data-qa-prac-subj="${esc(mc.subject)}" data-qa-prac-micro="${esc(mc.microtopic)}">Practise</button></td>
              </tr>`);
            });
          }
        });
        tbody.innerHTML = rows.length ? rows.join("") : `<tr><td colspan="6" class="text-center py-8 text-[#6c807d]">No topics or microtopics match the selected filters.</td></tr>`;
      } else {
        const micros = Object.values(stats.microStats).filter(mc => (qaState.subject === "all" || mc.subject === qaState.subject) && matchFreq(mc.band));
        micros.sort((a, b) => (b.pct - a.pct) || (b.qCount - a.qCount) || a.microtopic.localeCompare(b.microtopic));
        tbody.innerHTML = micros.length ? micros.map(mc => {
          const mMeta = QA_FREQ_META[mc.band] || QA_FREQ_META.insufficient;
          const mPctHtml = mc.band === "insufficient"
            ? `<span class="inline-flex items-center gap-1.5 text-[11.5px] font-semibold" style="color:var(--fq-color)"><span class="fq-dot"></span>Insuff. data</span>`
            : `<span class="inline-flex items-center gap-1.5 text-[12px] font-bold" style="color:var(--fq-color)"><span class="fq-dot"></span>${mc.pct.toFixed(1)}%</span>`;
          return `<tr class="qa-micro-row ${mMeta.cls}">
            <td>
              <div class="font-semibold text-[#1d2f30]">${esc(mc.microtopic)}</div>
              <div class="text-[10.5px] text-[#738683]">${esc(QA_SUBJECT_LABELS[mc.subject] || mc.subject)} · ${esc(mc.stdTopic)}</div>
            </td>
            <td class="font-semibold">${mc.qCount}</td>
            <td class="text-[#627673]">${mc.paperCount} / ${stats.totalPapers}</td>
            <td>${mPctHtml}</td>
            <td class="text-[#627673]">${mc.lastYear}</td>
            <td style="text-align:right;"><button type="button" class="qa-practise-btn" data-qa-prac-subj="${esc(mc.subject)}" data-qa-prac-micro="${esc(mc.microtopic)}">Practise</button></td>
          </tr>`;
        }).join("") : `<tr><td colspan="6" class="text-center py-8 text-[#6c807d]">No microtopics match the selected filters.</td></tr>`;
      }

      tbody.querySelectorAll("[data-qa-toggle-topic]").forEach(tr => {
        tr.addEventListener("click", e => {
          if (e.target.closest("button")) return;
          const key = tr.getAttribute("data-qa-toggle-topic");
          if (qaState.expandedTopics.has(key)) qaState.expandedTopics.delete(key);
          else qaState.expandedTopics.add(key);
          renderQuestionAnalyticsView();
        });
      });

      tbody.querySelectorAll("[data-qa-prac-subj]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          const subj = btn.getAttribute("data-qa-prac-subj");
          const micro = btn.getAttribute("data-qa-prac-micro") || "";
          const stdTopic = btn.getAttribute("data-qa-prac-topic") || "";
          // Switch to Prelims Question Bank filtered to exact scope + topic/microtopic
          preQb = qaState.qb;
          const qbSel = document.getElementById("preQbSelect");
          if (qbSel) qbSel.value = qaState.qb;
          const exSel = document.getElementById("preFilterYear");
          if (exSel) exSel.value = qaState.examSource;
          const tSel = document.getElementById("preFilterTopic");
          if (tSel) tSel.value = subj;
          preSubtopic = micro || "all";
          const mSel = document.getElementById("preFilterMicrotopic");
          if (mSel) mSel.value = micro || "all";
          if (stdTopic && !micro) {
            const sInput = document.getElementById("preSearch");
            if (sInput) sInput.value = "";
            window._qaActiveStdTopicFilter = stdTopic;
          } else {
            window._qaActiveStdTopicFilter = "";
          }
          prePage = 1;
          switchView("prelims");
        });
      });
    }

    // Hook Frequency Filter & Sort into existing getPrelimsFilteredSet
    const _origGetPrelimsFilteredSet = typeof getPrelimsFilteredSet === "function" ? getPrelimsFilteredSet : null;
    if (_origGetPrelimsFilteredSet) {
      getPrelimsFilteredSet = function() {
        let list = _origGetPrelimsFilteredSet.apply(this, arguments);
        // Handle all_qb properly
        const qbVal = document.getElementById("preQbSelect")?.value || "all_qb";
        if (qbVal === "all_qb" && window._qaActiveStdTopicFilter) {
          // stdTopic filter only
        }
        if (window._qaActiveStdTopicFilter) {
          list = list.filter(m => m.stdTopic === window._qaActiveStdTopicFilter);
        }
        const fFreq = document.getElementById("preFilterFrequency")?.value || "all";
        const fSort = document.getElementById("preSortBy")?.value || "default";
        if (fFreq !== "all" || fSort !== "default") {
          const stats = computeFrequencyStats(getActivePrelimsFreqScope());
          if (fFreq !== "all") {
            list = list.filter(m => getQuestionFreqStat(m, stats).band === fFreq);
          }
          if (fSort === "freq_desc") {
            list = list.slice().sort((a, b) => {
              const fa = getQuestionFreqStat(a, stats), fb = getQuestionFreqStat(b, stats);
              return (fb.pct - fa.pct) || (fb.qCount - fa.qCount);
            });
          } else if (fSort === "freq_asc") {
            list = list.slice().sort((a, b) => {
              const fa = getQuestionFreqStat(a, stats), fb = getQuestionFreqStat(b, stats);
              return (fa.pct - fb.pct) || (fa.qCount - fb.qCount);
            });
          }
        }
        return list;
      };
    }

    // Wire Question Analytics controls
    document.getElementById("btnOpenQuestionAnalytics")?.addEventListener("click", () => {
      const qbSel = document.getElementById("preQbSelect");
      if (qbSel && (qbSel.value === "all_qb" || qbSel.value === "apsc_qb" || qbSel.value === "upsc_qb")) {
        qaState.qb = qbSel.value;
      }
      switchView("question-analytics");
    });
    document.getElementById("btnBackToQuestionBank")?.addEventListener("click", () => {
      switchView("prelims");
    });
    document.getElementById("qaQbSelect")?.addEventListener("change", e => { qaState.qb = e.target.value; renderQuestionAnalyticsView(); });
    document.getElementById("qaExamSource")?.addEventListener("change", e => { qaState.examSource = e.target.value; renderQuestionAnalyticsView(); });
    document.getElementById("qaYearRange")?.addEventListener("change", e => { qaState.yearRange = e.target.value; renderQuestionAnalyticsView(); });
    document.getElementById("qaFreqFilter")?.addEventListener("change", e => { qaState.freqFilter = e.target.value; renderQuestionAnalyticsView(); });
    document.getElementById("btnQaModeHierarchy")?.addEventListener("click", () => { qaState.mode = "hierarchy"; renderQuestionAnalyticsView(); });
    document.getElementById("btnQaModeMicro")?.addEventListener("click", () => { qaState.mode = "microtopics"; renderQuestionAnalyticsView(); });

    // Wire new Filters drawer controls
    document.getElementById("preFilterFrequency")?.addEventListener("change", () => { prePage = 1; renderPrelimsView(); });
    document.getElementById("preSortBy")?.addEventListener("change", () => { prePage = 1; renderPrelimsView(); });
    document.getElementById("btnPreClear")?.addEventListener("click", () => {
      window._qaActiveStdTopicFilter = "";
      const f = document.getElementById("preFilterFrequency"); if (f) f.value = "all";
      const s = document.getElementById("preSortBy"); if (s) s.value = "default";
    });

  
    /* ==================== STUDY MATERIAL MODULE (SEPARATE 210-MCQ BANK) ==================== */
    const SM_STORAGE_KEY = "apsc_study_material_ah_v1";

    const smById = {};
    STUDY_MATERIAL_AH_210.forEach(q => { smById[q.id] = q; });

    function smLoadState() {
      try {
        const raw = localStorage.getItem(SM_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        return {
          attempts: parsed.attempts || {},     // id -> { picked, correct, skipped, ts }
          revised: parsed.revised || {},       // id -> true
          bookmarks: parsed.bookmarks || {},   // id -> true
          recallDue: parsed.recallDue || {},   // id -> true
        };
      } catch (e) {
        return { attempts: {}, revised: {}, bookmarks: {}, recallDue: {} };
      }
    }

    let smProgress = smLoadState();
    function smSaveState() {
      try { localStorage.setItem(SM_STORAGE_KEY, JSON.stringify(smProgress)); } catch (e) {}
    }

    let smUI = {
      subView: "hub",        // "hub" | "explorer" | "practice"
      activeChapter: 5,      // default to Ch V matching mockup 03
      expandedTopic: "Paik & Khel Systems",
      sessionIds: [],
      sessionIdx: 0,
      sessionTitle: "",
      sessionSubtitle: "",
      pendingPick: null,
      showRecall: false,
    };

    function smEsc(s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
    }

    function smShowSubView(sv) {
      smUI.subView = sv;
      document.getElementById("smHubView").classList.toggle("hidden", sv !== "hub");
      document.getElementById("smExplorerView").classList.toggle("hidden", sv !== "explorer");
      document.getElementById("smPracticeView").classList.toggle("hidden", sv !== "practice");
      smRenderCurrent();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function smOpenSubject(subj) {
      if (subj === "assam-history") smShowSubView("explorer");
    }

    function smRenderCurrent() {
      if (smUI.subView === "hub") smRenderHub();
      else if (smUI.subView === "explorer") smRenderExplorer();
      else if (smUI.subView === "practice") smRenderPractice();
    }

    function smRenderHub() {
      const total = STUDY_MATERIAL_AH_210.length;
      const att = STUDY_MATERIAL_AH_210.filter(q => smProgress.attempts[q.id] && !smProgress.attempts[q.id].skipped).length;
      const rev = STUDY_MATERIAL_AH_210.filter(q => smProgress.revised[q.id]).length;
      const recallCnt = STUDY_MATERIAL_AH_210.filter(q => smProgress.recallDue[q.id]).length;
      const attPct = total ? Math.round((att / total) * 100) : 0;
      const revPct = total ? Math.round((rev / total) * 100) : 0;
      const tbody = document.getElementById("smHubProgressBody");
      if (!tbody) return;
      tbody.innerHTML = `
        <tr>
          <td class="py-3 pr-4 font-semibold text-[#1d2f30]">Assam History</td>
          <td class="py-3 pr-4"><div class="flex items-center gap-2.5"><div class="sm-progress-track w-28"><div class="sm-progress-fill" style="width:${attPct}%"></div></div><span class="text-[12px] font-bold text-[#1d2f30]">${attPct}%</span></div></td>
          <td class="py-3 pr-4"><div class="flex items-center gap-2.5"><div class="sm-progress-track w-28"><div class="sm-progress-fill" style="width:${revPct}%"></div></div><span class="text-[12px] font-bold text-[#1d2f30]">${revPct}%</span></div></td>
          <td class="py-3 text-[12.5px] font-medium text-[#607371]">${recallCnt} question${recallCnt === 1 ? "" : "s"}</td>
        </tr>`;
    }

    function smGetFilteredQuestions(ids) {
      const q = (document.getElementById("smSearchInput")?.value || "").trim().toLowerCase();
      const df = document.getElementById("smFilterDiff")?.value || "all";
      const st = document.getElementById("smFilterStatus")?.value || "all";
      const lv = document.getElementById("smFilterLevel")?.value || "all";
      return ids.map(id => smById[id]).filter(item => {
        if (!item) return false;
        if (df !== "all" && item.difficulty !== df) return false;
        if (lv !== "all" && item.exam_level !== lv) return false;
        if (st === "unattempted" && smProgress.attempts[item.id] && !smProgress.attempts[item.id].skipped) return false;
        if (st === "incorrect" && !smProgress.recallDue[item.id]) return false;
        if (st === "bookmarked" && !smProgress.bookmarks[item.id]) return false;
        if (st === "revised" && !smProgress.revised[item.id]) return false;
        if (q) {
          const hay = (item.topic + " " + item.microtopic + " " + item.stem + " " + item.chapter_title).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function smSelectChapter(chNum) {
      smUI.activeChapter = chNum;
      const ch = STUDY_MATERIAL_AH_TAX.find(c => c.chapter_num === chNum);
      smUI.expandedTopic = ch && ch.topics.length ? ch.topics[0].name : null;
      smRenderExplorer();
    }

    function smToggleTopic(tName) {
      smUI.expandedTopic = (smUI.expandedTopic === tName) ? null : tName;
      smRenderExplorer();
    }

    function smRenderExplorer() {
      const chListEl = document.getElementById("smChapterList");
      if (chListEl) {
        chListEl.innerHTML = STUDY_MATERIAL_AH_TAX.map(c => {
          const isAct = c.chapter_num === smUI.activeChapter;
          return `<div onclick="smSelectChapter(${c.chapter_num})" class="sm-ch-item ${isAct ? "active" : ""} flex items-center justify-between gap-2.5">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="sm-ch-badge">${smEsc(c.chapter_roman)}</span>
              <div class="min-w-0">
                <div class="text-[13px] font-bold text-[#1d2f30] truncate">${smEsc(c.title)}</div>
                <div class="text-[11px] text-[#607371] truncate">${smEsc(c.subtitle)}</div>
              </div>
            </div>
            <span class="text-[12.5px] font-bold text-[#1d2f30] shrink-0">${c.count}${isAct ? " &rarr;" : ""}</span>
          </div>`;
        }).join("");
      }

      const ch = STUDY_MATERIAL_AH_TAX.find(c => c.chapter_num === smUI.activeChapter) || STUDY_MATERIAL_AH_TAX[0];
      document.getElementById("smActiveChTitle").textContent = `Chapter ${ch.chapter_roman} — ${ch.title}`;
      document.getElementById("smActiveChCount").textContent = `${ch.count} MCQs`;

      const chQs = STUDY_MATERIAL_AH_210.filter(x => x.chapter_num === ch.chapter_num);
      const chAtt = chQs.filter(x => smProgress.attempts[x.id] && !smProgress.attempts[x.id].skipped).length;
      const chRev = chQs.filter(x => smProgress.revised[x.id]).length;
      document.getElementById("smChProgressText").textContent = `Attempted ${chAtt} / ${chQs.length} · Revised ${chRev} / ${chQs.length}`;
      document.getElementById("smChProgressFill").style.width = `${chQs.length ? Math.round((chAtt / chQs.length) * 100) : 0}%`;

      const accEl = document.getElementById("smTopicAccordions");
      if (!accEl) return;
      accEl.innerHTML = ch.topics.map(tp => {
        const isOpen = smUI.expandedTopic === tp.name;
        const microPreview = tp.microtopics.map(m => m.name).join(" · ");
        const microRows = tp.microtopics.map(m => {
          const filtered = smGetFilteredQuestions(m.ids);
          const safeName = smEsc(m.name).replace(/'/g, "&#39;");
          const safeTopic = smEsc(tp.name).replace(/'/g, "&#39;");
          const isHigh = filtered.length > 0;
          return `<div class="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg ${isHigh ? "bg-white border border-[#d9e2e0]" : "bg-[#f5f8f7] border border-transparent opacity-60"}">
            <span class="text-[13px] font-semibold text-[#1d2f30]">${smEsc(m.name)}</span>
            <div class="flex items-center gap-3 shrink-0">
              <span class="text-[12px] text-[#607371]">${filtered.length} question${filtered.length === 1 ? "" : "s"}</span>
              <button type="button" ${filtered.length ? "" : "disabled"} onclick='smStartPractice(${JSON.stringify(filtered.map(x=>x.id))}, ${JSON.stringify(tp.name)}, ${JSON.stringify(m.name)})' class="sm-btn-primary text-[12px] px-3 py-1 disabled:opacity-40">Practise &rarr;</button>
            </div>
          </div>`;
        }).join("");

        return `<div class="rounded-xl border ${isOpen ? "border-[#b8cbc7] bg-[#f1f6f5]" : "border-[#e1e8e7] bg-white"} overflow-hidden">
          <button type="button" onclick='smToggleTopic(${JSON.stringify(tp.name)})' class="w-full text-left px-4 py-3 flex items-center justify-between gap-2 cursor-pointer">
            <div class="min-w-0">
              <div class="text-[14px] font-bold text-[#1d2f30]">${isOpen ? "▾" : "▸"} ${smEsc(tp.name)}</div>
              ${isOpen ? "" : `<div class="text-[11.5px] text-[#607371] truncate mt-0.5">${smEsc(microPreview)}</div>`}
            </div>
            <span class="text-[12.5px] font-bold text-[#476561] shrink-0">${tp.count} MCQs ${isOpen ? "" : "&rarr;"}</span>
          </button>
          ${isOpen ? `<div class="px-3 pb-3 space-y-2">${microRows}</div>` : ""}
        </div>`;
      }).join("");
    }

    function smStartFilteredPractice() {
      const ch = STUDY_MATERIAL_AH_TAX.find(c => c.chapter_num === smUI.activeChapter);
      const ids = STUDY_MATERIAL_AH_210.filter(x => x.chapter_num === ch.chapter_num).map(x => x.id);
      const filtered = smGetFilteredQuestions(ids);
      if (!filtered.length) { alert("No questions match the current filters."); return; }
      smStartPractice(filtered.map(x => x.id), `Chapter ${ch.chapter_roman} — ${ch.title}`, `${filtered.length} filtered questions`);
    }

    function smStartPractice(ids, title, subtitle) {
      if (!ids || !ids.length) return;
      smUI.sessionIds = ids.slice();
      smUI.sessionIdx = 0;
      smUI.sessionTitle = title || "Assam History";
      smUI.sessionSubtitle = subtitle || "";
      smUI.pendingPick = null;
      const firstId = smUI.sessionIds[0];
      const prev = smProgress.attempts[firstId];
      smUI.showRecall = Boolean(prev && !prev.skipped && !prev.correct);
      smShowSubView("practice");
    }

    function smJumpToIdx(idx) {
      if (idx < 0 || idx >= smUI.sessionIds.length) return;
      smUI.sessionIdx = idx;
      smUI.pendingPick = null;
      const qid = smUI.sessionIds[idx];
      const prev = smProgress.attempts[qid];
      smUI.showRecall = Boolean(prev && !prev.skipped && !prev.correct);
      smRenderPractice();
    }

    function smPickOption(letter) {
      const qid = smUI.sessionIds[smUI.sessionIdx];
      const prev = smProgress.attempts[qid];
      if (prev && !prev.skipped) return; // already submitted
      smUI.pendingPick = letter;
      smRenderPractice();
    }

    function smSubmitAnswer() {
      const qid = smUI.sessionIds[smUI.sessionIdx];
      if (!smUI.pendingPick) { alert("Select an option (A–D) first."); return; }
      const item = smById[qid];
      const isCorrect = smUI.pendingPick === item.answer;
      smProgress.attempts[qid] = { picked: smUI.pendingPick, correct: isCorrect, skipped: false, ts: Date.now() };
      if (isCorrect) {
        delete smProgress.recallDue[qid];
        smUI.showRecall = false;
      } else {
        smProgress.recallDue[qid] = true;
        smUI.showRecall = true; // Automatically opens Recall Reading on wrong answer!
      }
      smUI.pendingPick = null;
      smSaveState();
      smRenderPractice();
    }

    function smSkipQuestion() {
      const qid = smUI.sessionIds[smUI.sessionIdx];
      if (!smProgress.attempts[qid]) {
        smProgress.attempts[qid] = { picked: null, correct: false, skipped: true, ts: Date.now() };
        smSaveState();
      }
      if (smUI.sessionIdx + 1 < smUI.sessionIds.length) smJumpToIdx(smUI.sessionIdx + 1);
      else smRenderPractice();
    }

    function smToggleBookmark(qid) {
      if (smProgress.bookmarks[qid]) delete smProgress.bookmarks[qid];
      else smProgress.bookmarks[qid] = true;
      smSaveState();
      smRenderPractice();
    }

    function smToggleRecall(flag) {
      smUI.showRecall = flag;
      smRenderPractice();
    }

    function smMarkRevised(qid) {
      smProgress.revised[qid] = true;
      delete smProgress.recallDue[qid];
      smSaveState();
      smRenderPractice();
    }

    function smPractiseRelated(relId) {
      const rel = smById[relId];
      if (!rel) return;
      if (!smUI.sessionIds.includes(relId)) {
        smUI.sessionIds.push(relId);
      }
      smJumpToIdx(smUI.sessionIds.indexOf(relId));
    }

    function smOpenSourceModal(qid) {
      const item = smById[qid];
      if (!item) return;
      document.getElementById("smSrcModalTitle").textContent = item.source.book;
      document.getElementById("smSrcModalMeta").textContent = `Chapter ${item.source.chapter}: ${item.source.chapter_title} · Printed p. ${item.source.printed_page} · PDF p. ${item.source.pdf_page}`;
      document.getElementById("smSrcModalExcerpt").textContent = item.source.excerpt;
      document.getElementById("smSrcModalAudit").innerHTML = `<strong>Audit status (${smEsc(item.audit_status)}):</strong> ${smEsc(item.audit_note)}`;
      document.getElementById("smSourceModal").classList.remove("hidden");
    }

    function smCloseSourceModal() {
      document.getElementById("smSourceModal").classList.add("hidden");
    }

    function smRenderTable(tbl) {
      if (!tbl || !tbl.rows || !tbl.rows.length) return "";
      return `<table class="sm-table mt-3">
        <thead><tr>${tbl.headers.map(h => `<th>${smEsc(h)}</th>`).join("")}</tr></thead>
        <tbody>${tbl.rows.map(r => `<tr>${r.map((cell, ci) => `<td class="${ci === 0 ? "font-medium" : ""}">${smEsc(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>`;
    }

    function smRenderPractice() {
      const ids = smUI.sessionIds;
      const idx = smUI.sessionIdx;
      const item = smById[ids[idx]];
      if (!item) return;
      const att = smProgress.attempts[item.id];
      const submitted = Boolean(att && !att.skipped);
      const isBm = Boolean(smProgress.bookmarks[item.id]);
      const diffCls = item.difficulty === "L1" ? "sm-pill-l1" : (item.difficulty === "L3" ? "sm-pill-l3" : "sm-pill-l2");

      document.getElementById("smPracCrumbCh").textContent = `Chapter ${item.chapter_roman}`;
      document.getElementById("smPracTopicTitle").textContent = item.topic;
      document.getElementById("smPracMicroSub").textContent = `${item.microtopic} · ${ids.length} question${ids.length === 1 ? "" : "s"}`;
      document.getElementById("smPracTopBar").style.width = `${Math.round(((idx + 1) / ids.length) * 100)}%`;

      const statusBanner = submitted
        ? (att.correct
            ? `<div class="flex items-center justify-between px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[12.5px] font-bold"><span>Correct answer</span><span class="font-medium text-emerald-700">Key verified (${item.answer})</span></div>`
            : `<div class="flex items-center justify-between px-3.5 py-2 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-[12.5px] font-bold"><span>Incorrect answer</span><span class="font-semibold text-rose-700">Saved to Recall Due</span></div>`)
        : "";

      const optsHtml = ["A", "B", "C", "D"].map(L => {
        let cls = "sm-opt";
        let tag = "";
        if (submitted) {
          if (L === item.answer) { cls += " sm-correct"; tag = '<span class="text-[11px] font-bold text-emerald-700 shrink-0">Correct answer</span>'; }
          else if (L === att.picked) { cls += " sm-wrong"; tag = '<span class="text-[11px] font-bold text-rose-700 shrink-0">Your answer</span>'; }
        } else if (smUI.pendingPick === L) {
          cls += " sm-selected"; tag = '<span class="text-[11px] font-bold text-[#476561] shrink-0">Selected</span>';
        }
        return `<button type="button" ${submitted ? "disabled" : ""} onclick="smPickOption('${L}')" class="${cls}">
          <span class="text-[13.5px] text-[#1d2f30]"><strong class="mr-2">${L}.</strong>${qFormatOption(item.options[L])}</span>${tag}
        </button>`;
      }).join("");

      const auditBanner = item.audit_status === "flagged"
        ? `<div class="text-[11.5px] bg-amber-50 border border-amber-200 text-amber-900 rounded-lg px-3 py-2"><strong>Editorial note:</strong> ${smEsc(item.audit_note)}</div>`
        : "";

      document.getElementById("smQuestionCard").innerHTML = `
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="text-[13.5px] font-bold text-[#1d2f30]">Question ${idx + 1} of ${ids.length}</div>
            <div class="text-[11.5px] text-[#607371]">Chapter ${item.chapter_roman} &middot; PDF Q.${item.pdf_qno} &middot; ${smEsc(item.qtype)}</div>
          </div>
          <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${diffCls}">${smEsc(item.difficulty_label)}</span>
        </div>
        ${statusBanner}
        ${auditBanner}
        <div class="text-[15.5px] font-bold text-[#1d2f30] leading-snug">
          ${formatPreStem(item)}
          ${smRenderTable(item.match_table)}
        </div>
        <div class="space-y-2.5 pt-1">${optsHtml}</div>
        ${submitted && !att.correct ? `<div class="text-[12.5px] text-[#607371]">Your error: ${smEsc(item.recall.error_hint)}</div>` : ""}
        <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#e8efee]">
          <div class="flex items-center gap-2">
            <button type="button" onclick="smToggleBookmark('${item.id}')" class="sm-btn-secondary text-[12px] px-3 py-1.5">${isBm ? "★ Bookmarked" : "☆ Bookmark"}</button>
            ${submitted ? `<button type="button" onclick="smToggleRecall(true)" class="sm-btn-secondary text-[12px] px-3 py-1.5">Re-read microtopic</button>` : ""}
          </div>
          <div class="flex items-center gap-2">
            ${!submitted
              ? `<button type="button" onclick="smSkipQuestion()" class="sm-btn-secondary text-[12.5px] px-4 py-1.5">Skip</button>
                 <button type="button" onclick="smSubmitAnswer()" class="sm-btn-primary text-[12.5px] px-4 py-1.5">Submit answer &rarr;</button>`
              : (idx + 1 < ids.length
                  ? `<button type="button" onclick="smJumpToIdx(${idx + 1})" class="sm-btn-primary text-[12.5px] px-4 py-1.5">Next question &rarr;</button>`
                  : `<button type="button" onclick="smShowSubView('explorer')" class="sm-btn-primary text-[12.5px] px-4 py-1.5">Finish &amp; return &rarr;</button>`)}
          </div>
        </div>`;

      // Right Panel: Automatic Recall Reading OR Microtopic Progress
      const rightEl = document.getElementById("smRightPanel");
      if (smUI.showRecall && submitted) {
        const rel = item.related_id ? smById[item.related_id] : null;
        rightEl.innerHTML = `
          <div class="sm-card overflow-hidden border-[#b8cbc7]">
            <div class="px-5 py-3 bg-[#e7efed] border-b border-[#c9dad6] flex items-center justify-between">
              <span class="text-[14px] font-bold text-[#1d2f30]">Recall Reading</span>
              <button type="button" onclick="smToggleRecall(false)" class="text-[#476561] hover:text-[#1d2f30] text-lg font-bold px-1 cursor-pointer">&times;</button>
            </div>
            <div class="p-5 space-y-3.5">
              <div>
                <h3 class="text-[17px] font-bold text-[#1d2f30]">${smEsc(item.recall.title)}</h3>
                <p class="text-[11.5px] text-[#607371] mt-0.5">Topic: ${smEsc(item.topic)} &middot; Chapter ${item.chapter_roman}</p>
              </div>
              <p class="text-[13px] text-[#283c3b] leading-relaxed">${smEsc(item.recall.summary)}</p>
              ${smRenderTable(item.recall.table)}
              <div class="text-[12.5px] text-[#1d2f30] bg-[#f4f8f7] border border-[#dce6e4] rounded-lg px-3 py-2">
                <strong>Remember:</strong> ${smEsc(item.recall.remember)}
              </div>
              <div class="pt-3 border-t border-[#e8efee] flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-[12.5px] font-bold text-[#1d2f30]">Source: ${smEsc(item.source.book)}</div>
                  <div class="text-[11.5px] text-[#607371] mt-0.5">&ldquo;${smEsc(item.source.chapter_title)}&rdquo; &middot; Printed p. ${item.source.printed_page} &middot; PDF p. ${item.source.pdf_page}</div>
                </div>
                <button type="button" onclick="smOpenSourceModal('${item.id}')" class="sm-btn-secondary text-[11.5px] px-2.5 py-1.5 shrink-0">Open source &#8599;</button>
              </div>
              ${rel ? `<div class="text-[12px] text-[#607371] pt-1"><strong>Related question:</strong> ${smEsc(rel.stem.slice(0, 95))}${rel.stem.length > 95 ? "..." : ""}</div>` : ""}
              <div class="flex flex-wrap items-center gap-2 pt-2">
                <button type="button" onclick="smMarkRevised('${item.id}')" class="sm-btn-secondary text-[12px] px-3.5 py-2 flex-1">${smProgress.revised[item.id] ? "✓ Marked re-read" : "Mark as re-read"}</button>
                ${rel ? `<button type="button" onclick="smPractiseRelated('${rel.id}')" class="sm-btn-primary text-[12px] px-3.5 py-2 flex-1">Practise related &rarr;</button>` : ""}
              </div>
            </div>
          </div>`;
      } else {
        const cCnt = ids.filter(id => smProgress.attempts[id]?.correct).length;
        const wCnt = ids.filter(id => smProgress.attempts[id] && !smProgress.attempts[id].skipped && !smProgress.attempts[id].correct).length;
        const aCnt = cCnt + wCnt;
        const tiles = ids.map((id, i) => {
          const a = smProgress.attempts[id];
          let cls = "sm-nav-tile";
          if (i === idx) cls += " current";
          else if (a && !a.skipped) cls += a.correct ? " ok" : " bad";
          else if (a && a.skipped) cls += " skip";
          return `<button type="button" onclick="smJumpToIdx(${i})" class="${cls}">${i + 1}</button>`;
        }).join("");
        rightEl.innerHTML = `
          <div class="sm-card p-5 space-y-3">
            <div>
              <h3 class="text-[15px] font-bold text-[#1d2f30]">Microtopic Progress</h3>
              <p class="text-[12.5px] font-semibold text-[#36504d] mt-0.5">${smEsc(item.microtopic)}</p>
              <p class="text-[11.5px] text-[#607371]">${aCnt} of ${ids.length} attempted</p>
            </div>
            <div class="flex flex-wrap gap-1.5">${tiles}</div>
            <div class="pt-2 border-t border-[#e8efee] space-y-1 text-[12.5px]">
              <div class="flex justify-between"><span class="text-[#607371]">Correct</span><strong class="text-emerald-700">${cCnt}</strong></div>
              <div class="flex justify-between"><span class="text-[#607371]">Incorrect</span><strong class="text-rose-700">${wCnt}</strong></div>
            </div>
          </div>
          <div class="sm-card p-5">
            <h3 class="text-[14px] font-bold text-[#1d2f30]">Source &amp; recall</h3>
            <p class="text-[12.5px] text-[#607371] mt-1 leading-relaxed">After submission, an incorrect answer opens the corresponding E. A. Gait (1906) recall reading automatically.</p>
            ${submitted ? `<button type="button" onclick="smToggleRecall(true)" class="sm-btn-secondary text-[12px] px-3 py-1.5 mt-3">Open Recall Reading</button>` : ""}
          </div>`;
      }
    }


    // Ensure Study Material Hub progress table renders immediately on page load
    try {
      if (typeof smRenderHub === "function") smRenderHub();
    } catch (e) { console.error("Study Material init error:", e); }
    window.smOpenSubject = smOpenSubject;
    window.smShowSubView = smShowSubView;

    // Initial startup after ALL modules (_freqCache, smUI, smProgress, listeners) are initialized
    try {
      if (typeof initSharedNavigation === "function") initSharedNavigation();
      if (typeof updateDashboardPerfCards === "function") updateDashboardPerfCards();
      switchView("dashboard");
    } catch (e) { console.error("Initial dashboard render error:", e); }
