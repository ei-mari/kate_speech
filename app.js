const STORAGE_KEY = "fermentation-speech-studio-state";

const SCRIPT_ITEMS = [
  { id: "line-01", tag: 4, text: "Japan is surrounded by the sea, so our ancestors always asked:", ipa: "/dʒəˈpæn ɪz səˈraʊndɪd baɪ ðə siː, soʊ aʊr ˈæn.ses.tɚz ˈɔːl.weɪz æskt/", audio: "audio/line-01.mp3" },
  { id: "line-02", tag: 4, text: "\"How can we keep fish fresh?\"", ipa: "/haʊ kæn wiː kiːp fɪʃ freʃ/", audio: "audio/line-02.mp3" },
  { id: "line-03", tag: 4, text: "The answer was fermentation.", ipa: "/ði ˈæn.sɚ wəz ˌfɝː.mənˈteɪ.ʃən/", audio: "audio/line-03.mp3" },
  { id: "line-04", tag: 4, text: "Today, we use vinegar, a product of fermentation.", ipa: "/təˈdeɪ, wiː juːz ˈvɪn.ɪ.ɡɚ, ə ˈprɑː.dʌkt əv ˌfɝː.mənˈteɪ.ʃən/", audio: "audio/line-04.mp3" },
  { id: "line-05", tag: 4, text: "We use it for seasoning the rice.", ipa: "/wiː juːz ɪt fɔːr ˈsiː.zən.ɪŋ ðə raɪs/", audio: "audio/line-05.mp3" },
  { id: "line-06", tag: 4, text: "It's just like your culture!", ipa: "/ɪts dʒʌst laɪk jʊr ˈkʌl.tʃɚ/", audio: "audio/line-06.mp3" },
  { id: "line-07", tag: 4, text: "You fermented meat and milk to make ham and cheese.", ipa: "/juː fɚˈmen.tɪd miːt ænd mɪlk tə meɪk hæm ænd tʃiːz/", audio: "audio/line-07.mp3" },
  { id: "line-08", tag: 4, text: "In Japan, we used it for seafood and soy beans for soy sauce or miso.", ipa: "/ɪn dʒəˈpæn, wiː juːzd ɪt fɔːr ˈsiː.fuːd ænd sɔɪ biːnz fɔːr sɔɪ sɔːs ɔːr ˈmiː.soʊ/", audio: "audio/line-08.mp3" },
  { id: "line-09", tag: 5, text: "This is a Ukiyo-e woodblock print from 200 years ago.", ipa: "/ðɪs ɪz ə ˌuːkiˈjoʊ eɪ ˈwʊd.blɑːk prɪnt frəm tuː ˈhʌn.drəd jɪrz əˈɡoʊ/", audio: "audio/line-09.mp3" },
  { id: "line-10", tag: 5, text: "It shows us so much about the culture back then.", ipa: "/ɪt ʃoʊz ʌs soʊ mʌtʃ əˈbaʊt ðə ˈkʌl.tʃɚ bæk ðen/", audio: "audio/line-10.mp3" },
  { id: "line-11", tag: 5, text: "What do you notice?", ipa: "/wʌt də juː ˈnoʊ.tɪs/", audio: "audio/line-11.mp3" },
  { id: "line-12", tag: 5, text: "The cherry blossoms are in full bloom, and people in beautiful Kimonos are enjoying a picnic.", ipa: "/ðə ˈtʃer.i ˈblɑː.səmz ɑːr ɪn fʊl bluːm, ænd ˈpiː.pəl ɪn ˈbjuː.t̬ə.fəl kɪˈmoʊ.noʊz ɑːr ɪnˈdʒɔɪ.ɪŋ ə ˈpɪk.nɪk/", audio: "audio/line-12.mp3" },
  { id: "line-13", tag: 5, text: "But look closely at the food.", ipa: "/bʌt lʊk ˈkloʊs.li æt ðə fuːd/", audio: "audio/line-13.mp3" },
  { id: "line-14", tag: 5, text: "Here is an interesting part:", ipa: "/hɪr ɪz ən ˈɪn.trə.stɪŋ pɑːrt/", audio: "audio/line-14.mp3" },
  { id: "line-15", tag: 5, text: "The sushi isn't lined up like it is today.", ipa: "/ðə ˈsuː.ʃi ˈɪz.ənt laɪnd ʌp laɪk ɪt ɪz təˈdeɪ/", audio: "audio/line-15.mp3" },
  { id: "line-16", tag: 5, text: "Instead, it's piled up high in a wooden tub!", ipa: "/ɪnˈsted, ɪts paɪld ʌp haɪ ɪn ə ˈwʊd.ən tʌb/", audio: "audio/line-16.mp3" },
  { id: "line-17", tag: 5, text: "Back then, we didn't have refrigerator.", ipa: "/bæk ðen, wiː ˈdɪd.ənt hæv rɪˈfrɪdʒ.ə.reɪ.t̬ɚ/", audio: "audio/line-17.mp3" },
  { id: "line-18", tag: 5, text: "Egg omelet (Tamago) and cooked Shrimp (Ebi) sushi were the most popular choices.", ipa: "/eɡ ˈɑːm.lət təˈmɑː.ɡoʊ ænd kʊkt ʃrɪmp ˈe.bi ˈsuː.ʃi wɚ ðə moʊst ˈpɑː.pjə.lɚ ˈtʃɔɪ.sɪz/", audio: "audio/line-18.mp3" },
  { id: "line-19", tag: 6, text: "Why did people eat with their hands?", ipa: "/waɪ dɪd ˈpiː.pəl iːt wɪð ðer hændz/", audio: "audio/line-19.mp3" },
  { id: "line-20", tag: 6, text: "There are two reasons.", ipa: "/ðer ɑːr tuː ˈriː.zənz/", audio: "audio/line-20.mp3" },
  { id: "line-21", tag: 6, text: "One, the size Edo period sushi was bigger.", ipa: "/wʌn, ðə saɪz ˈeɪ.doʊ ˈpɪr.i.əd ˈsuː.ʃi wəz ˈbɪ.ɡɚ/", audio: "audio/line-21.mp3" },
  { id: "line-22", tag: 6, text: "About twice the size of today's sushi.", ipa: "/əˈbaʊt twaɪs ðə saɪz əv təˈdeɪz ˈsuː.ʃi/", audio: "audio/line-22.mp3" },
  { id: "line-23", tag: 6, text: "It was too heavy and difficult to pick up with chopsticks, so people simply used their hands.", ipa: "/ɪt wəz tuː ˈhev.i ænd ˈdɪf.ə.kəlt tə pɪk ʌp wɪð ˈtʃɑːp.stɪks, soʊ ˈpiː.pəl ˈsɪm.pli juːzd ðer hændz/", audio: "audio/line-23.mp3" },
  { id: "line-24", tag: 6, text: "Two, the style sushi was the original street food.", ipa: "/tuː, ðə staɪl ˈsuː.ʃi wəz ði əˈrɪdʒ.ə.nəl striːt fuːd/", audio: "audio/line-24.mp3" },
  { id: "line-25", tag: 6, text: "People bought it at stalls and ate it quickly while standing. Using your hands was the fastest and most practical way.", ipa: "/ˈpiː.pəl bɔːt ɪt æt stɔːlz ænd eɪt ɪt ˈkwɪk.li waɪl ˈstæn.dɪŋ. ˈjuː.zɪŋ jʊr hændz wəz ðə ˈfæstɪst ænd moʊst ˈpræk.tɪ.kəl weɪ/", audio: "audio/line-25.mp3" },
  { id: "line-26", tag: 7, text: "1. Fish side down. When you dip sushi, only let the fish touch the sauce.", ipa: "/wʌn. fɪʃ saɪd daʊn. wen juː dɪp ˈsuː.ʃi, ˈoʊn.li let ðə fɪʃ tʌtʃ ðə sɔːs/", audio: "audio/line-26.mp3" },
  { id: "line-27", tag: 7, text: "2. Don't soak the rice.", ipa: "/tuː. doʊnt soʊk ðə raɪs/", audio: "audio/line-27.mp3" },
  { id: "line-28", tag: 7, text: "Be careful not to use too much soy sauce.", ipa: "/biː ˈker.fəl nɑːt tə juːz tuː mʌtʃ sɔɪ sɔːs/", audio: "audio/line-28.mp3" },
  { id: "line-29", tag: 7, text: "If the rice absorbs too much, it will fall apart and break.", ipa: "/ɪf ðə raɪs əbˈzɔːrbz tuː mʌtʃ, ɪt wɪl fɔːl əˈpɑːrt ænd breɪk/", audio: "audio/line-29.mp3" },
  { id: "line-30", tag: 7, text: "Just a little dip is perfect!", ipa: "/dʒʌst ə ˈlɪt̬.əl dɪp ɪz ˈpɝː.fɪkt/", audio: "audio/line-30.mp3" },
  { id: "line-31", tag: 7, text: "If you're right-handed, tilt the nigiri sushi to the left, so that the left side faces downward.", ipa: "/ɪf jʊr raɪt ˈhæn.dɪd, tɪlt ðə nɪˈɡɪr.i ˈsuː.ʃi tə ðə left, soʊ ðæt ðə left saɪd ˈfeɪ.sɪz ˈdaʊn.wɚd/", audio: "audio/line-31.mp3" },
  { id: "line-32", tag: 7, text: "Using your hand or chopsticks, only dip the fish part into the soy sauce.", ipa: "/ˈjuː.zɪŋ jʊr hænd ɔːr ˈtʃɑːp.stɪks, ˈoʊn.li dɪp ðə fɪʃ pɑːrt ˈɪn.tuː ðə sɔɪ sɔːs/", audio: "audio/line-32.mp3" }
];

