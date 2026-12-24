const translations = {
  en: {
    position: "Associate Researcher",
    institution: "Institute of Software, Chinese Academy of Sciences",
    navAbout: "About & Research", navRecruitment: "Join & Connect", navPublications: "Publications", navService: "Academic service",
    introLabel: "ABOUT / RESEARCH",
    roleLine: "Associate Researcher @ ISCAS", headline: "Building trust in intelligent software.",
    aboutText: "I am an Associate Researcher at the Institute of Software, Chinese Academy of Sciences, and received my PhD from the University of Chinese Academy of Sciences. I was advised by Prof. Qing Wang and currently work with Prof. Junjie Wang.",
    recruitmentLabel: "JOIN & CONNECT", recruitmentTitle: "Let's build more reliable AI.",
    recruitmentText: "Our group welcomes PhD and master's students, as well as research interns, year-round. If you're interested in agent testing, software quality, or AI interpretability, email me a brief introduction and CV.",
    recruitmentEmail: "Email me", recruitmentPapers: "Browse publications",
    publicationsLabel: "PUBLICATIONS", publicationsTitle: "Publications",
    publicationsLead: "Peer-reviewed journal and conference papers, grouped by year. * marks co-first or corresponding authorship.",
    ccfMainVenueNote: "Main-conference rating only.",
    ccfRecommendedTitle: "CCF Recommended International Conference and Journal List (7th edition, 2026)",
    ccfChineseJournalTitle: "CCF High-quality Chinese Journal Classification (2025)",
    serviceLabel: "ACADEMIC SERVICE", serviceTitle: "Academic service", serviceLead: "Program committee and peer-review service.", serviceJournal: "JOURNAL", serviceConference: "CONFERENCE", serviceReviewer: "Reviewer", servicePc: "Program Committee Member", serviceResearchPc: "Research Track Program Committee Member", serviceCcfTitle: "CCF Recommended International Conference and Journal List (7th edition, 2026)",
    atlasTitle: "PUBLICATION OVERVIEW", atlasSubtitle: "A quick view of the work over time. Select a year or research direction to explore.",
    atlasFilter: "SHOW", atlasAll: "All papers", atlasTypeLabel: "Publication type", topicOther: "Other research",
    atlasTopicLabel: "Research direction", atlasAllTopics: "All directions", atlasChartLabel: "Publications by year",
    atlasShowYears: "Show all years", atlasHideYears: "Show recent years", atlasReset: "Reset filters",
    topicAgentReliability: "AI agent quality, safety & behavior analysis",
    topicSoftwareQuality: "Traditional software testing & quality", topicRequirementsFeedback: "Requirements & user feedback",
    searchLabel: "Search publications", searchPlaceholder: "Search title, author, venue…",
    noResults: "No publications match your search.", pubCount: "papers", yearCount: "papers",
    journal: "Journal", conference: "Conference",
    oralPresentation: "Oral presentation",
    lastUpdated: "Last updated", backToTop: "Back to top ↑"
  },
  zh: {
    position: "副研究员",
    institution: "中国科学院软件研究所",
    navAbout: "关于与研究", navRecruitment: "招生与联系", navPublications: "论文发表", navService: "学术服务",
    introLabel: "关于 / 研究",
    roleLine: "副研究员 @ 中国科学院软件研究所", headline: "让智能软件更值得信赖。",
    aboutText: "我现任中国科学院软件研究所副研究员，博士毕业于中国科学院大学，博士导师为王青老师，目前在王俊杰研究员团队开展研究。我的研究关注智能体测试、软件质量保障与人工智能可解释性。",
    recruitmentLabel: "招生与联系", recruitmentTitle: "一起研究可靠的智能系统。",
    recruitmentText: "课题组常年招收博士生、硕士生和科研实习生。欢迎对智能体测试、软件质量保障和人工智能可解释性感兴趣的同学附简要介绍和简历邮件联系。",
    recruitmentEmail: "邮件联系", recruitmentPapers: "浏览论文",
    publicationsLabel: "论文发表", publicationsTitle: "论文发表",
    publicationsLead: "按年份排列的同行评审期刊与会议论文。* 表示共同一作或通讯作者。",
    ccfMainVenueNote: "仅标注主会等级。",
    ccfRecommendedTitle: "CCF 推荐国际学术会议和期刊目录（第七版，2026）",
    ccfChineseJournalTitle: "CCF 高质量中文科技期刊分级目录（2025）",
    serviceLabel: "ACADEMIC SERVICE", serviceTitle: "学术服务", serviceLead: "学术会议程序委员会与同行评审服务。", serviceJournal: "期刊", serviceConference: "会议", serviceReviewer: "审稿人", servicePc: "程序委员会委员", serviceResearchPc: "Research Track 程序委员会委员", serviceCcfTitle: "CCF 推荐国际学术会议和期刊目录（第七版，2026）",
    atlasTitle: "论文概览", atlasSubtitle: "按年份浏览研究成果；点击年份或研究方向筛选论文。",
    atlasFilter: "筛选", atlasAll: "全部论文", atlasTypeLabel: "论文类型", topicOther: "其他研究",
    atlasTopicLabel: "研究方向", atlasAllTopics: "全部方向", atlasChartLabel: "按年份统计的论文",
    atlasShowYears: "展开全部年份", atlasHideYears: "仅看最近年份", atlasReset: "重置筛选",
    topicAgentReliability: "智能体质量、安全与行为分析",
    topicSoftwareQuality: "传统软件测试与质量保障", topicRequirementsFeedback: "需求与用户反馈",
    searchLabel: "搜索论文", searchPlaceholder: "搜索标题、作者或发表场所…",
    noResults: "没有找到符合条件的论文。", pubCount: "篇论文", yearCount: "篇",
    journal: "期刊", conference: "会议",
    oralPresentation: "口头报告（Oral）",
    lastUpdated: "最后更新", backToTop: "返回顶部 ↑"
  }
};

