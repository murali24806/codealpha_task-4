/* ============================================================
   Raaga Music Player — script.js
   ============================================================ */

"use strict";

/* ============================================================
   INTRO SPLASH — controller
   ============================================================ */
(function splashController() {
  const splash  = document.getElementById("intro-splash");
  const appRoot = document.getElementById("app-root");

  const DISMISS_AFTER = 3500; // ms — loader finishes ~3.3s, brief pause then exit

  function dismiss() {
    splash.classList.add("exiting");
    splash.addEventListener("animationend", () => {
      splash.style.display = "none";
      appRoot.classList.add("visible");
    }, { once: true });
  }

  window._splashTimer = setTimeout(dismiss, DISMISS_AFTER);

  // Tap/click anywhere to skip intro
  splash.addEventListener("click", () => {
    clearTimeout(window._splashTimer);
    dismiss();
  });
})();

/* ============================================================
   SONG LIST — ADD YOUR OWN SONGS HERE
   ============================================================
   Fields:
     id     → unique number (0, 1, 2 ...)
     title  → song name
     artist → artist name
     lang   → "te" | "en" | "hi"
     genre  → any label e.g. "Romantic", "Dance", "Sad"
     emoji  → fallback artwork emoji
     img    → "images/filename.jpg"  (leave "" if no image)
     color  → gradient for the card background
     bg     → single colour for glow
     dur    → "m:ss" duration
     src    → "songs/filename.mp3"

   FOLDER STRUCTURE:
   📁 my-music-player/
    ├── index.html
    ├── style.css
    ├── script.js
    ├── 📁 songs/   ← put your .mp3 files here
    └── 📁 images/  ← put your cover art here (jpg/png/webp)
   ============================================================ */