const PASSAGES = [
  { tag: 4, title: "Fermentation Intro", audio: "audio/4.mp3" },
  { tag: 5, title: "Ukiyo-e And Sushi", audio: "audio/5.mp3" },
  { tag: 6, title: "Why Hands, Not Chopsticks", audio: "audio/6.mp3" },
  { tag: 7, title: "Sushi Etiquette B", audio: "audio/7.mp3" }
];

const MODES = [
  { id: "reading", label: "音読" },
  { id: "review", label: "復習" }
];

const state = loadState();
const player = new Audio();
player.preload = "none";

const modeSwitchEl = document.getElementById("mode-switch");
const passageSwitchEl = document.getElementById("passage-switch");
const modeContentEl = document.getElementById("mode-content");
const toastEl = document.getElementById("toast");

let toastTimer;

player.addEventListener("ended", () => {
  state.playingId = null;
  render();
});

player.addEventListener("error", () => {
  showToast(`音声が見つかりません。${getCurrentAssetLabel()} を確認してください。`);
  state.playingId = null;
  render();
});

modeSwitchEl.addEventListener("click", (event) => {
  const button = event.target.closest("[data-mode]");
  if (!button) {
    return;
  }
  state.mode = button.dataset.mode;
  saveState();
  render();
});

passageSwitchEl.addEventListener("change", (event) => {
  const select = event.target.closest("[data-passage-select]");
  if (!select) {
    return;
  }
  state.activeTag = Number(select.value);
  saveState();
  render();
});