let pubs = Array.isArray(window.PUBLICATIONS) ? window.PUBLICATIONS : [];
let academicService = null;
let language = localStorage.getItem("yawen-language") === "zh" ? "zh" : "en";
let selectedYear = null;
let selectedType = "all";
let selectedTopic = null;
let showAllYears = false;
const topicLabels = {
  agent_reliability: "topicAgentReliability",
  software_quality: "topicSoftwareQuality",
  requirements_feedback: "topicRequirementsFeedback",
  other: "topicOther"
};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function venueHTML(name, abbreviation) {
  const suffix = abbreviation && abbreviation.toLocaleLowerCase() !== name.toLocaleLowerCase()
    ? ` (${abbreviation})` : "";
  return escapeHTML(name + suffix);
}

function authorHTML(authors) {
  return escapeHTML(authors)
    .replace(/Yawen Wang|王亚文/g, name => "<strong>" + name + "</strong>")
    .replace(/(<strong>(?:Yawen Wang|王亚文)<\/strong>)\*/g, "$1<strong>*</strong>");
}

function renderAcademicService(service) {
  academicService = service;
  const list = document.getElementById("service-list");
  if (!list || !service?.displayOnPage) return;
  const rows = service.entries || [];
  list.innerHTML = rows.map(item => {
    const tr = translations[language];
    const role = item.role?.includes("Research Track") ? tr.serviceResearchPc
      : item.role?.includes("Program Committee") ? tr.servicePc : tr.serviceReviewer;
    const kindLabel = item.kind === "journal" ? tr.serviceJournal : tr.serviceConference;
    const abbreviation = escapeHTML(item.abbreviation || item.venue);
    const venueName = venueHTML(item.venue, item.abbreviation);
    const fullVenueLink = item.url
      ? `<a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${venueName}<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></a>`
      : `<span>${venueName}</span>`;
    const ccfTitle = item.mainVenueOnly ? tr.ccfMainVenueNote
      : item.ccfList === "chinese-journals-2025" ? tr.ccfChineseJournalTitle : tr.serviceCcfTitle;
    const ccfBadge = item.ccf
      ? `<span class="service-ccf" title="${ccfTitle}">${escapeHTML(item.ccf)}</span>`
      : "";
    return `<article class="service-row"><span class="service-kind-icon ${item.kind}" role="img" aria-label="${kindLabel}" title="${kindLabel}">${paperTypeIcon(item.kind)}</span><div class="service-main"><div class="service-heading"><span class="service-abbreviation">${abbreviation}</span><strong class="service-role">${role}</strong><span class="service-year">${item.year ? escapeHTML(item.year) : ""}</span></div><p class="service-venue">${fullVenueLink}${ccfBadge}</p></div></article>`;
  }).join("");
}

