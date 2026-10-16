const translations = {
  en: {
    position: "Associate Researcher",
    institution: "Institute of Software, Chinese Academy of Sciences",
    navAbout: "About & Research", navRecruitment: "Join & Connect", navPublications: "Publications",
    introLabel: "ABOUT / RESEARCH",
    roleLine: "Associate Researcher @ ISCAS", headline: "Building trust in intelligent software.",
    aboutText: "I am an Associate Researcher at the Institute of Software, Chinese Academy of Sciences. My research explores how to test intelligent agents, assure software quality, and understand AI behavior.",
    recruitmentLabel: "JOIN & CONNECT", recruitmentTitle: "Let's build more reliable AI.",
    recruitmentText: "Our group welcomes PhD and master's students, as well as research interns, year-round. If you're interested in agent testing, software quality, or AI interpretability, email me a brief introduction and CV.",
    recruitmentEmail: "Email me", recruitmentPapers: "Browse publications",
    publicationsLabel: "PUBLICATIONS", publicationsTitle: "Publications",
    publicationsLead: "Peer-reviewed journal and conference papers, grouped by year. * marks co-first or corresponding authorship.",
    atlasTitle: "RESEARCH ATLAS", atlasSubtitle: "Explore the work by year, research direction, and publication type.",
    atlasFilter: "SHOW", atlasAll: "All papers", atlasTypeLabel: "Publication type", topicOther: "Other research",
    atlasHint: "Select a year or direction to filter. Select a paper to find it below.", atlasReset: "Reset filters",
    atlasPreview: "PAPER PREVIEW", atlasPreviewDefault: "Explore the map to discover a paper.", atlasAxes: "DIRECTION / YEAR", atlasScrollLabel: "Research atlas; scroll horizontally if needed",
    topicAgentTesting: "Agent testing", topicAgentExplainability: "Agent explainability",
    topicSoftwareQuality: "Software quality", topicRequirementsFeedback: "Requirements & feedback",
    searchLabel: "Search publications", searchPlaceholder: "Search title, author, venue…",
    noResults: "No publications match your search.", pubCount: "papers", yearCount: "papers",
    journal: "Journal", conference: "Conference",
    oralPresentation: "Oral presentation",
    lastUpdated: "Last updated", backToTop: "Back to top ↑"
  },
  zh: {
    position: "副研究员",
    institution: "中国科学院软件研究所",
    navAbout: "关于与研究", navRecruitment: "招生与联系", navPublications: "论文发表",
    introLabel: "关于 / 研究",
    roleLine: "副研究员 @ 中国科学院软件研究所", headline: "让智能软件更值得信赖。",
    aboutText: "我现任中国科学院软件研究所副研究员，研究智能体测试、软件质量保障与人工智能可解释性，关注如何发现智能系统的失效、理解其原因，并提升其可靠性。",
    recruitmentLabel: "招生与联系", recruitmentTitle: "一起研究可靠的智能系统。",
    recruitmentText: "课题组常年招收博士生、硕士生和科研实习生。欢迎对智能体测试、软件质量保障和人工智能可解释性感兴趣的同学附简要介绍和简历邮件联系。",
    recruitmentEmail: "邮件联系", recruitmentPapers: "浏览论文",
    publicationsLabel: "论文发表", publicationsTitle: "论文发表",
    publicationsLead: "按年份排列的同行评审期刊与会议论文。* 表示共同一作或通讯作者。",
    atlasTitle: "研究图谱", atlasSubtitle: "按年份、研究方向和论文类型探索研究成果。",
    atlasFilter: "筛选", atlasAll: "全部论文", atlasTypeLabel: "论文类型", topicOther: "其他研究",
    atlasHint: "点击年份或方向筛选；点击论文点位可定位到下方条目。", atlasReset: "重置筛选",
    atlasPreview: "论文预览", atlasPreviewDefault: "探索图谱，发现一篇论文。", atlasAxes: "方向 / 年份", atlasScrollLabel: "研究图谱；需要时可横向滚动",
    topicAgentTesting: "智能体测试", topicAgentExplainability: "智能体可解释性",
    topicSoftwareQuality: "软件质量", topicRequirementsFeedback: "需求与用户反馈",
    searchLabel: "搜索论文", searchPlaceholder: "搜索标题、作者或发表场所…",
    noResults: "没有找到符合条件的论文。", pubCount: "篇论文", yearCount: "篇",
    journal: "期刊", conference: "会议",
    oralPresentation: "口头报告（Oral）",
    lastUpdated: "最后更新", backToTop: "返回顶部 ↑"
  }
};