modeContentEl.addEventListener("click", async (event) => {
  const actionEl = event.target.closest("[data-action]");
  if (!actionEl) {
    return;
  }

  const { action, id, tag } = actionEl.dataset;

  if (action === "toggle-ipa" && id) {
    state.revealedIpa[id] = !state.revealedIpa[id];
    saveState();
    render();
    return;
  }

  if (action === "toggle-favorite" && id) {
    state.favorites[id] = !state.favorites[id];
    saveState();
    render();
    return;
  }

  if (action === "play-line" && id) {
    await playAudio(id, "line");
    return;
  }

  if (action === "play-passage" && tag) {
    await playAudio(`tag-${String(tag).padStart(2, "0")}`, "passage", Number(tag));
  }
});

function render() {
  renderModeSwitch();
  renderPassageSwitch();

  if (state.mode === "review") {
    renderReviewMode();
    return;
  }

  renderReadingMode();
}

function renderModeSwitch() {
  modeSwitchEl.innerHTML = MODES.map((mode) => `
    <button class="mode-button ${state.mode === mode.id ? "active" : ""}" type="button" data-mode="${mode.id}">
      ${mode.label}
    </button>
  `).join("");
}

function renderPassageSwitch() {
  if (state.mode === "review") {
    passageSwitchEl.style.display = "none";
    passageSwitchEl.innerHTML = "";
    return;
  }

  passageSwitchEl.style.display = "grid";
  passageSwitchEl.innerHTML = `
    <label class="passage-switch-label" for="passage-select">Passage</label>
    <select class="passage-select" id="passage-select" data-passage-select>
      ${PASSAGES.map((passage) => `
        <option value="${passage.tag}" ${state.activeTag === passage.tag ? "selected" : ""}>
          Tag ${passage.tag} - ${passage.title}
        </option>
      `).join("")}
    </select>
  `;
}

function renderReadingMode() {
  const passage = getPassage(state.activeTag);
  const items = getItemsByTag(state.activeTag);
  const passageText = items.map((item) => item.text).join(" ");

  modeContentEl.innerHTML = `
    <div class="stack">
      <section class="panel-card">
        <div class="panel-top">
          <span class="tag-badge">Tag ${passage.tag}</span>
          <button class="icon-button ${isPassagePlaying(passage.tag) ? "active" : ""}" type="button" data-action="play-passage" data-tag="${passage.tag}">
            ${isPassagePlaying(passage.tag) ? "Playing" : "Play Passage"}
          </button>
        </div>
        <h2 class="panel-title">${passage.title}</h2>
        <p class="panel-text">${passageText}</p>
        <div class="passage-sentences">
          ${items.map((item, index) => renderPracticeLine(item, index)).join("")}
        </div>
      </section>
    </div>
  `;
}

