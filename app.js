const slides = [...document.querySelectorAll(".slide")];
const chapterNav = document.getElementById("chapter-nav");
const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const fullscreenButton = document.getElementById("fullscreen-button");
const slideNumber = document.getElementById("slide-number");
const slideName = document.getElementById("slide-name");
const languageButtons = [...document.querySelectorAll("[data-language]")];

const copy = {
  zh: {
    pageTitle: "RAISA · AI 语言学习平台",
    chapterNames: ["RAISA", "项目从哪里来", "我们想做什么样的平台", "一个学习者的过程", "AI 承担什么角色", "团队接下来验证什么", "可以参考的现有产品", "一起做 RAISA"],
    reportLink: "完整报告", coverEyebrow: "校内语言学习项目", coverClaim: "陪你把语言真正用起来。", coverDetail: "从留学生学中文、中国学生学英文开始。", coverStart: "了解这个项目",
    originEyebrow: "01 / 项目从哪里来", originTitle: "学了很久，为什么还是说不出来？", originLead: "从本科开始，常有人问我：你是怎么学会中文和英文的？", originBody: "后来我帮助过留学生学中文，也帮助过中国学生学英文。我看到一些人投入了时间，却仍难在真实交流中开口。RAISA 从这个问题出发。", originCaption: "语言，最终要回到人与人的交流。",
    platformEyebrow: "02 / 我们想做什么样的平台", platformTitle: "先知道为什么学，再决定怎样学。", platformLead: "RAISA 希望陪学习者走完整个过程：理解目标、练习表达、看见进步，再调整下一步。", principleOneTitle: "想做到什么", principleOneBody: "用语言完成一件真实的事。", principleTwoTitle: "为什么重要", principleTwoBody: "让学习和自己的生活相连。", principleThreeTitle: "怎样表达", principleThreeBody: "理解这门语言自己的说法。", platformNote: "词汇和语法很重要；我们更希望学习者理解语言的底层逻辑，并把知识用在交流中。",
    journeyEyebrow: "03 / 一个学习者的过程", journeyTitle: "从一句话，走到一次真正的交流。", journeyGoal: "例如：用中文做一次清楚的五分钟自我介绍。", journeyStepOne: "定目标", journeyStepOneDetail: "我想说什么", journeyStepTwo: "做准备", journeyStepTwoDetail: "学需要的表达", journeyStepThree: "开口说", journeyStepThreeDetail: "在交流中尝试", journeyStepFour: "回头看", journeyStepFourDetail: "发现进步和困难", journeyStepFive: "再往前", journeyStepFiveDetail: "调整下一步",
    aiEyebrow: "04 / AI 承担什么角色", aiTitle: "学习者在进步，内容也应该跟着变。", aiLead: "AI 陪学习者练习，帮助他看见哪里进步了、哪里还需要支持。", aiActionOne: "理解学习者的目标与起点", aiActionTwo: "根据练习表现找到当前困难", aiActionThree: "一起调整接下来的学习内容", aiCaveat: "这是我们准备验证的方向。学习者始终可以修改目标和建议。", aiCaption: "好的学习方式，会随着人一起变化。",
    weeksEyebrow: "05 / 团队接下来验证什么", weeksTitle: "四周，先让这个想法被真正体验。", weeksLead: "做出核心学习过程的原型，邀请校内中外学生试用，再用他们的反馈改进。", weeksUnit: "周", weeksOutcomeOne: "可体验的原型", weeksOutcomeTwo: "真实学习者试用", weeksOutcomeThree: "根据反馈调整",
    referencesEyebrow: "06 / 可以参考的现有产品", referencesTitle: "看看别人怎样帮助学习者。", referencesLead: "借鉴已有产品的做法，也带着自己的问题去体验。", referenceOne: "看中文入门怎样被拆成容易开始的小步。", referenceTwo: "看 AI 对话怎样帮助学习者开口。", referenceThree: "看发音练习怎样给出清楚的反馈。", referencesNote: "RAISA 的方法能否真正帮助人，需要由实际试用来回答。",
    joinEyebrow: "一起做 RAISA", joinTitle: "让更多人，真正用上想学的语言。", joinLead: "欢迎所有对这个想法感兴趣的同学。我们特别希望认识有技术开发、教育、语言学习或推广经验的伙伴。", joinInvite: "欢迎会后找我聊聊，我们一起把它做出来。", downloadReport: "下载完整报告（中文 Word）",
    previous: "上一屏", next: "下一屏", fullscreen: "全屏展示", exitFullscreen: "退出全屏", cover: "返回封面", chapterNav: "章节导航", reportAria: "下载完整报告，中文 Word 文档",
  },
  en: {
    pageTitle: "RAISA · AI Language Learning",
    chapterNames: ["RAISA", "Where it began", "The platform", "A learner's journey", "The role of AI", "What we will test", "Products to explore", "Build RAISA together"],
    reportLink: "Full report", coverEyebrow: "A CAMPUS LANGUAGE LEARNING PROJECT", coverClaim: "Learn a language. Use it for real.", coverDetail: "Starting with international students learning Chinese and Chinese students learning English.", coverStart: "Explore the project",
    originEyebrow: "01 / WHERE IT BEGAN", originTitle: "Why can learning for years still leave us unable to speak?", originLead: "Since my undergraduate years, people have asked me how I learned Chinese and English.", originBody: "I have since helped international students learn Chinese and Chinese students learn English. Some spent a lot of time studying, yet still struggled to speak in real conversations. RAISA starts with that question.", originCaption: "Language matters most when people connect.",
    platformEyebrow: "02 / THE PLATFORM", platformTitle: "Know why you are learning before deciding how.", platformLead: "RAISA aims to guide the whole journey: set a meaningful goal, practice expression, see progress, and adjust what comes next.", principleOneTitle: "What do I want to do?", principleOneBody: "Use language for something real.", principleTwoTitle: "Why does it matter?", principleTwoBody: "Connect learning to my own life.", principleThreeTitle: "How do I express it?", principleThreeBody: "Understand how this language works.", platformNote: "Words and grammar matter. We also want learners to grasp the language's underlying logic and use what they know in conversation.",
    journeyEyebrow: "03 / A LEARNER'S JOURNEY", journeyTitle: "From a first sentence to a real conversation.", journeyGoal: "For example: give a clear five-minute self-introduction in Chinese.", journeyStepOne: "Set a goal", journeyStepOneDetail: "What do I want to say?", journeyStepTwo: "Prepare", journeyStepTwoDetail: "Learn useful expressions", journeyStepThree: "Speak", journeyStepThreeDetail: "Try them with others", journeyStepFour: "Reflect", journeyStepFourDetail: "Notice progress and gaps", journeyStepFive: "Move forward", journeyStepFiveDetail: "Adjust the next step",
    aiEyebrow: "04 / THE ROLE OF AI", aiTitle: "As learners progress, their learning should change too.", aiLead: "AI can practice with learners and help them see what has improved and where they need support.", aiActionOne: "Understand each learner's goal and starting point", aiActionTwo: "Find current difficulties through practice", aiActionThree: "Adjust what they learn next together", aiCaveat: "This is a direction we plan to test. Learners can always revise their goals and the suggestions they receive.", aiCaption: "Good learning changes as the learner does.",
    weeksEyebrow: "05 / WHAT WE WILL TEST", weeksTitle: "Four weeks to make this idea real enough to try.", weeksLead: "Build a prototype of the core learning journey, invite students on campus to try it, and improve it with their feedback.", weeksUnit: "weeks", weeksOutcomeOne: "A testable prototype", weeksOutcomeTwo: "Real student trials", weeksOutcomeThree: "Changes based on feedback",
    referencesEyebrow: "06 / PRODUCTS TO EXPLORE", referencesTitle: "Learn from what others have built.", referencesLead: "Explore existing approaches while keeping our own questions in mind.", referenceOne: "See how Chinese lessons become small, approachable steps.", referenceTwo: "See how AI conversation encourages learners to speak.", referenceThree: "See how pronunciation practice gives clear feedback.", referencesNote: "Real learners will tell us whether RAISA's approach actually helps.",
    joinEyebrow: "BUILD RAISA TOGETHER", joinTitle: "Help more people use the language they want to learn.", joinLead: "Everyone interested in this idea is welcome. We would especially like to meet people with experience in development, education, language learning, or outreach.", joinInvite: "Come talk with me after the presentation. Let's build it together.", downloadReport: "Download full report (Chinese Word)",
    previous: "Previous slide", next: "Next slide", fullscreen: "Enter fullscreen", exitFullscreen: "Exit fullscreen", cover: "Back to cover", chapterNav: "Chapter navigation", reportAria: "Download the full report, a Word document in Chinese",
  },
};

