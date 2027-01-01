
  // N02-F03: show the latest published version + APK SHA-256 from
  // version.json (kept current by the publish-version-json workflow).
  // Stays hidden if the manifest cannot be loaded.
  (function () {
    fetch("version.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (v) {
        if (!v || !v.version || !v.sha256) return;
        var versionEl = document.getElementById("release-version");
        var shaEl = document.getElementById("release-sha");
        var metaEl = document.getElementById("release-meta");
        if (!versionEl || !shaEl || !metaEl) return;
        versionEl.textContent = "v" + v.version;
        shaEl.textContent = v.sha256;
        // NOI-01: VT link + whats-new title follow the manifest,
        // never a hardcoded previous release.
        var vtEl = document.getElementById("vt-link");
        if (vtEl) vtEl.href = "https://www.virustotal.com/gui/file/" + v.sha256;
        document.querySelectorAll("[data-i18n='whatsTitle']").forEach(function (el) {
          el.textContent = el.textContent.replace(/v[0-9.]+/, "v" + v.version);
        });
        metaEl.hidden = false;
        // X-03: the closing "Get the latest APK" button promises the
        // file itself — point it at the manifest's direct asset URL.
        // The static href (the latest-release page) stays as the
        // fallback when this fetch fails or names no URL.
        var downloadEl = document.getElementById("download-apk");
        if (v.apkUrl && downloadEl) {
          downloadEl.href = v.apkUrl;
        }
      })
      .catch(function () {});
  })();

(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");

  function setTheme(theme) {
    root.dataset.theme = theme;
    const isDark = theme === "dark";

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute("content", isDark ? "#121212" : "#ffffff");
    }

    if (themeIcon) themeIcon.textContent = isDark ? "☼" : "◐";
    if (themeLabel) {
      themeLabel.textContent = window.__noisegraphT
        ? window.__noisegraphT(isDark ? "themeLight" : "themeDark")
        : (isDark ? "Light" : "Dark");
    }

    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        window.__noisegraphT
          ? window.__noisegraphT(isDark ? "themeToLight" : "themeToDark")
          : (isDark ? "Switch to light mode" : "Switch to dark mode")
      );
    }
  }

  if (themeToggle) {
    let initialTheme = "light";

    try {
      initialTheme = localStorage.getItem("noisegraph-theme") || root.dataset.theme || "light";
    } catch (error) {
      // Theme switching still works when storage is unavailable.
    }

    setTheme(initialTheme);
    themeToggle.addEventListener("click", function () {
      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      setTheme(nextTheme);

      try {
        localStorage.setItem("noisegraph-theme", nextTheme);
      } catch (error) {
        // Keep the current theme for this page view.
      }
    });
  }

  const menuToggle = document.getElementById("mobile-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        window.__noisegraphT
          ? window.__noisegraphT(isOpen ? "menuClose" : "menuOpen")
          : (isOpen ? "Close navigation" : "Open navigation")
      );
      menuToggle.querySelector("span").textContent = isOpen ? "×" : "☰";
    });

    navLinks.querySelectorAll("a, button").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute(
          "aria-label",
          window.__noisegraphT ? window.__noisegraphT("menuOpen") : "Open navigation"
        );
        menuToggle.querySelector("span").textContent = "☰";
      });
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  window.__noisegraphRefreshChrome = function () {
    setTheme(root.dataset.theme === "dark" ? "dark" : "light");
  };
})();

