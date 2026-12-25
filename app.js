
const $ = id => document.getElementById(id);

let scenes = [];
let lang = "ar";
let musicURL = null;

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
    scene: "المشهد",
    prompt: "وصف المشهد",
    narration: "التعليق الصوتي"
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
    scene: "Scene",
    prompt: "Scene description",
    narration: "Narration"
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
    scene: "Scène",
    prompt: "Description",
    narration: "Narration"
  }
};

function t(key) {
  return dict[lang][key] || key;
}

function setLanguage(value) {
  lang = value;

  document.documentElement.lang = value;
  document.documentElement.dir = value === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (dict[value][key]) {
      element.textContent = dict[value][key];
    }
  });

  $("story").placeholder = value === "ar"
    ? "في ليلة هادئة، وصلت فتاة إلى قرية يابانية مهجورة..."
    : value === "en"
      ? "On a quiet night, a girl arrived at an abandoned village..."
      : "Une nuit calme, une fille arriva dans un village abandonné...";

  renderScenes();
}

function splitText(text, duration) {
  const sentences = text
    .replace(/\n+/g, " ")
    .split(/(?<=[.!?؟。])\s+/)
    .map(s => s.trim())
    .filter(Boolean);

  const result = [];
  const sentencesPerScene = Math.max(1, Math.floor(Number(duration) / 5));

  for (let i = 0; i < sentences.length; i += sentencesPerScene) {
    result.push(sentences.slice(i, i + sentencesPerScene).join(" "));
  }

  return result;
}

function promptFor(text, genre) {
  const styles = {
    horror: "cinematic horror atmosphere, mysterious shadows, suspense, dramatic lighting",
    fantasy: "cinematic fantasy world, magical atmosphere, beautiful environments",
    adventure: "cinematic adventure, dramatic landscape, dynamic composition",
    history: "historically inspired cinematic scene, realistic costumes and architecture",
    romance: "cinematic romantic atmosphere, emotional expressions, soft lighting"
  };

  return `${styles[genre] || styles.adventure}. ${text}. High quality cinematic composition, detailed environment, 16:9 aspect ratio.`;
}

function containsDisallowedContent(text) {
  const patterns = [
    /pornograph/i,
    /child\s*(sexual|exploitation)/i,
    /sexual\s*exploitation/i,
    /استغلال\s*جنسي/,
    /إباحية/,
    /اعتداء\s*جنسي/
  ];

  return patterns.some(pattern => pattern.test(text));
}

function createScenes() {
  const story = $("story").value.trim();

  if (!story) {
    $("status").textContent = t("emptyStory");
    return;
  }

  if (containsDisallowedContent(story)) {
    $("status").textContent = "هذا المحتوى غير مسموح به.";
    return;
  }

  const pieces = splitText(story, $("duration").value);

  scenes = pieces.map((piece, index) => ({
    number: index + 1,
    text: piece,
    prompt: promptFor(piece, $("genre").value)
  }));

  renderScenes();
  $("status").textContent = t("created");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function renderScenes() {
  const container = $("scenes");

  if (!scenes.length) {
    container.classList.add("empty");
    container.textContent = t("emptyScenes");
    return;
  }

  container.classList.remove("empty");

  container.innerHTML = scenes.map(scene => `
    <article class="scene-card">
      <h3>${t("scene")} ${scene.number}</h3>
      <p>${escapeHtml(scene.text)}</p>
      <strong>${t("prompt")}</strong>
      <p>${escapeHtml(scene.prompt)}</p>
    </article>
  `).join("");
}

function getNarration() {
  if (scenes.length) {
    return scenes.map(scene => scene.text).join(" ");
  }

  return $("story").value.trim();
}

function loadVoices() {
  if (!("speechSynthesis" in window)) return;

  const select = $("voiceSelect");

  function update() {
    const voices = speechSynthesis.getVoices();
    const previous = select.value;

    select.innerHTML = "";

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = t("systemVoice");
    select.appendChild(defaultOption);

    voices.forEach((voice, index) => {
      const option = document.createElement("option");
      option.value = String(index);
      option.textContent = `${voice.name} (${voice.lang})`;
      select.appendChild(option);
    });

    if (previous) select.value = previous;
  }

  update();
  speechSynthesis.onvoiceschanged = update;
}

function speak() {
  const text = getNarration();

  if (!text) {
    $("status").textContent = t("emptyStory");
    return;
  }

  if (!("speechSynthesis" in window)) {
    $("status").textContent = t("noSpeech");
    return;
  }

  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const voices = speechSynthesis.getVoices();
  const selectedIndex = $("voiceSelect").value;
  const voiceLanguage = $("voiceLang").value;

  utterance.lang = voiceLanguage === "ar"
    ? "ar-SA"
    : voiceLanguage === "fr"
      ? "fr-FR"
      : "en-US";

  if (selectedIndex !== "") {
    utterance.voice = voices[Number(selectedIndex)];
  } else {
    const matchingVoice = voices.find(voice =>
      voice.lang.toLowerCase().startsWith(voiceLanguage)
    );

    if (matchingVoice) utterance.voice = matchingVoice;
  }

  speechSynthesis.speak(utterance);
}

function handleMusic() {
  const file = $("music").files[0];

  if (!file) return;

  if (musicURL) URL.revokeObjectURL(musicURL);

  musicURL = URL.createObjectURL(file);

  $("musicPreview").src = musicURL;
  $("musicPreview").hidden = false;
}

function downloadProject() {
  if (!scenes.length) {
    $("status").textContent = t("noScenes");
    return;
  }

  const project = {
    title: "AI Free Video Maker",
    genre: $("genre").value,
    duration: Number($("duration").value),
    narrationLanguage: $("voiceLang").value,
    scenes: scenes,
    createdAt: new Date().toISOString()
  };

  const blob = new Blob(
    [JSON.stringify(project, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "my-video-project.json";
  link.click();

  URL.revokeObjectURL(url);

  $("status").textContent = t("downloaded");
}

async function copyPrompts() {
  if (!scenes.length) {
    $("status").textContent = t("noScenes");
    return;
  }

  const text = scenes.map(scene =>
    `${t("scene")} ${scene.number}\n${scene.prompt}`
  ).join("\n\n");

  try {
    await navigator.clipboard.writeText(text);
    $("status").textContent = t("copied");
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();

    $("status").textContent = t("copied");
  }
}

// Buttons and controls

$("language").addEventListener("change", event => {
  setLanguage(event.target.value);
});

$("makeScenes").addEventListener("click", createScenes);

$("speak").addEventListener("click", speak);

$("music").addEventListener("change", handleMusic);

$("download").addEventListener("click", downloadProject);

$("copyPrompts").addEventListener("click", copyPrompts);

// Initial setup

setLanguage("ar");
loadVoices();
