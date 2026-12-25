
"use strict";

/* ==========================================
   AI FREE VIDEO MAKER
   Corrected Main JavaScript
========================================== */

const $ = id => document.getElementById(id);

let lang = "ar";
let scenes = [];
let musicURL = null;
let voices = [];

/* ==========================================
   TRANSLATIONS
========================================== */

const dict = {
  ar: {
    eyebrow: "استوديو صناعة القصص بالفيديو",
    headline: "حوّلي قصتك إلى مشاهد سينمائية",
    sub: "اكتبي القصة وحوّليها إلى مشاهد سينمائية.",
    storyTitle: "قصتك",
    storyLabel: "اكتبي القصة أو الصقي النص هنا",
    genre: "نوع القصة",
    horror: "رعب وغموض",
    fantasy: "خيال",
    adventure: "مغامرة",
    history: "تاريخية",
    romance: "رومانسية",
    duration: "مدة كل مشهد",
    languageVoice: "لغة التعليق",
    makeScenes: "إنشاء المشاهد من القصة",
    splitHint: "سيتم تقسيم النص محليًا إلى مشاهد مقترحة.",
    safetyTitle: "ميثاق المحتوى النظيف",
    safetyText: "هذا الموقع مخصص للرعب والغموض والتاريخ والمغامرات والخيال والقصص العائلية. يُمنع المحتوى الإباحي والاستغلال الجنسي والإساءة أو استغلال الأطفال.",
    scenesTitle: "المشاهد السينمائية",
    emptyScenes: "ستظهر مشاهد قصتك هنا بعد الضغط على إنشاء المشاهد.",
    audioTitle: "الصوت والموسيقى",
    voiceLabel: "الصوت المتاح على جهازك",
    systemVoice: "صوت النظام الافتراضي",
    listen: "استمع إلى معاينة صوتية",
    voiceHint: "الأصوات تعتمد على المتصفح والجهاز. قد لا يتوفر صوت عربي نسائي على كل الأجهزة.",
    musicLabel: "أضيفي ملف موسيقى أو مؤثرات صوتية",
    musicHint: "اختاري ملفًا تملكين حق استخدامه.",
    exportTitle: "حفظ المشروع",
    downloadProject: "تحميل ملف المشروع",
    copyPrompts: "نسخ أوصاف المشاهد",
    important: "ملاحظة مهمة:",
    limitation: "هذه نسخة أولية مجانية. توليد فيديوهات AI فعلية وتصدير MP4 يحتاجان ربط خدمة خارجية.",
    footer: "نسخة تجريبية مجانية",
    emptyStory: "اكتبي قصتك أولًا.",
    created: "تم إنشاء المشاهد بنجاح!",
    copied: "تم نسخ أوصاف المشاهد.",
    downloaded: "تم تحميل ملف المشروع.",
    noScenes: "أنشئي المشاهد أولًا.",
    noSpeech: "المتصفح لا يدعم القراءة الصوتية.",
    speaking: "يتم تشغيل التعليق الصوتي...",
    finished: "انتهى التعليق الصوتي.",
    musicReady: "تم تحميل الموسيقى بنجاح.",
    musicError: "تعذر تشغيل ملف الموسيقى.",
    safetyError: "هذا المحتوى غير مسموح به.",
    copyError: "تعذر النسخ. حاولي مرة أخرى.",
    ready: "الموقع جاهز. اكتبي قصتك وابدئي!",
    scene: "المشهد",
    prompt: "وصف المشهد",
    narration: "التعليق الصوتي",
    error: "حدث خطأ. أعيدي تحميل الصفحة."
  },

  en: {
    eyebrow: "AI Story Video Studio",
    headline: "Turn your story into cinematic scenes",
    sub: "Write your story and transform it into cinematic scenes.",
    storyTitle: "Your Story",
    storyLabel: "Write or paste your story here",
    genre: "Story genre",
    horror: "Horror and Mystery",
    fantasy: "Fantasy",
    adventure: "Adventure",
    history: "Historical",
    romance: "Romance",
    duration: "Duration per scene",
    languageVoice: "Narration language",
    makeScenes: "Create Scenes",
    splitHint: "Your story will be divided locally into suggested scenes.",
    safetyTitle: "Safe Content Policy",
    safetyText: "This website is for horror, mystery, history, adventure, fantasy and family stories. Explicit sexual content and exploitation or abuse are prohibited.",
    scenesTitle: "Cinematic Scenes",
    emptyScenes: "Your scenes will appear here.",
    audioTitle: "Voice and Music",
    voiceLabel: "Available device voices",
    systemVoice: "Default system voice",
    listen: "Listen to narration",
    voiceHint: "Voices depend on your browser and device.",
    musicLabel: "Add music or sound effects",
    musicHint: "Choose audio you have permission to use.",
    exportTitle: "Save Project",
    downloadProject: "Download Project",
    copyPrompts: "Copy Scene Prompts",
    important: "Important:",
    limitation: "This is a free prototype. Real AI video generation and MP4 export require an external service.",
    footer: "Free Demo Version",
    emptyStory: "Please write your story first.",
    created: "Scenes created successfully!",
    copied: "Scene descriptions copied.",
    downloaded: "Project downloaded.",
    noScenes: "Create scenes first.",
    noSpeech: "Your browser does not support speech synthesis.",
    speaking: "Playing narration...",
    finished: "Narration finished.",
    musicReady: "Music loaded successfully.",
    musicError: "Unable to play the music file.",
    safetyError: "This content is not allowed.",
    copyError: "Unable to copy. Please try again.",
    ready: "Ready! Write your story to begin.",
    scene: "Scene",
    prompt: "Scene description",
    narration: "Narration",
    error: "An error occurred. Reload the page."
  },

  fr: {
    eyebrow: "Studio vidéo IA",
    headline: "Transformez votre histoire en scènes cinématographiques",
    sub: "Écrivez votre histoire et transformez-la en scènes.",
    storyTitle: "Votre histoire",
    storyLabel: "Écrivez ou collez votre histoire ici",
    genre: "Genre",
    horror: "Horreur et mystère",
    fantasy: "Fantastique",
    adventure: "Aventure",
    history: "Historique",
    romance: "Romance",
    duration: "Durée par scène",
    languageVoice: "Langue de narration",
    makeScenes: "Créer les scènes",
    splitHint: "Votre texte sera divisé localement en scènes.",
    safetyTitle: "Politique de contenu sûr",
    safetyText: "Ce site est destiné aux histoires d'horreur, de mystère, historiques, d'aventure, fantastiques et familiales. Les contenus sexuels explicites et l'exploitation sont interdits.",
    scenesTitle: "Scènes cinématographiques",
    emptyScenes: "Vos scènes apparaîtront ici.",
    audioTitle: "Voix et musique",
    voiceLabel: "Voix disponibles sur votre appareil",
    systemVoice: "Voix système par défaut",
    listen: "Écouter un aperçu",
    voiceHint: "Les voix dépendent de votre navigateur et appareil.",
    musicLabel: "Ajouter une musique ou des effets sonores",
    musicHint: "Choisissez un fichier que vous avez le droit d'utiliser.",
    exportTitle: "Enregistrer le projet",
    downloadProject: "Télécharger le projet",
    copyPrompts: "Copier les descriptions",
    important: "Important :",
    limitation: "Cette version est une démonstration gratuite. La génération vidéo IA réelle nécessite un service externe.",
    footer: "Version de démonstration gratuite",
    emptyStory: "Écrivez d'abord votre histoire.",
    created: "Scènes créées avec succès !",
    copied: "Descriptions copiées.",
    downloaded: "Projet téléchargé.",
    noScenes: "Créez d'abord les scènes.",
    noSpeech: "Votre navigateur ne prend pas en charge la synthèse vocale.",
    speaking: "Lecture de la narration...",
    finished: "Narration terminée.",
    musicReady: "Musique chargée avec succès.",
    musicError: "Impossible de lire la musique.",
    safetyError: "Ce contenu n'est pas autorisé.",
    copyError: "Impossible de copier.",
    ready: "Prêt ! Écrivez votre histoire.",
    scene: "Scène",
    prompt: "Description",
    narration: "Narration",
    error: "Une erreur est survenue. Rechargez la page."
  }
};