const SONGS = [

  /* ── Telugu Songs ── */
  {
    id:0, title:"Ee Manase", artist:"S.P.Balu",
    lang:"te", genre:"Romantic", emoji:"🌸",
    img:"images/tholiprema.jpg",
    color:"linear-gradient(135deg,#f72585,#7209b7)", bg:"#f72585",
    dur:"3:50", src:"songs/Ee manase.mp3"
  },
  {
    id:1, title:"GlobeTrotter", artist:"   Chaitanya Prasad, M.M. Keeravaani, Shruti Haasan, Kaala Bhairava",
    lang:"te", genre:"Classical", emoji:"🎶",
    img:"images/varanasi.jfif",
    color:"linear-gradient(135deg,#4cc9f0,#4361ee)", bg:"#4cc9f0",
    dur:"4:02", src:"songs/GlobeTrotter.mp3"
  },
  {
    id:2, title:"Dekhlenge Saala", artist:" Devi Sri Prasad, Vishal Dadlani, Haripriya, Bhaskarbhatla Ravikumar",
    lang:"te", genre:"Dance", emoji:"🎉",
    img:"images/usb.jfif",
    color:"linear-gradient(135deg,#f8961e,#f3722c)", bg:"#f8961e",
    dur:"3:28", src:"songs/Dekhlenge Saala.mp3"
  },
  {
    id:3, title:"Collar Ey Etthara", artist:" Devi Sri Prasad, Ram Miriyala, Kasarla Shyam",
    lang:"te", genre:"Item", emoji:"🔥",
    img:"images/usb.jfif ",
    color:"linear-gradient(135deg,#e63946,#c77dff)", bg:"#e63946",
    dur:"3:15", src:"songs/Collar Ey Etthara.mp3"
  },


   /* ── English Songs ── */
 
  {
    id:4, title:"baby", artist:" Justin Bieber",
    lang:"en", genre:"Synth-pop", emoji:"🌃",
    img:"images/justinbieber.jfif",
    color:"linear-gradient(135deg,#560bad,#b5179e)", bg:"#560bad",
    dur:"3:20", src:"songs/baby.mp3"
  },

  {
    id:5, title:"Shape of You", artist:"Ed Sheeran",
    lang:"en", genre:"Pop", emoji:"🎸",
    img:"images/ed sheeran",
    color:"linear-gradient(135deg,#06d6a0,#118ab2)", bg:"#06d6a0",
    dur:"3:54", src:"songs/shape of you.mp3"
  },
  {
    id:6, title:"Levitating", artist:"Dua Lipa",
    lang:"en", genre:"Disco-pop", emoji:"✨",
    img:"images/dua lipa.jfif",
    color:"linear-gradient(135deg,#7b2d8b,#4cc9f0)", bg:"#7b2d8b",
    dur:"3:23", src:"songs/levitating.mp3"
  },
  {
    id:7, title:"Stay", artist:"Justin Bieber",
    lang:"en", genre:"R&B", emoji:"💙",
    img:"images/justinbieber.jfif",
    color:"linear-gradient(135deg,#023e8a,#4cc9f0)", bg:"#023e8a",
    dur:"2:21", src:"songs/stay.mp3"
  },

  /* ── Hindi Songs ── */
  {
    id:8, title:"Kesariya", artist:"Arijit Singh",
    lang:"hi", genre:"Romantic", emoji:"🧡",
    img:"images/kesariyaimage.jpg",
    color:"linear-gradient(135deg,#e76f51,#f4a261)", bg:"#e76f51",
    dur:"4:28", src:"songs/kesariya.mp3"
  },
  {
    id:9, title:"papa meri jaan", artist:"Sonu Nigam,Harshavardhan Rameshwar",
    lang:"hi", genre:"feel", emoji:"🌙",
    img:"images/animal.jpg",
    color:"linear-gradient(135deg,#5c4033,#c77dff)", bg:"#5c4033",
    dur:"3:56", src:"songs/Papa Meri Jaan.mp3"
  },
  {
    id:10, title:"Shararat from dhurandhar", artist:"Jasmine Sandlas, Shashwat Sachdev, Madhubanti Bagchi",
    lang:"hi", genre:"Bollywood", emoji:"❤️",
    img:"images/dhurandhar.jpg",
    color:"linear-gradient(135deg,#c1121f,#f72585)", bg:"#c1121f",
    dur:"4:10", src:"songs/Shararat.mp3"
  },
  {
    id:11, title:"Apna Bana Le", artist:"Pritam",
    lang:"hi", genre:"Festive", emoji:"🎊",
    img:"images/apna bana le.jpg",
    color:"linear-gradient(135deg,#d4a017,#f72585)", bg:"#d4a017",
    dur:"3:33", src:"songs/Apna Bana Le.mp3"
  },

  /* ──────────────────────────────────────────────
     👇 ADD YOUR OWN SONGS BELOW — copy this block
     ────────────────────────────────────────────── */
  {
    id:12, title:"Your Song Name", artist:"Artist Name",
    lang:"te", genre:"Romantic", emoji:"🎵",
    img:"images/your-song.jpg",
    color:"linear-gradient(135deg,#f72585,#7209b7)", bg:"#f72585",
    dur:"3:45", src:"songs/your-song.mp3"
  },
  /* ── Copy the block above to add more songs ──
  {
    id:13, title:"Song Two", artist:"Artist Name",
    lang:"te", genre:"Dance", emoji:"🔥",
    img:"images/song-two.jpg",
    color:"linear-gradient(135deg,#f8961e,#f3722c)", bg:"#f8961e",
    dur:"4:00", src:"songs/song-two.mp3"
  },
  ── */

];

/* ============================================================
   PLAYER ENGINE — no need to edit below this line
   ============================================================ */

/* ── STATE ── */
let playlist   = [];
let currentIdx = 0;
let isPlaying  = false;
let shuffle    = false;
let repeat     = false;
let curLang    = "all";
let searchQuery = "";        // active search string

/* ── AUDIO ENGINE ── */
const audio = document.getElementById("audio-player");
audio.volume = 0.7;

/* ── DOM REFERENCES ── */
const DOM = {
  mainLayout   : document.getElementById("main-layout"),
  playlist     : document.getElementById("playlist"),
  plCount      : document.getElementById("pl-count"),
  plLabel      : document.getElementById("pl-label"),
  noResults    : document.getElementById("no-results"),
  upNext       : document.getElementById("up-next"),
  artwork      : document.getElementById("artwork"),
  artworkBg    : document.getElementById("artwork-bg"),
  songTitle    : document.getElementById("song-title"),
  songArtist   : document.getElementById("song-artist"),
  songTags     : document.getElementById("song-tags"),
  viz          : document.getElementById("viz"),
  curTime      : document.getElementById("cur-time"),
  totTime      : document.getElementById("tot-time"),
  progressBar  : document.getElementById("progress-bar"),
  progressFill : document.getElementById("progress-fill"),
  playBtn      : document.getElementById("play-btn"),
  shuffleBtn   : document.getElementById("shuffle-btn"),
  repeatBtn    : document.getElementById("repeat-btn"),
  prevBtn      : document.getElementById("prev-btn"),
  nextBtn      : document.getElementById("next-btn"),
  volSlider    : document.getElementById("vol"),
  langTabs     : document.querySelectorAll(".lang-tab"),
  searchInput  : document.getElementById("search-input"),
  searchClear  : document.getElementById("search-clear"),
};

