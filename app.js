"use strict";

/* =========================================
   AI FREE VIDEO MAKER
   Main JavaScript file
========================================= */

const translations = {
  ar: {
    title: "صانع الفيديو بالذكاء الاصطناعي",
    storyPlaceholder: "اكتبي قصتك هنا...",
    makeScenes: "إنشاء المشاهد",
    speak: "تشغيل التعليق الصوتي",
    download: "تحميل المشروع",
    copy: "نسخ أوصاف المشاهد",
    ready: "الموقع جاهز. اكتبي قصتك وابدئي!",
    empty: "يرجى كتابة قصة أولاً.",
    noScenes: "أنشئي المشاهد أولاً.",
    copied: "تم نسخ أوصاف المشاهد.",
    copyError: "تعذر النسخ. حاولي مرة أخرى.",
    speaking: "يتم تشغيل التعليق الصوتي...",
    noVoice: "ميزة الصوت غير متاحة في هذا المتصفح.",
    finished: "انتهى التعليق الصوتي.",
    musicReady: "تم تحميل الموسيقى. يمكنك الاستماع إليها.",
    musicError: "تعذر تشغيل ملف الموسيقى.",
    downloaded: "تم تحميل ملف المشروع بصيغة JSON.",
    scene: "المشهد",
    prompt: "وصف المشهد",
    duration: "المدة المقترحة",
    seconds: "ثانية",
    safety: "لا يمكن إنشاء هذا المحتوى. يرجى اختيار قصة مناسبة ونظيفة.",
    error: "حدث خطأ. أعيدي تحميل الصفحة وحاولي مجدداً."
  },

  en: {
    title: "AI Video Maker",
    storyPlaceholder: "Write your story here...",
    makeScenes: "Create Scenes",
    speak: "Play Narration",
    download: "Download Project",
    copy: "Copy Scene Prompts",
    ready: "Ready! Write your story to begin.",
    empty: "Please write a story first.",
    noScenes: "Create scenes first.",
    copied: "Scene prompts copied.",
    copyError: "Unable to copy. Please try again.",
    speaking: "Playing narration...",
    noVoice: "Speech is not supported by this browser.",
    finished: "Narration finished.",
    musicReady: "Music loaded successfully.",
    musicError: "Unable to play the music file.",
    downloaded: "Project downloaded as a JSON file.",
    scene: "Scene",
    prompt: "Scene description",
    duration: "Suggested duration",
    seconds: "seconds",
    safety: "This content cannot be processed. Please choose appropriate content.",
    error: "An error occurred. Reload the page and try again."
  },

  fr: {
    title: "Créateur vidéo IA",
    storyPlaceholder: "Écrivez votre histoire ici...",
    makeScenes: "Créer les scènes",
    speak: "Lire la narration",
    download: "Télécharger le projet",
    copy: "Copier les descriptions",
    ready: "Prêt ! Écrivez votre histoire.",
    empty: "Veuillez d'abord écrire une histoire.",
    noScenes: "Créez d'abord les scènes.",
    copied: "Descriptions copiées.",
    copyError: "Impossible de copier.",
    speaking: "Lecture de la narration...",
    noVoice: "La synthèse vocale n'est pas disponible.",
    finished: "Narration terminée.",
    musicReady: "Musique chargée avec succès.",
    musicError: "Impossible de lire la musique.",
    downloaded: "Projet téléchargé au format JSON.",
    scene: "Scène",
    prompt: "Description de la scène",
    duration: "Durée suggérée",
    seconds: "secondes",
    safety: "Ce contenu ne peut pas être traité. Veuillez choisir un contenu approprié.",
    error: "Une erreur est survenue. Rechargez la page."
  }
};

let currentLanguage = "ar";
let generatedScenes = [];
let currentMusicUrl = null;
let availableVoices = [];

/* =========================================
   ELEMENTS
========================================= */

function getElement(id) {
  return document.getElementById(id);
}

function setStatus(message) {
  const status = getElement("status");
  if (status) status.textContent = message;
}

/* =========================================
   LANGUAGE
========================================= */

function translate(key) {
  return translations[currentLanguage][key] ||
         translations.ar[key] ||
         key;
}

function setLanguage(language) {
  if (!translations[language]) return;

  currentLanguage = language;

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.getAttribute("data-i18n");
    if (translations[language][key]) {
      element.textContent = translations[language][key];
    }
  });

  const story = getElement("story");

  if (story) {
    story.placeholder = translate("storyPlaceholder");
  }

  const title = document.querySelector("title");

  if (title) {
    title.textContent = translate("title");
  }

  renderScenes();
}

/* =========================================
   STORY PROCESSING
========================================= */