/* ==========================================
   TRANSLATION
========================================== */

function t(key) {
  return (dict[lang] && dict[lang][key]) ||
         dict.ar[key] ||
         key;
}

function setLanguage(language) {
  if (!dict[language]) return;

  lang = language;

  document.documentElement.lang = language;
  document.documentElement.dir =
    language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.getAttribute("data-i18n");

    if (dict[language][key]) {
      element.textContent = dict[language][key];
    }
  });

  const story = $("story");

  if (story) {
    if (language === "ar") {
      story.placeholder =
        "في ليلة هادئة، وصلت فتاة إلى قرية يابانية مهجورة...";
    } else if (language === "en") {
      story.placeholder =
        "On a quiet night, a girl arrived at an abandoned village...";
    } else {
      story.placeholder =
        "Une nuit calme, une fille arriva dans un village abandonné...";
    }
  }

  const title = document.querySelector("title");

  if (title) {
    title.textContent = t("headline");
  }

  renderScenes();
}

/* ==========================================
   STORY PROCESSING
========================================== */

function splitText(text) {
  return text
    .replace(/\r/g, "\n")
    .split(/\n+|(?<=[.!?؟。])\s+/)
    .map(sentence => sentence.trim())
    .filter(sentence => sentence.length > 0);
}

/* ==========================================
   CINEMATIC PROMPTS
========================================== */