async function loadAcademicService() {
  try {
    const paths = ["content/academic-service.json", "content/publications/venues.json", "content/publications/ccf.json"];
    const [service, registry, ratings] = await Promise.all(paths.map(async path => {
      const response = await fetch(path, {cache: "no-store"});
      if (!response.ok) throw new Error(`Could not load ${path}`);
      return response.json();
    }));
    const entries = (service.entries || []).flatMap(item => {
      const track = registry.tracks[item.venueId];
      const venue = track || registry.venues[item.venueId];
      const parent = track ? registry.venues[track.parent] : venue;
      if (!venue || !parent) {
        console.warn("Unknown academic service venue:", item.venueId);
        return [];
      }
      const rating = ratings.venues[track ? track.parent : item.venueId];
      return [{...item, venue: venue.name, abbreviation: venue.short, kind: parent.type,
        ccf: rating ? rating.label + (track ? "†" : "") : null,
        ccfList: rating?.list, mainVenueOnly: Boolean(track)}];
    });
    renderAcademicService({...service, entries});
  } catch (_) {
    // Academic service entries remain hidden if the content files are unavailable.
  }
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

function ccfHTML(ccf) {
  if (!ccf) return "";
  const title = ccf.source === "main-venue"
    ? translations[language].ccfMainVenueNote
      : ccf.source === "chinese-journal-2025"
      ? translations[language].ccfChineseJournalTitle
      : translations[language].ccfRecommendedTitle;
  return `<span class="ccf-badge" title="${title}">${escapeHTML(ccf.label)}</span>`;
}

function topicName(topic) {
  return translations[language][topicLabels[topic]] || topic;
}

function paperTypeIcon(type) {
  return type === "journal"
    ? '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 6c-2.6-1.7-5.4-2-9-1v14c3.6-1 6.4-.7 9 1 2.6-1.7 5.4-2 9-1V5c-3.6-1-6.4-.7-9 1ZM12 6v14"/></svg>'
    : '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 9h10M7 12h7"/></svg>';
}

function paperMatchesQuery(pub, query) {
  return !query || [pub.title, pub.authors, pub.venue, pub.shortVenue, pub.year, pub.type]
    .join(" ").toLocaleLowerCase().includes(query);
}

function renderPublicationOverview(query) {
  const years = [...new Set(pubs.map(pub => Number(pub.year)))].sort((a, b) => b - a);
  const topics = Object.keys(topicLabels).filter(topic => pubs.some(pub => pub.topic === topic));
  const typeAndSearch = pubs.filter(pub => (selectedType === "all" || pub.type === selectedType)
    && paperMatchesQuery(pub, query));
  const chartPapers = typeAndSearch.filter(pub => selectedTopic === null || pub.topic === selectedTopic);
  const counts = new Map(years.map(year => {
    const papers = chartPapers.filter(pub => Number(pub.year) === year);
    return [year, {
      total: papers.length,
      conference: papers.filter(pub => pub.type === "conference").length,
      journal: papers.filter(pub => pub.type === "journal").length
    }];
  }));
  const maxCount = Math.max(1, ...[...counts.values()].map(count => count.total));
  const visibleYears = showAllYears ? years : years.slice(0, 7);
  document.getElementById("atlas-chart").innerHTML = visibleYears.map(year => {
    const count = counts.get(year);
    const label = `${year}, ${count.total} ${translations[language].yearCount}, ${count.conference} ${translations[language].conference}, ${count.journal} ${translations[language].journal}`;
    return `<button type="button" class="atlas-year${selectedYear === year ? " active" : ""}" data-year="${year}" aria-pressed="${selectedYear === year}" aria-label="${escapeHTML(label)}" ${count.total === 0 && selectedYear !== year ? "disabled" : ""}>
      <span class="atlas-year-label">${year}</span>
      <span class="atlas-bar-track" aria-hidden="true"><span class="atlas-bar" style="width:${count.total / maxCount * 100}%">${count.conference ? `<span class="atlas-bar-segment conference" style="flex:${count.conference}"></span>` : ""}${count.journal ? `<span class="atlas-bar-segment journal" style="flex:${count.journal}"></span>` : ""}</span></span>
      <span class="atlas-year-count">${count.total}</span>
    </button>`;
  }).join("");
  document.getElementById("atlas-topics").innerHTML = `<button type="button" data-topic="all" class="${selectedTopic === null ? "active" : ""}" aria-pressed="${selectedTopic === null}">${translations[language].atlasAllTopics}</button>`
    + topics.map(topic => {
      const count = typeAndSearch.filter(pub => pub.topic === topic).length;
      return `<button type="button" data-topic="${topic}" class="${selectedTopic === topic ? "active" : ""}" aria-pressed="${selectedTopic === topic}" ${count === 0 && selectedTopic !== topic ? "disabled" : ""}>${escapeHTML(topicName(topic))}<span>${count}</span></button>`;
    }).join("");
  const toggle = document.getElementById("atlas-years-toggle");
  toggle.hidden = years.length <= 7;
  toggle.textContent = showAllYears ? translations[language].atlasHideYears : translations[language].atlasShowYears;
  toggle.setAttribute("aria-expanded", String(showAllYears));
  document.querySelectorAll(".atlas-controls button[data-type]").forEach(button => {
    const active = button.dataset.type === selectedType;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function renderPublications() {
  const query = document.getElementById("publication-search").value.trim().toLocaleLowerCase();
  const matches = pubs.filter(pub => (selectedYear === null || Number(pub.year) === selectedYear)
    && (selectedType === "all" || pub.type === selectedType)
    && (selectedTopic === null || pub.topic === selectedTopic)
    && paperMatchesQuery(pub, query));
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
            <p class="publication-venue">${venueHTML(pub.venue, pub.shortVenue)} ${ccfHTML(pub.ccf)}</p>
            ${awardHTML(pub.award)}
            ${presentationHTML(pub.presentation)}
          </div>
        </article>`).join("")}
    </section>`).join("");
  document.getElementById("no-results").hidden = matches.length > 0;
  document.getElementById("pub-count").textContent = (selectedYear !== null || selectedType !== "all" || selectedTopic !== null || query)
    ? `${matches.length} / ${pubs.length} ${translations[language].pubCount}`
    : `${pubs.length} ${translations[language].pubCount}`;
  renderPublicationOverview(query);
}

function setLanguage(next) {
  language = next;
  localStorage.setItem("yawen-language", next);
  document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach(node => {
    const value = translations[next][node.dataset.i18n];
    if (value !== undefined) node.textContent = value;
  });
  const about = document.querySelector('[data-i18n="aboutText"]');
  if (about) about.innerHTML = next === "zh"
    ? '我现任中国科学院软件研究所副研究员，博士毕业于中国科学院大学，博士导师为<a href="https://people.ucas.ac.cn/~wangqing" target="_blank" rel="noopener noreferrer">王青</a><a class="advisor-scholar" href="https://scholar.google.com/citations?user=t1DbhhoAAAAJ&amp;hl=zh-CN" target="_blank" rel="noopener noreferrer" title="王青 · Google Scholar" aria-label="王青的 Google Scholar"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m2 9 10-5 10 5-10 5zM6 11v6c3.5 3 8.5 3 12 0v-6M21 10v7"/></svg></a>研究员，目前在<a href="https://junjiewangiscas.github.io/" target="_blank" rel="noopener noreferrer">王俊杰</a><a class="advisor-scholar" href="https://scholar.google.com/citations?hl=zh-CN&amp;user=FkLKCRMAAAAJ" target="_blank" rel="noopener noreferrer" title="王俊杰 · Google Scholar" aria-label="王俊杰的 Google Scholar"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m2 9 10-5 10 5-10 5zM6 11v6c3.5 3 8.5 3 12 0v-6M21 10v7"/></svg></a>研究员团队开展研究。我的研究关注智能体测试、软件质量保障与人工智能可解释性。'
    : 'I am an Associate Researcher at the Institute of Software, Chinese Academy of Sciences, and received my PhD from the University of Chinese Academy of Sciences. I was advised by Prof. <a href="https://people.ucas.ac.cn/~wangqing" target="_blank" rel="noopener noreferrer">Qing Wang</a><a class="advisor-scholar" href="https://scholar.google.com/citations?user=t1DbhhoAAAAJ&amp;hl=en" target="_blank" rel="noopener noreferrer" title="Qing Wang · Google Scholar" aria-label="Qing Wang Google Scholar"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m2 9 10-5 10 5-10 5zM6 11v6c3.5 3 8.5 3 12 0v-6M21 10v7"/></svg></a> and currently work in the group led by Prof. <a href="https://junjiewangiscas.github.io/" target="_blank" rel="noopener noreferrer">Junjie Wang</a><a class="advisor-scholar" href="https://scholar.google.com/citations?hl=en&amp;user=FkLKCRMAAAAJ" target="_blank" rel="noopener noreferrer" title="Junjie Wang · Google Scholar" aria-label="Junjie Wang Google Scholar"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m2 9 10-5 10 5-10 5zM6 11v6c3.5 3 8.5 3 12 0v-6M21 10v7"/></svg></a>.';
  const updated = document.getElementById("last-updated-date");
  const [year, month, day] = updated.dateTime.split("-").map(Number);
  updated.textContent = new Intl.DateTimeFormat(next === "zh" ? "zh-CN" : "en-GB", {
    year: "numeric", month: next === "zh" ? "long" : "short", day: "numeric", timeZone: "UTC"
  }).format(new Date(Date.UTC(year, month - 1, day)));
  const switcher = document.getElementById("language-switch");
  switcher.textContent = next === "zh" ? "EN" : "中文";
  switcher.setAttribute("aria-label", next === "zh" ? "Switch to English" : "切换到中文");
  document.getElementById("publication-search").placeholder = translations[next].searchPlaceholder;
  document.getElementById("atlas-chart").setAttribute("aria-label", translations[next].atlasChartLabel);
  document.getElementById("atlas-topics").setAttribute("aria-label", translations[next].atlasTopicLabel);
  document.querySelector(".atlas-controls").setAttribute("aria-label", translations[next].atlasTypeLabel);
  document.querySelectorAll("[data-type-name]").forEach(node => {
    node.setAttribute("aria-label", translations[next][node.dataset.typeName]);
    node.setAttribute("title", translations[next][node.dataset.typeName]);
  });
  renderPublications();
  if (academicService) renderAcademicService(academicService);
}

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("language-switch").addEventListener("click", () => setLanguage(language === "en" ? "zh" : "en"));
document.getElementById("publication-search").addEventListener("input", renderPublications);
document.getElementById("atlas-chart").addEventListener("click", event => {
  const yearButton = event.target.closest("button[data-year]");
  if (yearButton) {
    const year = Number(yearButton.dataset.year);
    selectedYear = selectedYear === year ? null : year;
    renderPublications();
    document.querySelector(`.atlas-year[data-year="${year}"]`)?.focus({preventScroll: true});
  }
});
document.getElementById("atlas-topics").addEventListener("click", event => {
  const topicButton = event.target.closest("button[data-topic]");
  if (topicButton) {
    const topic = topicButton.dataset.topic;
    selectedTopic = topic === "all" || selectedTopic === topic ? null : topic;
    renderPublications();
    document.querySelector(`#atlas-topics button[data-topic="${selectedTopic || "all"}"]`)?.focus({preventScroll: true});
  }
});
document.getElementById("atlas-years-toggle").addEventListener("click", () => {
  showAllYears = !showAllYears;
  const recentYears = [...new Set(pubs.map(pub => Number(pub.year)))].sort((a, b) => b - a).slice(0, 7);
  if (!showAllYears && selectedYear !== null && !recentYears.includes(selectedYear)) selectedYear = null;
  renderPublications();
  document.getElementById("atlas-years-toggle").focus({preventScroll: true});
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
loadAcademicService();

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