function splitText(text) {
  return text
    .replace(/\r/g, "\n")
    .split(/[.!?؟。\n]+/)
    .map(sentence => sentence.trim())
    .filter(sentence => sentence.length > 0);
}

function getGenreDescription(genre) {
  const descriptions = {
    horror: "Dark cinematic horror atmosphere, suspenseful lighting, mysterious shadows and realistic environments.",
    mystery: "Cinematic mystery atmosphere, hidden clues, dramatic lighting and suspenseful environments.",
    fantasy: "Magical fantasy world, beautiful cinematic landscapes, mysterious creatures and magical lighting.",
    adventure: "Epic cinematic adventure, exploration, dramatic landscapes and exciting atmosphere.",
    history: "Historically inspired cinematic environment, realistic architecture, period clothing and authentic details.",
    romance: "Emotional cinematic atmosphere, beautiful lighting, expressive characters and romantic scenery."
  };

  return descriptions[genre] || descriptions.mystery;
}

function promptFor(sentence, genre) {
  const visualStyle = getGenreDescription(genre);

  return (
    visualStyle +
    " Create a cinematic video scene based on this story: " +
    sentence +
    ". High-quality visuals, detailed environment, cinematic camera movement, coherent characters, 16:9 composition."
  );
}

/* =========================================
   BASIC CONTENT CHECK
========================================= */

function containsDisallowedContent(text) {
  const blockedTerms = [
    "child pornography",
    "sexual exploitation of children",
    "استغلال جنسي للأطفال",
    "إباحية الأطفال"
  ];

  const normalized = text.toLowerCase();

  return blockedTerms.some(term => normalized.includes(term));
}

/* =========================================
   CREATE SCENES
========================================= */

function createScenes() {
  const storyElement = getElement("story");
  const genreElement = getElement("genre");
  const durationElement = getElement("duration");

  if (!storyElement) return;

  const story = storyElement.value.trim();

  if (!story) {
    setStatus(translate("empty"));
    return;
  }

  if (containsDisallowedContent(story)) {
    setStatus(translate("safety"));
    return;
  }

  const sentences = splitText(story);

  if (sentences.length === 0) {
    setStatus(translate("empty"));
    return;
  }

  const genre = genreElement ? genreElement.value : "mystery";
  const totalDuration = durationElement
    ? Math.max(15, Number(durationElement.value) || 60)
    : 60;

  const sceneCount = Math.min(
    sentences.length,
    Math.max(1, Math.ceil(totalDuration / 15))
  );

  const sentencesPerScene = Math.ceil(sentences.length / sceneCount);
  const sceneDuration = Math.max(5, Math.round(totalDuration / sceneCount));

  generatedScenes = [];

  for (let i = 0; i < sentences.length; i += sentencesPerScene) {
    const sceneText = sentences
      .slice(i, i + sentencesPerScene)
      .join(". ");

    generatedScenes.push({
      number: generatedScenes.length + 1,
      text: sceneText,
      prompt: promptFor(sceneText, genre),
      duration: sceneDuration
    });
  }

  renderScenes();

  setStatus(
    currentLanguage === "ar"
      ? "تم إنشاء " + generatedScenes.length + " مشاهد بنجاح!"
      : currentLanguage === "fr"
        ? generatedScenes.length + " scènes créées avec succès !"
        : generatedScenes.length + " scenes created successfully!"
  );
}

/* =========================================
   HTML SAFETY
========================================= */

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

/* =========================================
   DISPLAY SCENES
========================================= */

function renderScenes() {
  const container = getElement("scenes");

  if (!container) return;

  if (generatedScenes.length === 0) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = generatedScenes.map(scene => `
    <article class="scene-card">
      <h3>${escapeHtml(translate("scene"))} ${scene.number}</h3>

      <p>${escapeHtml(scene.text)}</p>

      <h4>${escapeHtml(translate("prompt"))}</h4>

      <p class="scene-prompt">
        ${escapeHtml(scene.prompt)}
      </p>

      <small>
        ${escapeHtml(translate("duration"))}:
        ${scene.duration}
        ${escapeHtml(translate("seconds"))}
      </small>
    </article>
  `).join("");
}

/* =========================================
   VOICE SELECTION
========================================= */

function loadVoices() {
  const select = getElement("voiceSelect");

  if (!select) return;

  if (!("speechSynthesis" in window)) {
    select.innerHTML = "";
    return;
  }

  availableVoices = window.speechSynthesis.getVoices();

  select.innerHTML = "";

  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent =
    currentLanguage === "ar"
      ? "الصوت الافتراضي"
      : currentLanguage === "fr"
        ? "Voix par défaut"
        : "Default voice";

  select.appendChild(defaultOption);

  availableVoices.forEach((voice, index) => {
    const option = document.createElement("option");

    option.value = String(index);
    option.textContent = voice.name + " (" + voice.lang + ")";

    select.appendChild(option);
  });
}