function renderReviewMode() {
  const items = getFavoriteItems();

  if (!items.length) {
    modeContentEl.innerHTML = `
      <div class="empty-state">
        <h2>復習対象はまだありません</h2>
        <p>音読モードで ☆ を付けた英文が、ここに集まります。</p>
      </div>
    `;
    return;
  }

  modeContentEl.innerHTML = `
    <div class="stack">
      <section class="panel-card">
        <div class="panel-top">
          <span class="tag-badge">Starred</span>
          <span class="audio-hint">${items.length} lines</span>
        </div>
        <h2 class="panel-title">復習リスト</h2>
      </section>
      ${items.map((item, index) => renderPracticeLine(item, index, true)).join("")}
    </div>
  `;
}

function renderPracticeLine(item, index, showTag = false) {
  const isOpen = Boolean(state.revealedIpa[item.id]);
  const isPlaying = state.playingId === item.id;
  const isFavorite = Boolean(state.favorites[item.id]);

  return `
    <article class="passage-line-card">
      <div class="sentence-top">
        <div class="switch-row">
          <span class="line-id">${String(index + 1).padStart(2, "0")}.</span>
          ${showTag ? `<span class="tag-badge">Tag ${item.tag}</span>` : ""}
        </div>
        <div class="switch-row">
          <button class="icon-button ${isOpen ? "active" : ""}" type="button" data-action="toggle-ipa" data-id="${item.id}">
            ${isOpen ? "IPA Hide" : "IPA Show"}
          </button>
          <button class="icon-button ${isPlaying ? "active" : ""}" type="button" data-action="play-line" data-id="${item.id}">
            🎧
          </button>
          <button class="icon-button favorite-button ${isFavorite ? "active" : ""}" type="button" data-action="toggle-favorite" data-id="${item.id}">
            ${isFavorite ? "★" : "☆"}
          </button>
        </div>
      </div>
      <div class="passage-line">${item.text}</div>
      <div class="ipa-panel ${isOpen ? "open" : ""}">
        <p class="ipa-caption">Pronunciation</p>
        <p class="ipa-line">${item.ipa}</p>
      </div>
    </article>
  `;
}

async function playAudio(id, type, tag) {
  const source = type === "passage" ? getPassageAudio(tag) : getLineAudio(id);
  if (!source) {
    return;
  }

  try {
    if (player.src !== new URL(source, window.location.href).href) {
      player.src = source;
    }
    state.playingId = type === "passage" ? `tag-${String(tag).padStart(2, "0")}` : id;
    saveState();
    render();
    await player.play();
  } catch (error) {
    state.playingId = null;
    render();
    showToast(`再生できませんでした。${source} を確認してください。`);
  }
}

function getItemsByTag(tag) {
  return SCRIPT_ITEMS.filter((item) => item.tag === tag);
}

function getPassage(tag) {
  return PASSAGES.find((passage) => passage.tag === tag) || PASSAGES[0];
}

function getPassageAudio(tag) {
  return getPassage(tag)?.audio || null;
}

function getLineAudio(id) {
  return SCRIPT_ITEMS.find((item) => item.id === id)?.audio || null;
}

function getFavoriteItems() {
  return SCRIPT_ITEMS.filter((item) => Boolean(state.favorites[item.id]));
}

function isPassagePlaying(tag) {
  return state.playingId === `tag-${String(tag).padStart(2, "0")}`;
}

function getCurrentAssetLabel() {
  if (!state.playingId) {
    return "audio/4.mp3";
  }
  if (state.playingId.startsWith("tag-")) {
    const tag = Number(state.playingId.replace("tag-", ""));
    return getPassageAudio(tag) || "audio/4.mp3";
  }
  return getLineAudio(state.playingId) || "audio/line-01.mp3";
}

function loadState() {
  const fallback = {
    mode: "reading",
    activeTag: PASSAGES[0].tag,
    favorites: {},
    revealedIpa: {},
    playingId: null
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return fallback;
    }
    const parsed = { ...fallback, ...JSON.parse(raw), playingId: null };
    if (parsed.activeTag === 1) {
      parsed.activeTag = 4;
    }
    if (parsed.mode === "sentence" || parsed.mode === "radio") {
      parsed.mode = "reading";
    }
    if (!parsed.favorites) {
      parsed.favorites = {};
    }
    return parsed;
  } catch (error) {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    mode: state.mode,
    activeTag: state.activeTag,
    favorites: state.favorites,
    revealedIpa: state.revealedIpa
  }));
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

render();