function promptFor(text, genre) {
  const styles = {
    horror:
      "Cinematic horror atmosphere, mysterious shadows, suspenseful lighting, abandoned environments, realistic details",

    fantasy:
      "Magical fantasy world, beautiful cinematic landscapes, mysterious creatures, magical lighting",

    adventure:
      "Epic cinematic adventure, exploration, dramatic landscapes, dynamic camera movement",

    history:
      "Historically inspired cinematic scene, realistic costumes, historical architecture, authentic details",

    romance:
      "Emotional cinematic atmosphere, romantic scenery, expressive characters, beautiful soft lighting"
  };

  const style = styles[genre] || styles.horror;

  return (
    style +
    ". Create a cinematic video scene based on this story: " +
    text +
    ". High quality, detailed environment, coherent characters, 16:9 composition."
  );
}

/* ==========================================
   BASIC CONTENT CHECK
========================================== */

function containsDisallowedContent(text) {
  const patterns = [
    /child\s*pornography/i,
    /child\s*sexual\s*exploitation/i,
    /sexual\s*exploitation\s*of\s*children/i,
    /إباحية\s*الأطفال/,
    /استغلال\s*جنسي\s*للأطفال/
  ];

  return patterns.some(pattern => pattern.test(text));
}

/* ==========================================
   CREATE SCENES
========================================== */

function createScenes() {
  const storyElement = $("story");
  const genreElement = $("genre");
  const durationElement = $("duration");

  if (!storyElement) return;

  const story = storyElement.value.trim();

  if (!story) {
    setStatus(t("emptyStory"));
    storyElement.focus();
    return;
  }

  if (containsDisallowedContent(story)) {
    setStatus(t("safetyError"));
    return;
  }

  const sentences = splitText(story);

  if (!sentences.length) {
    setStatus(t("emptyStory"));
    return;
  }

  const genre = genreElement
    ? genreElement.value
    : "horror";

  const sceneDuration = durationElement
    ? Math.max(5, Number(durationElement.value) || 15)
    : 15;

  // One or two sentences per scene
  const sentencesPerScene = 2;

  scenes = [];

  for (
    let i = 0;
    i < sentences.length;
    i += sentencesPerScene
  ) {
    const sceneText = sentences
      .slice(i, i + sentencesPerScene)
      .join(" ");

    scenes.push({
      number: scenes.length + 1,
      text: sceneText,
      prompt: promptFor(sceneText, genre),
      duration: sceneDuration
    });
  }

  renderScenes();

  setStatus(
    t("created") + " (" + scenes.length + ")"
  );
}

/* ==========================================
   HTML PROTECTION
========================================== */

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return entities[character];
  });
}

/* ==========================================
   DISPLAY SCENES
========================================== */

function renderScenes() {
  const container = $("scenes");

  if (!container) return;

  if (!scenes.length) {
    container.classList.add("empty");
    container.textContent = t("emptyScenes");
    return;
  }

  container.classList.remove("empty");

  container.innerHTML = scenes.map(scene => `
    <article class="scene-card">

      <h3>
        ${escapeHtml(t("scene"))}
        ${scene.number}
      </h3>

      <p>${escapeHtml(scene.text)}</p>

      <strong>${escapeHtml(t("prompt"))}</strong>

      <p class="scene-prompt">
        ${escapeHtml(scene.prompt)}
      </p>

      <small>
        ${scene.duration} seconds
      </small>

    </article>
  `).join("");
}

/* ==========================================
   STATUS
========================================== */

function setStatus(message) {
  const status = $("status");

  if (status) {
    status.textContent = message;
  }
}

/* ==========================================
   VOICE SYSTEM
========================================== */

function loadVoices() {
  const select = $("voiceSelect");

  if (!select) return;

  if (!("speechSynthesis" in window)) {
    return;
  }

  voices = window.speechSynthesis.getVoices();

  const previousValue = select.value;

  select.innerHTML = "";

  const defaultOption = document.createElement("option");

  defaultOption.value = "";
  defaultOption.textContent = t("systemVoice");

  select.appendChild(defaultOption);

  voices.forEach((voice, index) => {
    const option = document.createElement("option");

    option.value = String(index);
    option.textContent =
      voice.name + " (" + voice.lang + ")";

    select.appendChild(option);
  });

  if (previousValue) {
    select.value = previousValue;
  }
}

/* ==========================================
   NARRATION
========================================== */