/* ── HELPERS ── */

function fmtTime(sec) {
  if (isNaN(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function langBadge(lang) {
  const map = { te:["badge-te","TE"], en:["badge-en","EN"], hi:["badge-hi","HI"] };
  const [cls, label] = map[lang] || ["badge-te", lang.toUpperCase()];
  return `<span class="lang-badge ${cls}">${label}</span>`;
}

/*
  Wraps matching characters in <mark class="highlight">
  so they glow pink in the playlist when searching.
*/
function highlightMatch(text, query) {
  if (!query) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex   = new RegExp(`(${escaped})`, "gi");
  return text.replace(regex, `<span class="highlight">$1</span>`);
}

/*
  Returns the list of songs after applying:
    1. language filter
    2. search query  (matches title, artist, or genre)
*/
function getVisible() {
  let result = curLang === "all" ? playlist : playlist.filter(s => s.lang === curLang);

  if (searchQuery.trim()) {
    const q = searchQuery.trim().toLowerCase();
    result = result.filter(s =>
      s.title.toLowerCase().includes(q)  ||
      s.artist.toLowerCase().includes(q) ||
      s.genre.toLowerCase().includes(q)
    );
  }
  return result;
}

function currentSong() {
  return playlist[currentIdx] || playlist[0];
}

/* ── ARTWORK HELPERS ── */

function artworkHTML(s, includeVinyl = true) {
  const vinyl = includeVinyl ? `<div class="vinyl-rings"></div>` : "";
  if (s.img) {
    return `
      <img src="${s.img}" alt="${s.title}" class="art-img"
           onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
      <span class="art-emoji" style="display:none">${s.emoji}</span>
      ${vinyl}`;
  }
  return `<span class="art-emoji">${s.emoji}</span>${vinyl}`;
}

function thumbHTML(s) {
  if (s.img) {
    return `
      <img src="${s.img}" alt="${s.title}" class="thumb-img"
           onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
      <span class="thumb-emoji" style="display:none">${s.emoji}</span>`;
  }
  return `<span class="thumb-emoji">${s.emoji}</span>`;
}

/* ── SEARCH ENGINE ── */

function handleSearch() {
  searchQuery = DOM.searchInput.value;

  /* Show / hide clear button */
  DOM.searchClear.classList.toggle("visible", searchQuery.length > 0);

  /* Update header label */
  if (searchQuery.trim()) {
    DOM.plLabel.textContent = "Results";
  } else {
    DOM.plLabel.textContent = "Playlist";
  }

  renderPlaylist();
}

function clearSearch() {
  DOM.searchInput.value = "";
  searchQuery = "";
  DOM.searchClear.classList.remove("visible");
  DOM.plLabel.textContent = "Playlist";
  DOM.searchInput.focus();
  renderPlaylist();
}

/* ── RENDER FUNCTIONS ── */

function renderPlaylist() {
  const vis = getVisible();
  DOM.plCount.textContent = vis.length;

  /* Show "no results" panel when search returns nothing */
  const isEmpty = vis.length === 0;
  DOM.noResults.style.display  = isEmpty ? "flex" : "none";
  DOM.playlist.style.display   = isEmpty ? "none" : "block";

  if (isEmpty) return;

  const q = searchQuery.trim();

  DOM.playlist.innerHTML = vis.map(s => {
    const isActive = playlist.indexOf(s) === currentIdx;

    /* Highlight matching text in title and artist */
    const titleHtml  = highlightMatch(s.title,  q);
    const artistHtml = highlightMatch(s.artist, q);

    return `
      <div class="track-item${isActive ? " active" : ""}"
           data-idx="${playlist.indexOf(s)}" role="button" tabindex="0">
        <div class="track-thumb" style="background:${s.color}">
          ${thumbHTML(s)}
          <div class="play-overlay">▶</div>
        </div>
        <div class="track-info">
          <div class="track-name">${titleHtml}${langBadge(s.lang)}</div>
          <div class="track-artist">${artistHtml}</div>
        </div>
        <span class="track-dur">${s.dur}</span>
      </div>`;
  }).join("");

  DOM.playlist.querySelectorAll(".track-item").forEach(el => {
    el.addEventListener("click",   () => loadAndPlay(Number(el.dataset.idx)));
    el.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") loadAndPlay(Number(el.dataset.idx));
    });
  });
}

function renderUpNext() {
  const vis    = getVisible();
  const curPos = vis.findIndex(s => playlist.indexOf(s) === currentIdx);
  /* Up Next always uses the full unfiltered playlist so you always see something */
  const fullVis = curLang === "all" ? playlist : playlist.filter(s => s.lang === curLang);
  const fullPos = fullVis.findIndex(s => playlist.indexOf(s) === currentIdx);
  const next    = [...fullVis.slice(fullPos + 1), ...fullVis.slice(0, Math.max(0, fullPos))].slice(0, 4);

  DOM.upNext.innerHTML = next.map(s => `
    <div class="similar-card" data-idx="${playlist.indexOf(s)}" role="button" tabindex="0">
      <div class="similar-thumb" style="background:${s.color}">
        ${thumbHTML(s)}
      </div>
      <div class="similar-name">${s.title}</div>
      <div class="similar-artist">${s.artist}</div>
    </div>
  `).join("");

  DOM.upNext.querySelectorAll(".similar-card").forEach(el => {
    el.addEventListener("click",   () => loadAndPlay(Number(el.dataset.idx)));
    el.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") loadAndPlay(Number(el.dataset.idx));
    });
  });
}