let pubs = Array.isArray(window.PUBLICATIONS) ? window.PUBLICATIONS : [];
let language = localStorage.getItem("yawen-language") === "zh" ? "zh" : "en";
let selectedYear = null;
let selectedType = "all";
let selectedTopic = null;
let previewPaperKey = null;
const topicLabels = {
  agent_testing: "topicAgentTesting",
  agent_explainability: "topicAgentExplainability",
  software_quality: "topicSoftwareQuality",
  requirements_feedback: "topicRequirementsFeedback",
  other: "topicOther"
};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function authorHTML(authors) {
  return escapeHTML(authors).replace(/Yawen Wang|王亚文/g, name => "<strong>" + name + "</strong>");
}

function awardHTML(award) {
  if (!award) return "";
  const name = language === "zh" ? award.nameZh : award.nameEn;
  return `<span class="publication-award"><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="8" r="5"/><path d="m8.5 12-2 9 5.5-2.5 5.5 2.5-2-9"/></svg><span>${escapeHTML(award.venue)} · ${escapeHTML(name)}</span></span>`;
}

function presentationHTML(presentation) {
  if (!presentation || presentation.format !== "oral") return "";
  return `<span class="publication-presentation"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 10a6 6 0 0 0 12 0M12 16v5m-4 0h8"/></svg><span>${escapeHTML(presentation.venue)} · ${translations[language].oralPresentation}</span></span>`;
}

function topicName(topic) {
  return translations[language][topicLabels[topic]] || topic;
}

function paperTypeIcon(type) {
  return type === "journal"
    ? '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 6c-2.6-1.7-5.4-2-9-1v14c3.6-1 6.4-.7 9 1 2.6-1.7 5.4-2 9-1V5c-3.6-1-6.4-.7-9 1ZM12 6v14"/></svg>'
    : '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 9h10M7 12h7"/></svg>';
}

function setAtlasPreview(pub) {
  const detail = document.getElementById("atlas-detail");
  if (!pub) {
    detail.innerHTML = `<span class="atlas-detail-kicker">${translations[language].atlasPreview}</span><strong>${translations[language].atlasPreviewDefault}</strong>`;
    return;
  }
  previewPaperKey = pub.key;
  detail.innerHTML = `<span class="atlas-detail-kicker">${escapeHTML(pub.year)} · ${escapeHTML(topicName(pub.topic))}</span>
    <strong>${escapeHTML(pub.title)}</strong>
    <span class="atlas-detail-meta">${escapeHTML(pub.shortVenue)}</span>`;
}

function highlightAtlas(pub) {
  const grid = document.getElementById("atlas-grid");
  grid.querySelectorAll(".is-linked, .is-current").forEach(node => node.classList.remove("is-linked", "is-current"));
  if (!pub) return;
  grid.querySelectorAll(`.atlas-cell[data-year="${pub.year}"], .atlas-year[data-year="${pub.year}"], .atlas-topic[data-topic="${pub.topic}"]`)
    .forEach(node => node.classList.add("is-linked"));
  grid.querySelector(`.atlas-cell[data-year="${pub.year}"][data-topic="${pub.topic}"]`)?.classList.add("is-current");
}