function getNarration() {
  if (scenes.length) {
    return scenes.map(scene => scene.text).join(". ");
  }

  const story = $("story");

  return story ? story.value.trim() : "";
}

function speak() {
  if (!("speechSynthesis" in window)) {
    setStatus(t("noSpeech"));
    return;
  }

  const text = getNarration();

  if (!text) {
    setStatus(t("emptyStory"));
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  const voiceLanguage = $("voiceLang")
    ? $("voiceLang").value
    : "ar";

  const languageCodes = {
    ar: "ar-SA",
    en: "en-US",
    fr: "fr-FR"
  };

  utterance.lang = languageCodes[voiceLanguage] || "ar-SA";

  const voiceSelect = $("voiceSelect");

  if (voiceSelect && voiceSelect.value !== "") {
    const selectedVoice = voices[Number(voiceSelect.value)];

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
  } else {
    const matchingVoice = voices.find(voice =>
      voice.lang.toLowerCase().startsWith(voiceLanguage)
    );

    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }
  }

  utterance.onstart = () => {
    setStatus(t("speaking"));
  };

  utterance.onend = () => {
    setStatus(t("finished"));
  };

  utterance.onerror = () => {
    setStatus(t("error"));
  };

  window.speechSynthesis.speak(utterance);
}

/* ==========================================
   MUSIC
========================================== */

function handleMusic() {
  const musicInput = $("music");
  const preview = $("musicPreview");

  if (!musicInput || !preview) return;

  const file = musicInput.files
    ? musicInput.files[0]
    : null;

  if (!file) return;

  if (!file.type.startsWith("audio/")) {
    setStatus(t("musicError"));
    return;
  }

  if (musicURL) {
    URL.revokeObjectURL(musicURL);
  }

  musicURL = URL.createObjectURL(file);

  preview.src = musicURL;
  preview.hidden = false;
  preview.load();

  setStatus(t("musicReady"));
}

/* ==========================================
   DOWNLOAD PROJECT
========================================== */

function downloadProject() {
  if (!scenes.length) {
    setStatus(t("noScenes"));
    return;
  }

  const project = {
    title: "AI Free Video Maker",
    language: lang,
    genre: $("genre") ? $("genre").value : "horror",
    narrationLanguage: $("voiceLang")
      ? $("voiceLang").value
      : "ar",
    scenes: scenes,
    createdAt: new Date().toISOString()
  };

  const blob = new Blob(
    [JSON.stringify(project, null, 2)],
    { type: "application/json;charset=utf-8" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "my-video-project.json";

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);

  setStatus(t("downloaded"));
}

/* ==========================================
   COPY PROMPTS
========================================== */

async function copyPrompts() {
  if (!scenes.length) {
    setStatus(t("noScenes"));
    return;
  }

  const text = scenes.map(scene =>
    t("scene") + " " + scene.number +
    "\n" + scene.prompt
  ).join("\n\n");

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const area = document.createElement("textarea");

      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";

      document.body.appendChild(area);
      area.select();

      const success = document.execCommand("copy");

      area.remove();

      if (!success) {
        throw new Error("Copy failed");
      }
    }

    setStatus(t("copied"));

  } catch (error) {
    console.error(error);
    setStatus(t("copyError"));
  }
}

/* ==========================================
   EVENT LISTENERS
========================================== */

function addButtonListener(id, callback) {
  const element = $(id);

  if (!element) {
    console.warn("Missing element:", id);
    return;
  }

  element.addEventListener("click", event => {
    event.preventDefault();

    try {
      callback();
    } catch (error) {
      console.error("Button error:", id, error);
      setStatus(t("error"));
    }
  });
}

/* ==========================================
   INITIALIZE WEBSITE
========================================== */

function initializeApp() {
  console.log("AI Free Video Maker started.");

  const languageSelect = $("language");

  if (languageSelect) {
    languageSelect.addEventListener("change", () => {
      setLanguage(languageSelect.value);
    });

    setLanguage(languageSelect.value || "ar");
  } else {
    setLanguage("ar");
  }

  addButtonListener("makeScenes", createScenes);
  addButtonListener("speak", speak);
  addButtonListener("download", downloadProject);
  addButtonListener("copyPrompts", copyPrompts);

  const musicInput = $("music");

  if (musicInput) {
    musicInput.addEventListener("change", handleMusic);
  }

  if ("speechSynthesis" in window) {
    loadVoices();

    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  setStatus(t("ready"));
}

/* ==========================================
   START APPLICATION
========================================== */

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeApp
  );
} else {
  initializeApp();
}

/* ==========================================
   ERROR REPORTING
========================================== */

window.addEventListener("error", event => {
  console.error("Application error:", event.message);
  setStatus(t("error"));
});