let current = 0;
let language = "zh";

function updateTheme() {
  document.body.classList.toggle("theme-dark", slides[current].classList.contains("slide-dark") || slides[current].classList.contains("slide-cover"));
}

function renderNav() {
  chapterNav.replaceChildren();
  copy[language].chapterNames.forEach((name, index) => {
    const button = document.createElement("button");
    button.className = "chapter-dot" + (index === current ? " is-active" : "");
    button.type = "button";
    button.setAttribute("aria-label", `${String(index + 1).padStart(2, "0")} / ${name}`);
    button.setAttribute("aria-current", index === current ? "step" : "false");
    button.title = name;
    const tooltip = document.createElement("span");
    tooltip.className = "dot-tooltip";
    tooltip.textContent = name;
    button.append(tooltip);
    button.addEventListener("click", () => goTo(index));
    chapterNav.append(button);
  });
}

function goTo(index) {
  if (index < 0 || index >= slides.length || index === current) return;
  slides[current].classList.remove("is-active");
  slides[current].setAttribute("aria-hidden", "true");
  slides[current].inert = true;
  current = index;
  slides[current].classList.add("is-active");
  slides[current].removeAttribute("aria-hidden");
  slides[current].inert = false;
  slides[current].scrollTop = 0;
  slideNumber.textContent = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  slideName.textContent = copy[language].chapterNames[current];
  previousButton.disabled = current === 0;
  nextButton.disabled = current === slides.length - 1;
  updateTheme();
  renderNav();
}