function renderPublicationAtlas(matches) {
  const years = [...new Set(pubs.map(pub => Number(pub.year)))].sort((a, b) => b - a);
  const topics = Object.keys(topicLabels).filter(topic => pubs.some(pub => pub.topic === topic));
  const visibleKeys = new Set(matches.map(pub => pub.key));
  const grid = document.getElementById("atlas-grid");
  grid.style.setProperty("--year-count", years.length);
  grid.innerHTML = `<div class="atlas-row atlas-axis"><span class="atlas-axis-label">${translations[language].atlasAxes}</span>
    ${years.map(year => `<button type="button" data-year="${year}" aria-pressed="${selectedYear === year}" class="atlas-year${selectedYear === year ? " active" : ""}"><strong>${year}</strong><small>${pubs.filter(pub => Number(pub.year) === year).length}</small></button>`).join("")}</div>
    ${topics.map(topic => `<div class="atlas-row atlas-lane"><button type="button" data-topic="${topic}" aria-pressed="${selectedTopic === topic}" class="atlas-topic${selectedTopic === topic ? " active" : ""}"><span>${escapeHTML(topicName(topic))}</span><small>${pubs.filter(pub => pub.topic === topic).length}</small></button>
      ${years.map(year => `<div class="atlas-cell" data-year="${year}" data-topic="${topic}">${pubs.filter(pub => pub.topic === topic && Number(pub.year) === year).map((pub, index) => {
        const dimmed = visibleKeys.has(pub.key) ? "" : " dimmed";
        const label = `${pub.title}, ${pub.year}, ${topicName(pub.topic)}, ${translations[language][pub.type]}`;
        return `<button type="button" data-paper="${escapeHTML(pub.key)}" class="atlas-node ${pub.type}${dimmed}" style="--delay:${index * 45}ms" aria-label="${escapeHTML(label)}" title="${escapeHTML(pub.title)}">${paperTypeIcon(pub.type)}</button>`;
      }).join("")}</div>`).join("")}</div>`).join("")}`;
  document.querySelectorAll(".atlas-controls button[data-type]").forEach(button => {
    const active = button.dataset.type === selectedType;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  setAtlasPreview(pubs.find(pub => pub.key === previewPaperKey));
  highlightAtlas(pubs.find(pub => pub.key === previewPaperKey));
}

function renderPublications() {
  const query = document.getElementById("publication-search").value.trim().toLocaleLowerCase();
  const matches = pubs.filter(pub => (selectedYear === null || Number(pub.year) === selectedYear)
    && (selectedType === "all" || pub.type === selectedType)
    && (selectedTopic === null || pub.topic === selectedTopic)
    && (!query || [pub.title, pub.authors, pub.venue, pub.year, pub.type]
      .join(" ").toLocaleLowerCase().includes(query)));
  const byYear = new Map();
  matches.forEach(pub => {
    if (!byYear.has(pub.year)) byYear.set(pub.year, []);
    byYear.get(pub.year).push(pub);
  });
  document.getElementById("publication-list").innerHTML = [...byYear].map(([year, papers]) => `
    <section class="publication-year-group" aria-label="${escapeHTML(year)}">
      <div class="publication-year-heading">
        <h3>${escapeHTML(year)}</h3>
        <span>${papers.length} ${translations[language].yearCount}</span>
      </div>
      ${papers.map(pub => `
        <article class="publication-row" id="paper-${escapeHTML(pub.key)}">
          <span class="pub-type ${pub.type === "journal" ? "journal" : "conference"}" role="img" aria-label="${translations[language][pub.type]}" title="${translations[language][pub.type]}">${paperTypeIcon(pub.type)}</span>
          <div>
            <h4><a href="${escapeHTML(pub.url)}" target="_blank" rel="noopener noreferrer" data-umami-event="publication-open" data-umami-event-paper="${escapeHTML(pub.key)}">${escapeHTML(pub.title)} <span aria-hidden="true">↗</span></a></h4>
            <p>${authorHTML(pub.authors)}</p>
            <p class="publication-venue">${escapeHTML(pub.venue)}</p>
            ${awardHTML(pub.award)}
            ${presentationHTML(pub.presentation)}
          </div>
        </article>`).join("")}
    </section>`).join("");
  document.getElementById("no-results").hidden = matches.length > 0;
  document.getElementById("pub-count").textContent = (selectedYear !== null || selectedType !== "all" || selectedTopic !== null || query)
    ? `${matches.length} / ${pubs.length} ${translations[language].pubCount}`
    : `${pubs.length} ${translations[language].pubCount}`;
  renderPublicationAtlas(matches);
}

function setLanguage(next) {
  language = next;
  localStorage.setItem("yawen-language", next);
  document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach(node => {
    const value = translations[next][node.dataset.i18n];
    if (value !== undefined) node.textContent = value;
  });
  const updated = document.getElementById("last-updated-date");
  const [year, month, day] = updated.dateTime.split("-").map(Number);
  updated.textContent = new Intl.DateTimeFormat(next === "zh" ? "zh-CN" : "en-GB", {
    year: "numeric", month: next === "zh" ? "long" : "short", day: "numeric", timeZone: "UTC"
  }).format(new Date(Date.UTC(year, month - 1, day)));
  const switcher = document.getElementById("language-switch");
  switcher.textContent = next === "zh" ? "EN" : "中文";
  switcher.setAttribute("aria-label", next === "zh" ? "Switch to English" : "切换到中文");
  document.getElementById("institution-link").href = next === "zh"
    ? "https://www.is.cas.cn/" : "https://english.is.cas.cn/";
  document.getElementById("publication-search").placeholder = translations[next].searchPlaceholder;
  document.getElementById("atlas-scroll").setAttribute("aria-label", translations[next].atlasScrollLabel);
  document.querySelector(".atlas-controls").setAttribute("aria-label", translations[next].atlasTypeLabel);
  document.querySelectorAll("[data-type-name]").forEach(node => {
    node.setAttribute("aria-label", translations[next][node.dataset.typeName]);
    node.setAttribute("title", translations[next][node.dataset.typeName]);
  });
  renderPublications();
}

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("language-switch").addEventListener("click", () => setLanguage(language === "en" ? "zh" : "en"));
document.getElementById("publication-search").addEventListener("input", renderPublications);
document.getElementById("atlas-grid").addEventListener("click", event => {
  const paperButton = event.target.closest("button[data-paper]");
  if (paperButton) {
    const key = paperButton.dataset.paper;
    previewPaperKey = key;
    selectedYear = null;
    selectedType = "all";
    selectedTopic = null;
    document.getElementById("publication-search").value = "";
    renderPublications();
    const row = document.getElementById(`paper-${key}`);
    row?.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center"});
    row?.classList.add("spotlight");
    if (row) setTimeout(() => row.classList.remove("spotlight"), 2400);
    return;
  }
  const yearButton = event.target.closest("button[data-year]");
  if (yearButton) {
    const year = Number(yearButton.dataset.year);
    selectedYear = selectedYear === year ? null : year;
    renderPublications();
    document.querySelector(`.atlas-year[data-year="${year}"]`)?.focus({preventScroll: true});
    return;
  }
  const topicButton = event.target.closest("button[data-topic]");
  if (topicButton) {
    const topic = topicButton.dataset.topic;
    selectedTopic = selectedTopic === topic ? null : topic;
    renderPublications();
    document.querySelector(`.atlas-topic[data-topic="${topic}"]`)?.focus({preventScroll: true});
  }
});
for (const eventName of ["mouseover", "focusin"]) {
  document.getElementById("atlas-grid").addEventListener(eventName, event => {
    const button = event.target.closest("button[data-paper]");
    if (button) {
      const pub = pubs.find(pub => pub.key === button.dataset.paper);
      setAtlasPreview(pub);
      highlightAtlas(pub);
    }
  });
}
document.getElementById("atlas-grid").addEventListener("mouseleave", () => highlightAtlas(null));
document.getElementById("atlas-grid").addEventListener("focusout", event => {
  if (!event.currentTarget.contains(event.relatedTarget)) highlightAtlas(null);
});
document.querySelector(".atlas-controls").addEventListener("click", event => {
  const button = event.target.closest("button[data-type]");
  if (!button) return;
  selectedType = button.dataset.type;
  renderPublications();
  document.querySelector(`.atlas-controls button[data-type="${selectedType}"]`)?.focus({preventScroll: true});
});
document.getElementById("atlas-reset").addEventListener("click", () => {
  selectedYear = null;
  selectedType = "all";
  selectedTopic = null;
  document.getElementById("publication-search").value = "";
  renderPublications();
});
setLanguage(language);

async function refreshPublications() {
  try {
    const response = await fetch("publications.json", {cache: "no-store"});
    if (!response.ok) return;
    const next = await response.json();
    if (!Array.isArray(next) || !next.every(pub => pub.key && pub.title && pub.year && pub.url && pub.topic)) return;
    if (JSON.stringify(next) === JSON.stringify(pubs)) return;
    pubs = next;
    if (selectedYear !== null && !pubs.some(pub => Number(pub.year) === selectedYear)) selectedYear = null;
    if (selectedTopic !== null && !pubs.some(pub => pub.topic === selectedTopic)) selectedTopic = null;
    renderPublications();
  } catch (_) {
    // The bundled publications.js remains usable while the JSON feed is unavailable.
  }
}
refreshPublications();
setInterval(() => { if (!document.hidden) refreshPublications(); }, 60000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) refreshPublications(); });