function renderNowPlaying() {
  const s = currentSong();
  if (!s) return;

  DOM.artwork.innerHTML          = artworkHTML(s, true);
  DOM.artwork.style.background   = s.color;
  DOM.artworkBg.style.background = s.color;
  DOM.songTitle.textContent      = s.title;
  DOM.songArtist.textContent     = s.artist;
  DOM.totTime.textContent        = s.dur;

  const langLabel = { te:"Telugu", en:"English", hi:"Hindi" }[s.lang] || "Music";
  DOM.songTags.innerHTML = `
    <span class="tag tag-lang">${langLabel}</span>
    <span class="tag tag-genre">${s.genre}</span>
  `;
}

/* ── AUDIO PLAYBACK ── */

function setPlayingUI(playing) {
  DOM.playBtn.textContent      = playing ? "⏸" : "▶";
  DOM.playBtn.style.background = playing
    ? "linear-gradient(135deg,#7209b7,#f72585)"
    : "linear-gradient(135deg,#f72585,#7209b7)";
  DOM.viz.classList.toggle("active", playing);
  DOM.artwork.classList.toggle("playing", playing);
}

function togglePlay() {
  if (!currentSong()) return;
  if (isPlaying) {
    audio.pause();
  } else {
    if (!audio.src || audio.src === window.location.href) {
      audio.src = currentSong().src;
      audio.load();
    }
    audio.play().catch(() => {});
  }
}

function loadAndPlay(idx) {
  currentIdx = idx;
  const s    = currentSong();
  if (!s) return;

  DOM.progressFill.style.width = "0%";
  DOM.curTime.textContent      = "0:00";

  renderNowPlaying();
  renderPlaylist();
  renderUpNext();

  if (s.src) {
    audio.src = s.src;
    audio.load();
    audio.play().catch(() => {});
  }
}

function nextTrack() {
  /* Next always moves through the language-filtered list, ignoring search */
  const fullVis = curLang === "all" ? playlist : playlist.filter(s => s.lang === curLang);
  if (!fullVis.length) return;

  let nextSong;
  if (shuffle) {
    nextSong = fullVis[Math.floor(Math.random() * fullVis.length)];
  } else {
    const curPos = fullVis.findIndex(s => playlist.indexOf(s) === currentIdx);
    nextSong     = fullVis[(curPos + 1) % fullVis.length];
  }
  loadAndPlay(playlist.indexOf(nextSong));
}