function setLanguage(nextLanguage) {
  if (!copy[nextLanguage]) return;
  language = nextLanguage;
  document.documentElement.lang = nextLanguage === "zh" ? "zh-CN" : "en";
  document.title = copy[nextLanguage].pageTitle;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = copy[nextLanguage][element.dataset.i18n];
  });
  document.querySelectorAll("[data-alt-zh]").forEach((image) => {
    image.alt = image.dataset[nextLanguage === "zh" ? "altZh" : "altEn"];
  });
  languageButtons.forEach((button) => {
    const selected = button.dataset.language === nextLanguage;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  previousButton.setAttribute("aria-label", copy[nextLanguage].previous);
  previousButton.title = copy[nextLanguage].previous;
  nextButton.setAttribute("aria-label", copy[nextLanguage].next);
  nextButton.title = copy[nextLanguage].next;
  document.querySelector(".brand").setAttribute("aria-label", copy[nextLanguage].cover);
  document.querySelector(".brand").title = copy[nextLanguage].cover;
  chapterNav.setAttribute("aria-label", copy[nextLanguage].chapterNav);
  document.querySelectorAll(".report-link, .download-button").forEach((link) => link.setAttribute("aria-label", copy[nextLanguage].reportAria));
  slides.forEach((slide, index) => slide.setAttribute("aria-label", copy[nextLanguage].chapterNames[index]));
  slideName.textContent = copy[nextLanguage].chapterNames[current];
  updateFullscreenLabel();
  renderNav();
}

function updateFullscreenLabel() {
  const label = copy[language][document.fullscreenElement ? "exitFullscreen" : "fullscreen"];
  fullscreenButton.setAttribute("aria-label", label);
  fullscreenButton.title = label;
}

document.querySelectorAll("[data-go]").forEach((button) => {
  button.addEventListener("click", () => goTo(Number(button.dataset.go)));
});
languageButtons.forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.language)));
previousButton.addEventListener("click", () => goTo(current - 1));
nextButton.addEventListener("click", () => goTo(current + 1));

fullscreenButton.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch (error) {
    console.warn("Fullscreen unavailable:", error);
  }
  updateFullscreenLabel();
});
document.addEventListener("fullscreenchange", updateFullscreenLabel);

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(event.key)) {
    event.preventDefault();
    goTo(current + 1);
  } else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key)) {
    event.preventDefault();
    goTo(current - 1);
  } else if (event.key === "Home") {
    event.preventDefault();
    goTo(0);
  } else if (event.key === "End") {
    event.preventDefault();
    goTo(slides.length - 1);
  }
});

let touchStart = null;
document.addEventListener("touchstart", (event) => {
  if (event.touches.length === 1) touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
}, { passive: true });
document.addEventListener("touchend", (event) => {
  if (!touchStart || event.changedTouches.length !== 1) return;
  const dx = event.changedTouches[0].clientX - touchStart.x;
  const dy = event.changedTouches[0].clientY - touchStart.y;
  touchStart = null;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) goTo(current + (dx < 0 ? 1 : -1));
}, { passive: true });

if (window.lucide) window.lucide.createIcons();
setLanguage("zh");
previousButton.disabled = true;
updateTheme();