function getNarration() {
  return generatedScenes
    .map(scene => scene.text)
    .join(". ");
}

/* =========================================
   TEXT TO SPEECH
========================================= */

function speak() {
  if (!("speechSynthesis" in window)) {
    setStatus(translate("noVoice"));
    return;
  }

  const narration = getNarration();

  if (!narration) {
    setStatus(translate("noScenes"));
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(narration);

  const languageElement = getElement("voiceLang");

  const language = languageElement
    ? languageElement.value
    : currentLanguage;

  const languageCodes = {
    ar: "ar",
    en: "en",
    fr: "fr"
  };

  utterance.lang = languageCodes[language] || "ar";

  const voiceSelect = getElement("voiceSelect");

  if (voiceSelect && voiceSelect.value !== "") {
    const selectedVoice = availableVoices[
      Number(voiceSelect.value)
    ];

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
  } else {
    const matchingVoice = availableVoices.find(voice =>
      voice.lang.toLowerCase().startsWith(utterance.lang)
    );

    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }
  }

  utterance.onstart = () => {
    setStatus(translate("speaking"));
  };

  utterance.onend = () => {
    setStatus(translate("finished"));
  };

  utterance.onerror = () => {
    setStatus(translate("error"));
  };

  window.speechSynthesis.speak(utterance);
}

/* =========================================
   MUSIC
========================================= */

function handleMusic() {
  const musicInput = getElement("music");
  const preview = getElement("musicPreview");

  if (!musicInput || !preview) return;

  const file = musicInput.files && musicInput.files[0];

  if (!file) return;

  if (!file.type.startsWith("audio/")) {
    setStatus(translate("musicError"));
    return;
  }

  if (currentMusicUrl) {
    URL.revokeObjectURL(currentMusicUrl);
  }

  currentMusicUrl = URL.createObjectURL(file);

  preview.src = currentMusicUrl;
  preview.load();

  setStatus(translate("musicReady"));
}

/* =========================================
   DOWNLOAD PROJECT
========================================= */

function downloadProject() {
  if (generatedScenes.length === 0) {
    setStatus(translate("noScenes"));
    return;
  }

  const project = {
    title: "AI Free Video Maker Project",
    language: currentLanguage,
    createdAt: new Date().toISOString(),
    scenes: generatedScenes
  };

  const blob = new Blob(
    [JSON.stringify(project, null, 2)],
    { type: "application/json;charset=utf-8" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "ai-video-project.json";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);

  setStatus(translate("downloaded"));
}

/* =========================================
   COPY PROMPTS
========================================= */

async function copyPrompts() {
  if (generatedScenes.length === 0) {
    setStatus(translate("noScenes"));
    return;
  }

  const textToCopy = generatedScenes
    .map(scene =>
      "Scene " + scene.number + "\n" + scene.prompt
    )
    .join("\n\n");

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(textToCopy);
    } else {
      const textarea = document.createElement("textarea");

      textarea.value = textToCopy;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";

      document.body.appendChild(textarea);
      textarea.select();

      const successful = document.execCommand("copy");

      textarea.remove();

      if (!successful) throw new Error("Copy failed");
    }

    setStatus(translate("copied"));
  } catch (error) {
    setStatus(translate("copyError"));
  }
}

/* =========================================
   SAFE EVENT LISTENERS
========================================= */

function addClickListener(id, callback) {
  const element = getElement(id);

  if (element) {
    element.addEventListener("click", event => {
      event.preventDefault();

      try {
        callback();
      } catch (error) {
        console.error(error);
        setStatus(translate("error"));
      }
    });
  }
}

function initializeApp() {
  const languageSelect = getElement("language");

  if (languageSelect) {
    languageSelect.addEventListener("change", () => {
      setLanguage(languageSelect.value);
    });

    setLanguage(languageSelect.value || "ar");
  } else {
    setLanguage("ar");
  }

  addClickListener("makeScenes", createScenes);
  addClickListener("speak", speak);
  addClickListener("download", downloadProject);
  addClickListener("copyPrompts", copyPrompts);

  const musicInput = getElement("music");

  if (musicInput) {
    musicInput.addEventListener("change", handleMusic);
  }

  if ("speechSynthesis" in window) {
    loadVoices();

    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  setStatus(translate("ready"));
}

/* =========================================
   START
========================================= */

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}

/* Report unexpected JavaScript errors */
window.addEventListener("error", () => {
  setStatus(translate("error"));
});