function prevTrack() {
  if (audio.currentTime > 3) { audio.currentTime = 0; return; }
  const fullVis = curLang === "all" ? playlist : playlist.filter(s => s.lang === curLang);
  if (!fullVis.length) return;
  const curPos = fullVis.findIndex(s => playlist.indexOf(s) === currentIdx);
  const prev   = fullVis[(curPos - 1 + fullVis.length) % fullVis.length];
  loadAndPlay(playlist.indexOf(prev));
}

/* ── AUDIO EVENTS ── */

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  DOM.progressFill.style.width = ((audio.currentTime / audio.duration) * 100) + "%";
  DOM.curTime.textContent      = fmtTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
  DOM.totTime.textContent = fmtTime(audio.duration);
  const s = currentSong();
  if (s) s.dur = fmtTime(audio.duration);
  renderPlaylist();
});

audio.addEventListener("ended", () => {
  if (repeat) { audio.currentTime = 0; audio.play().catch(() => {}); }
  else nextTrack();
});

audio.addEventListener("play",  () => { isPlaying = true;  setPlayingUI(true);  });
audio.addEventListener("pause", () => { isPlaying = false; setPlayingUI(false); });

/* ── SEEK ── */
DOM.progressBar.addEventListener("click", e => {
  if (!audio.duration) return;
  const rect = DOM.progressBar.getBoundingClientRect();
  const pct  = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  audio.currentTime = pct * audio.duration;
});

/* ── VOLUME ── */
DOM.volSlider.addEventListener("input", function () {
  audio.volume = this.value / 100;
  this.style.setProperty("--vol-pct", this.value + "%");
});
DOM.volSlider.style.setProperty("--vol-pct", DOM.volSlider.value + "%");

/* ── SHUFFLE & REPEAT ── */
DOM.shuffleBtn.addEventListener("click", () => {
  shuffle = !shuffle;
  DOM.shuffleBtn.classList.toggle("active", shuffle);
});
DOM.repeatBtn.addEventListener("click", () => {
  repeat = !repeat;
  DOM.repeatBtn.classList.toggle("active", repeat);
});

/* ── TRANSPORT ── */
DOM.playBtn.addEventListener("click", togglePlay);
DOM.prevBtn.addEventListener("click", prevTrack);
DOM.nextBtn.addEventListener("click", nextTrack);

/* ── SEARCH EVENTS ── */
DOM.searchInput.addEventListener("input",  handleSearch);
DOM.searchClear.addEventListener("click",  clearSearch);

/* Pressing Escape clears search */
DOM.searchInput.addEventListener("keydown", e => {
  if (e.key === "Escape") clearSearch();
});

/* ── LANGUAGE TABS ── */
DOM.langTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    curLang = tab.dataset.lang;
    DOM.langTabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const fullVis      = curLang === "all" ? playlist : playlist.filter(s => s.lang === curLang);
    const stillVisible = fullVis.find(s => playlist.indexOf(s) === currentIdx);
    if (!stillVisible && fullVis.length) {
      currentIdx = playlist.indexOf(fullVis[0]);
      renderNowPlaying();
      audio.src = currentSong().src;
      audio.load();
    }

    /* Also re-run search within the new language */
    handleSearch();
    renderUpNext();
  });
});

/* ── KEYBOARD SHORTCUTS ── */
document.addEventListener("keydown", e => {
  /* Don't intercept when search box is focused */
  if (e.target === DOM.searchInput) return;

  switch (e.code) {
    case "Space":      e.preventDefault(); togglePlay(); break;
    case "ArrowRight": e.preventDefault(); nextTrack();  break;
    case "ArrowLeft":  e.preventDefault(); prevTrack();  break;
    case "KeyS":       DOM.shuffleBtn.click();           break;
    case "KeyR":       DOM.repeatBtn.click();            break;
    /* Press "/" to instantly focus the search box */
    case "Slash":
      e.preventDefault();
      DOM.searchInput.focus();
      break;
  }
});

/* ── INITIALISE ── */
(function init() {
  playlist = SONGS.filter(s => s.title !== "Your Song Name");
  renderNowPlaying();
  renderPlaylist();
  renderUpNext();
  if (playlist[0] && playlist[0].src) {
    audio.src = playlist[0].src;
    audio.load();
  }
})();
