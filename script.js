const translations = {
  en: {
    navAbout: "About", navPublications: "Publications", navContact: "Contact",
    contact: "Get in touch <span aria-hidden='true'>↗</span>",
    heroEyebrow: "Researcher · Software Engineering & AI", heroGreeting: "Hello, I’m",
    heroIntro: "I study how to make intelligent systems more reliable, with a focus on agent testing, software quality assurance, and understanding AI behavior.",
    exploreWork: "Explore my work", emailMe: "Email me",
    affiliation: "Institute of Software, Chinese Academy of Sciences · Beijing",
    photoCaption: "Currently based in Beijing, China", linkPending: "link pending",
    aboutOverline: "About & research", aboutTitle: "Making intelligent software more reliable.",
    aboutText1: "I am a Special Research Assistant (Postdoctoral Fellow) at the Institute of Software, Chinese Academy of Sciences. I received my Ph.D. in Software Engineering from the University of Chinese Academy of Sciences.",
    aboutText2: "My research focuses on agent testing, software quality assurance, and AI interpretability. I develop methods to expose failures, understand their causes, and improve complex intelligent systems.",
    researchOverline: "Research interests", research1Title: "Agent testing",
    research2Title: "Software quality assurance", research3Title: "AI interpretability",
    academicService: "Academic service", reviewer: "Reviewer for TSE, AAAI, ACL, and EMNLP.",
    projects: "Projects", projectsOverline: "From questions to systems", projectsTitle: "Research in practice.",
    project1Title: "Robustness testing and enhancement for LLM application paradigms", project1Role: "Project leader",
    project2Title: "Content security detection and standards for generative AI in high-risk domains", project2Role: "Task leader, sub-project 4",
    project3Title: "AI algorithm testing system", project3Role: "Subsystem project manager",
    project4Title: "Critical scenario generation for agent testing", project4Role: "Sub-project leader",
    publicationsOverline: "Research output", publicationsTitle: "Publications.",
    publicationsLead: "Peer-reviewed papers, grouped by publication year. * denotes co-first or corresponding authorship.",
    searchLabel: "Search publications", noResults: "No publications match your search.",
    searchPlaceholder: "Search title, author, venue…", pubCount: "papers", yearCount: "papers",
    articlePage: "Article page",
    contactOverline: "Let's connect", contactTitle: "Good research starts with a conversation.",
    contactText: "Interested in research collaboration or discussing ideas? I would be glad to hear from you.",
    footer: "Research · Software Engineering · AI", backToTop: "Back to top ↑"
  },
  zh: {
    navAbout: "关于", navPublications: "论文", navContact: "联系",
    contact: "联系我 <span aria-hidden='true'>↗</span>",
    heroEyebrow: "科研工作者 · 软件工程与人工智能", heroGreeting: "你好，我是",
    heroIntro: "我致力于提升智能系统的可靠性，重点研究智能体测试、软件质量保障和人工智能可解释性。",
    exploreWork: "浏览研究成果", emailMe: "邮件联系",
    affiliation: "中国科学院软件研究所 · 北京", photoCaption: "目前工作、生活于北京",
    linkPending: "链接待补充", aboutOverline: "关于我与研究", aboutTitle: "让智能软件更可靠。",
    aboutText1: "我现任中国科学院软件研究所特别研究助理（博士后），获中国科学院大学软件工程博士学位。",
    aboutText2: "我的研究聚焦智能体测试、软件质量保障和人工智能可解释性，致力于发现智能系统的失效、分析原因并改进系统。",
    researchOverline: "研究方向", research1Title: "智能体测试",
    research2Title: "软件质量保障", research3Title: "AI 可解释性",
    academicService: "学术服务", reviewer: "TSE、AAAI、ACL 和 EMNLP 审稿人。",
    projects: "项目", projectsOverline: "从研究问题走向实践", projectsTitle: "研究实践。",
    project1Title: "大模型多应用范式的安全性测试与加固方法研究", project1Role: "项目负责人",
    project2Title: "高风险领域生成式人工智能系统内容安全检测技术与标准研究", project2Role: "课题 4 任务 2 负责人",
    project3Title: "智能算法测试系统", project3Role: "分系统项目经理 / 技术副总师",
    project4Title: "面向智能体测试的关键场景生成", project4Role: "子课题负责人",
    publicationsOverline: "研究成果", publicationsTitle: "论文发表。",
    publicationsLead: "按发表年份排列的会议与期刊论文。* 表示共同一作或通讯作者。",
    searchLabel: "搜索论文", noResults: "没有找到符合条件的论文。",
    searchPlaceholder: "搜索标题、作者或发表场所…", pubCount: "篇论文", yearCount: "篇",
    articlePage: "论文网页",
    contactOverline: "保持联系", contactTitle: "好的研究始于交流。",
    contactText: "欢迎就研究合作或学术想法与我联系。",
    footer: "研究 · 软件工程 · 人工智能", backToTop: "返回顶部 ↑"
  }
};

const pubs = Array.isArray(window.PUBLICATIONS) ? window.PUBLICATIONS : [];
let language = localStorage.getItem("yawen-language") === "zh" ? "zh" : "en";

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function authorHTML(authors) {
  return escapeHTML(authors).replace(/Yawen Wang|王亚文/g, name => "<strong>" + name + "</strong>");
}

function renderPublications() {
  const query = document.getElementById("publication-search").value.trim().toLocaleLowerCase();
  const matches = pubs.filter(pub => !query || [pub.title, pub.authors, pub.venue, pub.year]
    .join(" ").toLocaleLowerCase().includes(query));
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
        <article class="publication-row">
          <div>
            <h4><a href="${escapeHTML(pub.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(pub.title)} <span aria-hidden="true">↗</span></a></h4>
            <p>${authorHTML(pub.authors)}</p>
            <p class="publication-venue">${escapeHTML(pub.venue)}</p>
          </div>
          <a class="paper-link" href="${escapeHTML(pub.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(translations[language].articlePage)}: ${escapeHTML(pub.title)}">${translations[language].articlePage} ↗</a>
        </article>`).join("")}
    </section>`).join("");
  document.getElementById("no-results").hidden = matches.length > 0;
  document.getElementById("pub-count").textContent = `${pubs.length} ${translations[language].pubCount}`;
}

function setLanguage(next) {
  language = next;
  localStorage.setItem("yawen-language", next);
  document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach(node => {
    const value = translations[next][node.dataset.i18n];
    if (value === undefined) return;
    if (node.dataset.i18n === "contact") node.innerHTML = value;
    else node.textContent = value;
  });
  const switcher = document.getElementById("language-switch");
  switcher.textContent = next === "zh" ? "EN" : "中文";
  switcher.setAttribute("aria-label", next === "zh" ? "Switch to English" : "切换到中文");
  document.getElementById("publication-search").placeholder = translations[next].searchPlaceholder;
  renderPublications();
}

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("language-switch").addEventListener("click", () => setLanguage(language === "en" ? "zh" : "en"));
document.getElementById("publication-search").addEventListener("input", renderPublications);
setLanguage(language);