// Bilingual EN/ID: dictionary-driven text swap. Initial language is
// resolved in the inline head script (stored choice, else browser
// language) so first paint already carries data-lang; this block
// applies the strings and wires the nav toggle.
(function () {
  var I18N = {
  "en": {
    "docTitle": "Noisegraph — Offline Android Music Player for Your Library",
    "metaDesc": "Noisegraph is a free offline music player for Android. Play your local library with synced lyrics, EQ, crossfade and AutoMix — no ads.",
    "skip": "Skip to content",
    "navFeatures": "Features",
    "navWhatsNew": "What's new",
    "announcementLabel": "Open build",
    "announcementText": "Android music player / Built around your library",
    "heroTitle": "Offline Android music player<br>for your local library.",
    "heroCopy": "Noisegraph is a music player for the collection already on your device. A focused listening experience with synced lyrics, expressive artwork, detailed sound controls, and thoughtful transitions—without getting between you and the music.",
    "heroCta": "Explore the build repo ↗",
    "heroNote3": "Build in the open",
    "releaseLabel": "Android APK · GitHub Releases · ARM64",
    "releaseCode": "<span>$</span> Download the latest available Noisegraph build<br><span>→ Check release notes for changes and compatibility</span>",
    "viewReleases": "View releases ↗",
    "latestVersion": "Latest version",
    "vtScan": "VirusTotal scan for this APK ↗",
    "featuresKicker": "What it's about",
    "featuresTitle": "Less noise. More listening.",
    "featuresIntro": "Built for people who keep their music close and care about how one song gives way to the next.",
    "c1i": "[01] / LIBRARY",
    "c1h": "Your local music, organized.",
    "c1p": "Browse songs, albums, artists, and playlists from your device. Search and library controls keep your own collection at the center.",
    "c1t": "Local files · Search · Playlists",
    "c2i": "[02] / NOW PLAYING",
    "c2h": "A player that feels alive.",
    "c2p": "An animated artwork blur backdrop that breathes with the music, framed or edge-to-edge — or switch to Y2K mograph, where your lyrics become living poster art: oversized type, sparkles, rings and sticker-like marks in the artwork's own accent color, moving with the song like a turn-of-the-millennium motion graphic.",
    "c2t": "Artwork blur · Y2K mograph · Cover style",
    "c3i": "[03] / LYRICS",
    "c3h": "Lyrics in sync with the song.",
    "c3p": "Open the lyrics overlay for playback-synced lines and karaoke-style highlighting. Lyrics can come from embedded, local, and supported online sources.",
    "c3t": "Synced lyrics · Karaoke",
    "c4i": "[04] / EQUALIZER",
    "c4h": "Shape the sound your way.",
    "c4p": "Adjust the equalizer with presets or custom bands, then fine-tune playback with crossfeed, acoustic enhancement, stereo widening, and reverb.",
    "c4t": "EQ presets · Audio effects",
    "c5i": "[05] / LOUDNESS",
    "c5h": "More consistent track levels.",
    "c5p": "ReplayGain-aware playback helps reduce perceived volume jumps between tracks when usable loudness metadata is available.",
    "c5t": "ReplayGain · Loudness",
    "c6i": "[06] / SPEED & PITCH",
    "c6h": "Change pace, shape pitch.",
    "c6p": "Native Signalsmith Stretch processing supports playback speed and pitch changes, with sound quality depending on the amount of adjustment.",
    "c6t": "Time stretch · Pitch shift",
    "c7i": "[07] / TRANSITIONS",
    "c7h": "Make track handoffs smoother.",
    "c7p": "Set crossfade behavior and duration, or let AutoMix plan the handover: it analyzes both tracks and adapts the fade curve to how busy the seam is, with reverb-out for tempo clashes, echo-out endings, bass swaps on phrase boundaries, and a hard limit so neither track is cut or skipped by more than 30 seconds.",
    "c7t": "Crossfade · AutoMix · Adaptive fade",
    "c8i": "[08] / PLAYBACK",
    "c8h": "Queue it up. Wind down.",
    "c8p": "Manage what plays next and use the sleep timer to end a listening session without having to stop playback manually.",
    "c8t": "Play queue · Sleep timer",
    "c9i": "[09] / PURE PLAYBACK",
    "c9h": "Pure Playback.",
    "c9p": "Pure Playback provides an app-wide processing bypass for a more direct playback path. Sound-processing controls are locked while it is active.",
    "c9t": "Pure Playback · Listening mode",
    "c10i": "[10] / CLOUD BACKUP",
    "c10h": "Back up your setup, restore it later.",
    "c10p": "Sign in with Google — entirely optional — to back up your playlists, favorites, settings, and EQ presets to the cloud, and restore them on a new device. The app works fully without an account, and backups are manual: nothing syncs silently.",
    "c10t": "Cloud backup · Playlists · EQ presets",
    "whatsKicker": "Latest release",
    "whatsTitle": "What's new in v1.5.1093.",
    "whatsIntro": "A big one: a refreshed player with volume slider and gesture bar, landscape mode, redesigned Settings, artist photos and animated artwork, smarter AutoMix transitions, bit-perfect hi-res Pure Playback, a new 10-band equalizer, and hundreds of fixes.",
    "wn1i": "[AUTOMIX]",
    "wn1h": "Adaptive transitions.",
    "wn1p": "The fade curve now follows seam density — sparse outros blend gently, dense seams hand over faster — with reverb-out, echo-out, bass swaps, an incoming highpass sweep, and safer handover limits: fades of at least 4 seconds, and quiet outros let the next track enter from its start.",
    "wn2i": "[PLAYER]",
    "wn2h": "Y2K mograph & radio.",
    "wn2p": "A third player style with animated lyric typography, radio streaming with playback controls locked to match, podcast cover polish, and a support sheet with QRIS and Trakteer options.",
    "wn3i": "[HARDENING]",
    "wn3h": "Audited, then fixed.",
    "wn3p": "Hundreds of audit findings fixed across the Dart, Kotlin, and native DSP layers, cloud backup fixes, unused biometric permissions removed, and a build against Android 17 QPR2 with current toolchains.",
    "faqKicker": "Good to know",
    "faqTitle": "Before you press play.",
    "faqIntro": "A few details about the project and current builds.",
    "q1": "What is Noisegraph?",
    "a1": "Noisegraph is an Android music player project focused on local playback, a modern Now Playing experience, and playback transitions.",
    "q2": "How do I download it?",
    "a2": "Open the latest GitHub Release, download the APK asset, and install it on your Android device. Read the release notes before installing.",
    "q3": "Which devices are supported?",
    "a3": "The published build targets Android on ARM64 (arm64-v8a). Compatibility can vary by release, so check the notes for the build you download.",
    "q4": "Is Noisegraph still in development?",
    "a4": "Yes. Features may change between builds. Follow the repository for updates and use GitHub Issues to report bugs or suggest improvements.",
    "q5": "Where can I report a problem?",
    "a5": "Open a GitHub Issue with reproduction steps, your Android version, device model, and relevant logs or screenshots.",
    "q6": "Is Noisegraph a free offline music player for Android?",
    "a6": "Yes. Noisegraph plays the music already stored on your device — no streaming service or account is needed. It is free and has no ads.",
    "q7": "Does Noisegraph show synced lyrics?",
    "a7": "Yes. Open the lyrics overlay for playback-synced lines with karaoke-style highlighting. Lyrics can come from embedded, local, and supported online sources.",
    "q8": "Is Noisegraph open source?",
    "a8": "The app itself is proprietary. The build scripts and this website are GPL-3.0 and live on GitHub — follow the repository for updates, or open an Issue to report bugs and suggest improvements.",
    "closingKicker": "Ready when you are",
    "closingTitle": "Your music, in your own hands.",
    "closingCopy": "Get the latest available build or explore the code and help shape what comes next.",
    "closingCta": "Get the latest APK ↗",
    "footerCopy": "© <span id=\"year\">2026</span> Noisegraph / Made for your library.",
    "footerLicense": "Build scripts & this site: GPL-3.0. The Noisegraph app itself is proprietary.",
    "footerSupport": "Support",
    "footerPrivacy": "Privacy",
    "themeDark": "Dark",
    "themeLight": "Light",
    "themeToDark": "Switch to dark mode",
    "themeToLight": "Switch to light mode",
    "menuOpen": "Open navigation",
    "menuClose": "Close navigation",
    "langAria": "Switch language to Indonesian",
    "pDocTitle": "Privacy Policy — Noisegraph",
    "pMetaDesc": "Privacy policy for Noisegraph, an Android music player for your local library.",
    "pTitle": "Privacy Policy — Noisegraph",
    "pUpdated": "Last updated: 4 December 2026",
    "pIntro": "Noisegraph is a music player for Android built around your local library. This policy explains what data the app handles, and what happens if you choose to use the optional account and cloud backup feature.",
    "pH1": "Your music stays on your device",
    "pB1": "Your music files, library, listening history, and playback data stay on your device. They are never uploaded anywhere, with three exceptions. If you turn on cloud backup, the data included in the backup is uploaded to the backup storage linked to your account; cloud backup is off unless you enable it. When lyrics are fetched online, the song title and artist are sent to the lyrics provider (such as LRCLIB or Apple) to find a match. For Apple matches, the lyrics themselves are then fetched from lyrics.paxsenix.org, a third-party service that receives the song's Apple track ID to return the right lyrics. Songs with embedded or local lyrics never trigger this lookup.",
    "pH2": "Optional sign-in and cloud backup",
    "pB2": "Signing in is optional. If you open the Account page and choose \"Sign in with Google\", sign-in is handled by Google through our backend provider, Supabase. From Google we receive your email address and a unique user ID, used only to identify your account.",
    "pB3": "Nothing is uploaded until you tap \"Backup\". A backup contains:",
    "pL1": "Your playlists",
    "pL2": "Your favorite songs",
    "pL3": "App settings",
    "pL4": "Equalizer state",
    "pB4": "Backups are stored with Supabase (Singapore region) under your account, so you can restore them on the same or a new device. A backup never includes your music files.",
    "pH3": "What we do not do",
    "pL5": "No ads",
    "pL6": "No analytics or tracking",
    "pL7": "No crash reporting",
    "pL8": "We never sell your data, and we do not share it with third parties for marketing",
    "pH4": "Keeping and deleting your data",
    "pB5": "Your backup is kept until you ask us to delete it. Signing out stops further backups. To delete your account and its backup data, email us at the address below and we will remove it.",
    "pH5": "Changes to this policy",
    "pB6": "If this policy changes, the updated version will be posted on this page with a new \"last updated\" date.",
    "pH6": "Contact",
    "pB7": "Questions or deletion requests:",
    "pBack": "Back to Noisegraph"
  },
  "id": {
    "docTitle": "Noisegraph — Pemutar Musik Android Offline untuk Koleksimu",
    "metaDesc": "Noisegraph adalah pemutar musik offline gratis untuk Android. Putar koleksi lokalmu dengan lirik sinkron, EQ, crossfade, dan AutoMix — tanpa iklan.",
    "skip": "Lewati ke konten",
    "navFeatures": "Fitur",
    "navWhatsNew": "Yang baru",
    "announcementLabel": "Build terbuka",
    "announcementText": "Pemutar musik Android / Dibangun untuk koleksimu",
    "heroTitle": "Pemutar musik Android offline<br>untuk koleksi lokalmu.",
    "heroCopy": "Noisegraph adalah pemutar musik untuk koleksi yang sudah ada di perangkatmu. Pengalaman mendengarkan yang fokus dengan lirik sinkron, artwork ekspresif, kontrol suara mendetail, dan transisi yang dipikirkan matang—tanpa menghalangimu dari musiknya.",
    "heroCta": "Lihat repo build-nya ↗",
    "heroNote3": "Dibangun secara terbuka",
    "releaseLabel": "APK Android · GitHub Releases · ARM64",
    "releaseCode": "<span>$</span> Unduh build Noisegraph terbaru yang tersedia<br><span>→ Baca catatan rilis untuk perubahan dan kompatibilitas</span>",
    "viewReleases": "Lihat rilis ↗",
    "latestVersion": "Versi terbaru",
    "vtScan": "Pindaian VirusTotal untuk APK ini ↗",
    "featuresKicker": "Tentang apa ini",
    "featuresTitle": "Lebih sedikit noise. Lebih banyak mendengarkan.",
    "featuresIntro": "Dibangun untuk orang yang menyimpan musiknya dekat dan peduli bagaimana satu lagu berganti ke lagu berikutnya.",
    "c1i": "[01] / KOLEKSI",
    "c1h": "Musik lokalmu, tertata.",
    "c1p": "Jelajahi lagu, album, artis, dan playlist dari perangkatmu. Pencarian dan kontrol koleksi menjaga koleksimu sendiri tetap di tengah.",
    "c1t": "File lokal · Pencarian · Playlist",
    "c2i": "[02] / SEDANG DIPUTAR",
    "c2h": "Pemutar yang terasa hidup.",
    "c2p": "Latar blur artwork animasi yang bernapas mengikuti musik, berbingkai atau memenuhi layar — atau beralih ke Y2K mograph, tempat lirikmu menjadi karya poster yang hidup: huruf raksasa, sparkle, ring, dan tanda ala stiker dalam warna aksen artwork-nya sendiri, bergerak mengikuti lagu seperti motion graphic pergantian milenium.",
    "c2t": "Blur artwork · Y2K mograph · Gaya cover",
    "c3i": "[03] / LIRIK",
    "c3h": "Lirik sinkron dengan lagunya.",
    "c3p": "Buka overlay lirik untuk baris yang sinkron dengan pemutaran dan sorotan ala karaoke. Lirik bisa berasal dari sumber tertanam, lokal, dan online yang didukung.",
    "c3t": "Lirik sinkron · Karaoke",
    "c4i": "[04] / EQUALIZER",
    "c4h": "Bentuk suaranya sesukamu.",
    "c4p": "Atur equalizer dengan preset atau band kustom, lalu haluskan pemutaran dengan crossfeed, peningkatan akustik, pelebaran stereo, dan reverb.",
    "c4t": "Preset EQ · Efek audio",
    "c5i": "[05] / KEKERASAN",
    "c5h": "Level antarlagu lebih konsisten.",
    "c5p": "Pemutaran yang sadar ReplayGain membantu mengurangi lompatan volume yang terasa antarlagu saat metadata kekerasan yang bisa dipakai tersedia.",
    "c5t": "ReplayGain · Kekerasan",
    "c6i": "[06] / KECEPATAN & NADA",
    "c6h": "Ubah tempo, bentuk nada.",
    "c6p": "Pemrosesan Signalsmith Stretch native mendukung perubahan kecepatan putar dan nada, dengan kualitas suara tergantung besar penyesuaiannya.",
    "c6t": "Time stretch · Geser nada",
    "c7i": "[07] / TRANSISI",
    "c7h": "Serah-terima lagu lebih mulus.",
    "c7p": "Atur perilaku dan durasi crossfade, atau biarkan AutoMix merencanakan serah-terimanya: ia menganalisis kedua lagu dan menyesuaikan kurva fade dengan seberapa ramai sambungannya, dengan reverb-out untuk tempo yang bertabrakan, akhiran echo-out, pertukaran bass di batas frasa, dan batas keras agar tidak ada lagu yang dipotong atau dilewati lebih dari 30 detik.",
    "c7t": "Crossfade · AutoMix · Fade adaptif",
    "c8i": "[08] / PEMUTARAN",
    "c8h": "Antrekan. Lalu bersantai.",
    "c8p": "Atur apa yang diputar berikutnya dan gunakan pengatur waktu tidur untuk mengakhiri sesi mendengarkan tanpa harus menghentikan pemutaran manual.",
    "c8t": "Antrean putar · Pengatur waktu tidur",
    "c9i": "[09] / PURE PLAYBACK",
    "c9h": "Pure Playback.",
    "c9p": "Pure Playback menyediakan bypass pemrosesan di seluruh app untuk jalur pemutaran yang lebih langsung. Kontrol pemrosesan suara terkunci selama aktif.",
    "c9t": "Pure Playback · Mode mendengarkan",
    "c10i": "[10] / CADANGAN CLOUD",
    "c10h": "Cadangkan pengaturanmu, pulihkan nanti.",
    "c10p": "Masuk dengan Google — sepenuhnya opsional — untuk mencadangkan playlist, favorit, pengaturan, dan preset EQ-mu ke cloud, lalu memulihkannya di perangkat baru. App berfungsi penuh tanpa akun, dan cadangan bersifat manual: tidak ada yang tersinkron diam-diam.",
    "c10t": "Cadangan cloud · Playlist · Preset EQ",
    "whatsKicker": "Rilis terbaru",
    "whatsTitle": "Yang baru di v1.5.1093.",
    "whatsIntro": "Rilis besar: player diperbarui dengan slider volume dan gesture bar, mode landscape, Pengaturan didesain ulang, foto artis dan artwork animasi, transisi AutoMix lebih pintar, Pure Playback hi-res bit-perfect, equalizer 10-band baru, dan ratusan perbaikan.",
    "wn1i": "[AUTOMIX]",
    "wn1h": "Transisi adaptif.",
    "wn1p": "Kurva fade sekarang mengikuti keramaian sambungan — outro sepi menyatu lembut, sambungan ramai serah-terima lebih cepat — dengan reverb-out, echo-out, pertukaran bass, sapuan highpass lagu masuk, dan batas serah-terima yang lebih aman: fade minimal 4 detik, dan outro yang sudah sepi membiarkan lagu berikutnya masuk dari awalnya.",
    "wn2i": "[PEMUTAR]",
    "wn2h": "Y2K mograph & radio.",
    "wn2p": "Gaya pemutar ketiga dengan tipografi lirik animasi, streaming radio dengan kontrol pemutaran yang terkunci menyesuaikan, pemolesan cover podcast, dan lembar dukungan dengan opsi QRIS dan Trakteer.",
    "wn3i": "[PENGUATAN]",
    "wn3h": "Diaudit, lalu diperbaiki.",
    "wn3p": "Ratusan temuan audit diperbaiki di lapisan Dart, Kotlin, dan DSP native, perbaikan cadangan cloud, izin biometrik yang tidak terpakai dihapus, dan build melawan Android 17 QPR2 dengan toolchain terkini.",
    "faqKicker": "Perlu diketahui",
    "faqTitle": "Sebelum kamu menekan putar.",
    "faqIntro": "Beberapa detail tentang proyek dan build saat ini.",
    "q1": "Apa itu Noisegraph?",
    "a1": "Noisegraph adalah proyek pemutar musik Android yang berfokus pada pemutaran lokal, pengalaman Sedang Diputar yang modern, dan transisi pemutaran.",
    "q2": "Bagaimana cara mengunduhnya?",
    "a2": "Buka GitHub Release terbaru, unduh aset APK-nya, dan pasang di perangkat Android-mu. Baca catatan rilis sebelum memasang.",
    "q3": "Perangkat apa saja yang didukung?",
    "a3": "Build yang diterbitkan menargetkan Android di ARM64 (arm64-v8a). Kompatibilitas bisa berbeda tiap rilis, jadi periksa catatan untuk build yang kamu unduh.",
    "q4": "Apakah Noisegraph masih dikembangkan?",
    "a4": "Ya. Fitur bisa berubah antarbuild. Ikuti repositorinya untuk pembaruan dan gunakan GitHub Issues untuk melaporkan bug atau menyarankan perbaikan.",
    "q5": "Di mana saya bisa melaporkan masalah?",
    "a5": "Buka GitHub Issue dengan langkah reproduksi, versi Android-mu, model perangkat, dan log atau tangkapan layar terkait.",
    "q6": "Apakah Noisegraph pemutar musik offline gratis untuk Android?",
    "a6": "Ya. Noisegraph memutar musik yang sudah tersimpan di perangkatmu — tidak perlu layanan streaming atau akun. Gratis dan tanpa iklan.",
    "q7": "Apakah Noisegraph menampilkan lirik sinkron?",
    "a7": "Ya. Buka overlay lirik untuk baris yang sinkron dengan pemutaran dan sorotan ala karaoke. Lirik bisa berasal dari sumber tertanam, lokal, dan online yang didukung.",
    "q8": "Apakah Noisegraph open source?",
    "a8": "App-nya sendiri proprietary. Skrip build dan situs ini berlisensi GPL-3.0 dan tinggal di GitHub — ikuti repositorinya untuk pembaruan, atau buka Issue untuk melaporkan bug dan menyarankan perbaikan.",
    "closingKicker": "Siap kapan pun kamu siap",
    "closingTitle": "Musikmu, di tanganmu sendiri.",
    "closingCopy": "Ambil build terbaru yang tersedia atau jelajahi kodenya dan bantu membentuk apa yang berikutnya.",
    "closingCta": "Ambil APK terbaru ↗",
    "footerCopy": "© <span id=\"year\">2026</span> Noisegraph / Dibuat untuk koleksimu.",
    "footerLicense": "Skrip build & situs ini: GPL-3.0. App Noisegraph sendiri proprietary.",
    "footerSupport": "Dukungan",
    "footerPrivacy": "Privasi",
    "themeDark": "Gelap",
    "themeLight": "Terang",
    "themeToDark": "Beralih ke mode gelap",
    "themeToLight": "Beralih ke mode terang",
    "menuOpen": "Buka navigasi",
    "menuClose": "Tutup navigasi",
    "langAria": "Switch language to English",
    "pDocTitle": "Kebijakan Privasi — Noisegraph",
    "pMetaDesc": "Kebijakan privasi Noisegraph, pemutar musik Android untuk koleksi lokalmu.",
    "pTitle": "Kebijakan Privasi — Noisegraph",
    "pUpdated": "Terakhir diperbarui: 4 Desember 2026",
    "pIntro": "Noisegraph adalah pemutar musik untuk Android yang dibangun di sekitar koleksi lokalmu. Kebijakan ini menjelaskan data apa yang ditangani app, dan apa yang terjadi jika kamu memilih memakai fitur akun dan cadangan cloud yang opsional.",
    "pH1": "Musikmu tetap di perangkatmu",
    "pB1": "File musik, koleksi, riwayat mendengarkan, dan data pemutaranmu tetap di perangkatmu. Semuanya tidak pernah diunggah ke mana pun, dengan tiga pengecualian. Jika kamu menyalakan cadangan cloud, data yang termasuk dalam cadangan diunggah ke penyimpanan cadangan yang terhubung ke akunmu; cadangan cloud mati kecuali kamu mengaktifkannya. Saat lirik diambil online, judul lagu dan artis dikirim ke penyedia lirik (seperti LRCLIB atau Apple) untuk menemukan kecocokan. Untuk kecocokan Apple, liriknya sendiri kemudian diambil dari lyrics.paxsenix.org, layanan pihak ketiga yang menerima ID track Apple lagu tersebut untuk mengembalikan lirik yang tepat. Lagu dengan lirik tertanam atau lokal tidak pernah memicu pencarian ini.",
    "pH2": "Masuk dan cadangan cloud opsional",
    "pB2": "Masuk bersifat opsional. Jika kamu membuka halaman Akun dan memilih \"Masuk dengan Google\", proses masuk ditangani Google melalui penyedia backend kami, Supabase. Dari Google kami menerima alamat email dan ID pengguna unikmu, yang hanya dipakai untuk mengidentifikasi akunmu.",
    "pB3": "Tidak ada yang diunggah sampai kamu mengetuk \"Cadangkan\". Sebuah cadangan berisi:",
    "pL1": "Playlist-mu",
    "pL2": "Lagu favoritmu",
    "pL3": "Pengaturan app",
    "pL4": "Keadaan equalizer",
    "pB4": "Cadangan disimpan di Supabase (wilayah Singapura) di bawah akunmu, jadi kamu bisa memulihkannya di perangkat yang sama atau baru. Cadangan tidak pernah menyertakan file musikmu.",
    "pH3": "Yang tidak kami lakukan",
    "pL5": "Tanpa iklan",
    "pL6": "Tanpa analitik atau pelacakan",
    "pL7": "Tanpa pelaporan crash",
    "pL8": "Kami tidak pernah menjual datamu, dan tidak membagikannya ke pihak ketiga untuk pemasaran",
    "pH4": "Menyimpan dan menghapus datamu",
    "pB5": "Cadanganmu disimpan sampai kamu meminta kami menghapusnya. Keluar menghentikan cadangan berikutnya. Untuk menghapus akun dan data cadangannya, email kami di alamat di bawah dan kami akan menghapusnya.",
    "pH5": "Perubahan kebijakan ini",
    "pB6": "Jika kebijakan ini berubah, versi terbarunya akan diterbitkan di halaman ini dengan tanggal \"terakhir diperbarui\" yang baru.",
    "pH6": "Kontak",
    "pB7": "Pertanyaan atau permintaan penghapusan:",
    "pBack": "Kembali ke Noisegraph"
  }
};
  var root = document.documentElement;

  function t(key) {
    var lang = root.dataset.lang === "id" ? "id" : "en";
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || "";
  }
  window.__noisegraphT = t;

  function applyLang(lang) {
    root.dataset.lang = lang;
    root.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n"));
      if (value) el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n-html"));
      if (value) el.innerHTML = value;
    });
    var meta = document.getElementById("meta-description");
    if (meta) {
      var desc = document.querySelector("[data-i18n='pDocTitle']")
        ? t("pMetaDesc") : t("metaDesc");
      if (desc) meta.setAttribute("content", desc);
    }
    var label = document.getElementById("lang-label");
    if (label) label.textContent = lang === "id" ? "EN" : "ID";
    var toggle = document.getElementById("lang-toggle");
    if (toggle) toggle.setAttribute("aria-label", t("langAria"));
    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
    if (window.__noisegraphRefreshChrome) window.__noisegraphRefreshChrome();
  }

  var langToggle = document.getElementById("lang-toggle");
  if (langToggle) {
    langToggle.addEventListener("click", function () {
      var next = root.dataset.lang === "id" ? "en" : "id";
      applyLang(next);
      try {
        localStorage.setItem("noisegraph-lang", next);
      } catch (error) {
        // Keep the language for this page view.
      }
    });
  }

  applyLang(root.dataset.lang === "id" ? "id" : "en");
})();

