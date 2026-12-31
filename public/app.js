(() => {
  "use strict";

  const state = {
    apps: [],
    filter: "all",
  };

  const catalogRoot = document.getElementById("catalog-root");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const countAll = document.getElementById("count-all");
  const countPwa = document.getElementById("count-pwa");
  const countApk = document.getElementById("count-apk");

  // Lightbox elements
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxPlatform = document.getElementById("lightbox-platform");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxActions = document.getElementById("lightbox-actions");

  // Guide modal elements
  const guideModal = document.getElementById("guide-modal");
  const guideKicker = document.getElementById("guide-kicker");
  const guideTitle = document.getElementById("guide-title");
  const guideBody = document.getElementById("guide-body");

  const ICONS = {
    external: `<svg class="icon-sm" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5 11L11 5M11 5H6M11 5V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    download: `<svg class="icon-sm" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2.5V10.5M8 10.5L4.75 7.25M8 10.5L11.25 7.25M3 13H13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    clock: `<svg class="icon-sm" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.5"/><path d="M8 5V8.25L10.25 9.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    zoom: `<svg class="icon-xs" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7.25" cy="7.25" r="4.5" stroke="currentColor" stroke-width="1.5"/><path d="M10.75 10.75L13.75 13.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    info: `<svg class="icon-xs" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.4"/><path d="M8 7.2V11M8 5.2H8.01" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    pwaDot: `<svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" aria-hidden="true"><circle cx="4" cy="4" r="3.5"/></svg>`,
    android: `<svg class="icon-xs" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4.2 6.8h7.6v5a1.2 1.2 0 0 1-1.2 1.2H5.4a1.2 1.2 0 0 1-1.2-1.2v-5Zm6.1-2.55.82-1.15a.35.35 0 1 0-.57-.4l-.86 1.2a4.6 4.6 0 0 0-3.38 0l-.86-1.2a.35.35 0 1 0-.57.4l.82 1.15A3.95 3.95 0 0 0 4.2 6.2h7.6a3.95 3.95 0 0 0-1.5-1.95ZM6.35 5.3a.45.45 0 1 1 0-.9.45.45 0 0 1 0 .9Zm3.3 0a.45.45 0 1 1 0-.9.45.45 0 0 1 0 .9Z"/></svg>`,
  };

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function buildPrimaryActionHtml(app) {
    if (app.type === "pwa") {
      return `
        <a
          class="btn btn-pwa"
          href="${escapeHtml(app.url)}"
          target="_blank"
          rel="noopener noreferrer"
          id="open-${escapeHtml(app.id)}"
        >
          Web-App öffnen
          ${ICONS.external}
        </a>
        <button
          type="button"
          class="btn btn-ghost"
          data-open-guide="pwa"
          title="So installierst du die PWA auf dem Homescreen"
        >
          Installieren
        </button>
      `;
    }

    if (app.apkAvailable && app.apkUrl) {
      return `
        <a
          class="btn btn-apk"
          href="${escapeHtml(app.apkUrl)}"
          download="${escapeHtml(app.apkFilename || `${app.id}.apk`)}"
          id="download-${escapeHtml(app.id)}"
        >
          ${ICONS.download}
          APK herunterladen
        </a>
        <button
          type="button"
          class="btn btn-ghost"
          data-open-guide="apk"
          title="Hinweis zur Installation von APK-Dateien auf Android"
        >
          Hinweis
        </button>
      `;
    }

    return `
      <button
        type="button"
        class="btn btn-pending"
        disabled
        aria-disabled="true"
        id="download-${escapeHtml(app.id)}"
      >
        ${ICONS.clock}
        APK folgt in Kürze
      </button>
      <button
        type="button"
        class="btn btn-ghost"
        data-open-guide="apk-upload"
        data-app-name="${escapeHtml(app.name)}"
        data-apk-file="${escapeHtml(app.apkFilename || `${app.id}.apk`)}"
        title="Informationen zum APK-Download"
      >
        Info
      </button>
    `;
  }

  function createCardHtml(app, index) {
    const isPwa = app.type === "pwa";
    const badgeClass = isPwa ? "platform-badge--pwa" : "platform-badge--apk";
    const badgeIcon = isPwa ? ICONS.pwaDot : ICONS.android;

    const highlightsHtml = (app.highlights || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    const captionText = isPwa && app.hostLabel
      ? app.hostLabel
      : [app.version, app.size, app.apkFilename || "Android APK"].filter(Boolean).join(" · ");

    const repoLinkHtml = app.repoUrl
      ? `
        <a
          class="repo-link"
          href="${escapeHtml(app.repoUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          title="Quellcode von ${escapeHtml(app.name)} auf GitHub ansehen"
        >
          Code
          ${ICONS.external}
        </a>
      `
      : "";

    const hostRow = `
      <div class="host-row">
        <span class="host-caption" data-caption-id="${escapeHtml(app.id)}">${escapeHtml(captionText)}</span>
        ${repoLinkHtml}
      </div>
    `;

    return `
      <article
        class="app-card"
        data-app-id="${escapeHtml(app.id)}"
        style="animation-delay: ${Math.min(index * 55, 260)}ms"
      >
        <button
          type="button"
          class="card-media-btn"
          data-lightbox-id="${escapeHtml(app.id)}"
          aria-label="Screenshot von ${escapeHtml(app.name)} vergrößern"
        >
          <img
            src="${escapeHtml(app.screenshot)}"
            alt="Screenshot der App ${escapeHtml(app.name)}"
            loading="${index < 2 ? "eager" : "lazy"}"
            decoding="async"
          />
          <span class="card-zoom-hint">
            ${ICONS.zoom}
            Vorschau
          </span>
        </button>

        <div class="card-body">
          <div class="card-meta-row">
            <span class="platform-badge ${badgeClass}">
              ${badgeIcon}
              ${escapeHtml(app.platformLabel)}
            </span>
            <span class="card-category">${escapeHtml(app.category)}</span>
          </div>

          <div class="card-heading">
            <h3 class="card-title">${escapeHtml(app.name)}</h3>
            <div class="card-subtitle">${escapeHtml(app.subtitle)}</div>
          </div>

          <p class="card-desc">${escapeHtml(app.description)}</p>

          ${highlightsHtml ? `<ul class="card-highlights">${highlightsHtml}</ul>` : ""}

          ${hostRow}

          <div class="card-actions">
            ${buildPrimaryActionHtml(app)}
          </div>
        </div>
      </article>
    `;
  }

  function renderSection({ id, title, subtitle, guideType, guideLabel, gridModifier, apps }) {
    if (!apps.length) return "";
    return `
      <section class="catalog-section" aria-labelledby="section-${id}">
        <div class="section-header">
          <div class="section-title-wrap">
            <h2 class="section-title" id="section-${id}">${escapeHtml(title)}</h2>
            <p class="section-subtitle">${escapeHtml(subtitle)}</p>
          </div>
          <button type="button" class="section-guide-btn" data-open-guide="${guideType}">
            ${ICONS.info}
            ${escapeHtml(guideLabel)}
          </button>
        </div>
        <div class="app-grid ${gridModifier}">
          ${apps.map((app, i) => createCardHtml(app, i)).join("")}
        </div>
      </section>
    `;
  }

  function renderCatalog() {
    const pwaApps = state.apps.filter((a) => a.type === "pwa");
    const apkApps = state.apps.filter((a) => a.type === "apk");

    countAll.textContent = String(state.apps.length);
    countPwa.textContent = String(pwaApps.length);
    countApk.textContent = String(apkApps.length);

    let html = "";

    if (state.filter === "all" || state.filter === "pwa") {
      html += renderSection({
        id: "pwa",
        title: "Web-Apps (PWA)",
        subtitle: "Direkt im Browser nutzbar und als App auf iPhone, Android & Desktop installierbar.",
        guideType: "pwa",
        guideLabel: "Wie installiere ich eine PWA?",
        gridModifier: "app-grid--pwa",
        apps: pwaApps,
      });
    }

    if (state.filter === "all" || state.filter === "apk") {
      html += renderSection({
        id: "apk",
        title: "Android-Apps (APK)",
        subtitle: "Native Android-Apps direkt zum Herunterladen und Installieren ohne Play Store.",
        guideType: "apk",
        guideLabel: "Hinweis zur APK-Installation",
        gridModifier: "app-grid--apk",
        apps: apkApps,
      });
    }

    if (!html) {
      html = `<div class="empty-state">Keine Apps in dieser Kategorie gefunden.</div>`;
    }

    catalogRoot.innerHTML = html;
  }

  function openModal(backdrop) {
    backdrop.hidden = false;
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = backdrop.querySelector("[data-close-modal]");
    if (closeBtn) closeBtn.focus();
  }

  function closeAllModals() {
    [lightboxModal, guideModal].forEach((modal) => {
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
    });
    document.body.style.overflow = "";
  }

  function openLightbox(appId) {
    const app = state.apps.find((item) => item.id === appId);
    if (!app) return;

    lightboxPlatform.textContent = `${app.platformLabel} · ${app.category}`;
    lightboxTitle.textContent = app.name;
    lightboxImage.src = app.screenshot;
    lightboxImage.alt = `Screenshot der App ${app.name}`;
    lightboxDesc.textContent = app.description;

    if (app.type === "pwa") {
      lightboxActions.innerHTML = `
        <a
          class="btn btn-pwa"
          href="${escapeHtml(app.url)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Web-App öffnen ${ICONS.external}
        </a>
      `;
    } else if (app.apkAvailable && app.apkUrl) {
      lightboxActions.innerHTML = `
        <a
          class="btn btn-apk"
          href="${escapeHtml(app.apkUrl)}"
          download="${escapeHtml(app.apkFilename || `${app.id}.apk`)}"
        >
          ${ICONS.download} APK herunterladen
        </a>
      `;
    } else {
      lightboxActions.innerHTML = `
        <button type="button" class="btn btn-pending" disabled aria-disabled="true">
          ${ICONS.clock} APK folgt in Kürze
        </button>
      `;
    }

    openModal(lightboxModal);
  }

  function openGuide(type, context = {}) {
    if (type === "pwa") {
      guideKicker.textContent = "Progressive Web App";
      guideTitle.textContent = "Web-App wie eine echte App installieren";
      guideBody.innerHTML = `
        <div class="guide-block">
          <h3>iPhone &amp; iPad (Safari)</h3>
          <ol>
            <li>Öffne die gewünschte Web-App in <strong>Safari</strong>.</li>
            <li>Tippe unten in der Leiste auf das <strong>Teilen-Symbol</strong>.</li>
            <li>Wähle <strong>„Zum Home-Bildschirm“</strong> und bestätige mit <strong>Hinzufügen</strong>.</li>
          </ol>
        </div>
        <div class="guide-block">
          <h3>Android (Chrome)</h3>
          <ol>
            <li>Öffne die Web-App in <strong>Chrome</strong>.</li>
            <li>Tippe oben rechts auf das <strong>Menü (⋮)</strong>.</li>
            <li>Wähle <strong>„App installieren“</strong> bzw. <strong>„Zum Startbildschirm zufügen“</strong>.</li>
          </ol>
        </div>
        <div class="guide-block">
          <h3>Offline-Nutzung</h3>
          <p>Nach dem ersten Öffnen bleiben die WOrLdBEReiser PWAs auch unterwegs ohne Internetverbindung nutzbar.</p>
        </div>
      `;
    } else if (type === "apk-upload") {
      const appName = context.appName || "diese Android-App";
      const apkFile = context.apkFile || "app.apk";
      guideKicker.textContent = "Android APK Status";
      guideTitle.textContent = `${appName} – Download wird vorbereitet`;
      guideBody.innerHTML = `
        <div class="guide-block">
          <h3>Warum ist der Download noch nicht aktiv?</h3>
          <p>
            Diese App wurde in Google AI Studio erstellt. Sobald die exportierte
            <span class="guide-code">${escapeHtml(apkFile)}</span> im Verzeichnis
            <span class="guide-code">public/downloads/</span> abgelegt und in
            <span class="guide-code">public/apps.json</span> aktiviert wird, steht hier der direkte APK-Download bereit.
          </p>
        </div>
        <div class="guide-block">
          <h3>Installation nach Freigabe</h3>
          <ol>
            <li>APK-Datei direkt auf dem Android-Gerät herunterladen.</li>
            <li>Datei öffnen und ggf. <strong>„Apps aus dieser Quelle zulassen“</strong> aktivieren.</li>
            <li>Auf <strong>Installieren</strong> tippen – fertig.</li>
          </ol>
        </div>
      `;
    } else {
      guideKicker.textContent = "Android Sideloading";
      guideTitle.textContent = "Android-APK sicher installieren";
      guideBody.innerHTML = `
        <div class="guide-block">
          <h3>Installation in 3 Schritten</h3>
          <ol>
            <li>Tippe bei der gewünschten App auf <strong>APK herunterladen</strong>.</li>
            <li>Öffne die geladene Datei über die Benachrichtigungsleiste oder die Dateien-App.</li>
            <li>Falls Android nachfragt, erlaube einmalig <strong>„Unbekannte Apps installieren“</strong> für deinen Browser und bestätige die Installation.</li>
          </ol>
        </div>
        <div class="guide-block">
          <h3>Hinweis zu Updates</h3>
          <p>Neue Versionen können einfach über die bestehende App installiert werden – deine lokalen Daten bleiben dabei erhalten.</p>
        </div>
      `;
    }

    openModal(guideModal);
  }

  function setFilter(nextFilter) {
    state.filter = nextFilter;
    filterButtons.forEach((btn) => {
      const active = btn.dataset.filter === nextFilter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    renderCatalog();
  }

  // Event Listeners
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setFilter(btn.dataset.filter || "all");
    });
  });

  catalogRoot.addEventListener("click", (event) => {
    const lightboxTrigger = event.target.closest("[data-lightbox-id]");
    if (lightboxTrigger) {
      openLightbox(lightboxTrigger.dataset.lightboxId);
      return;
    }

    const guideTrigger = event.target.closest("[data-open-guide]");
    if (guideTrigger) {
      openGuide(guideTrigger.dataset.openGuide, {
        appName: guideTrigger.dataset.appName,
        apkFile: guideTrigger.dataset.apkFile,
      });
    }
  });

  document.getElementById("open-pwa-guide-footer")?.addEventListener("click", () => openGuide("pwa"));
  document.getElementById("open-apk-guide-footer")?.addEventListener("click", () => openGuide("apk"));

  [lightboxModal, guideModal].forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal || event.target.closest("[data-close-modal]")) {
        closeAllModals();
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAllModals();
    }
  });

  function formatMbDe(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return null;
    return `${(bytes / 1048576).toFixed(1).replace(".", ",")} MB`;
  }

  async function refreshLatestReleaseMeta() {
    const apkApps = state.apps.filter((app) => app.type === "apk" && app.releaseRepo);
    await Promise.all(
      apkApps.map(async (app) => {
        try {
          const res = await fetch(
            `https://api.github.com/repos/${app.releaseRepo}/releases/latest`,
            { headers: { Accept: "application/vnd.github+json" } }
          );
          if (!res.ok) return;
          const release = await res.json();
          const asset = Array.isArray(release.assets)
            ? release.assets.find((a) => a.name === app.apkFilename) ||
              release.assets.find((a) => typeof a.name === "string" && a.name.endsWith(".apk"))
            : null;
          if (!asset) return;

          const liveSize = formatMbDe(asset.size);
          if (liveSize) app.size = liveSize;

          const versionMatch = typeof release.name === "string"
            ? release.name.match(/\b(v\d+(?:\.\d+)*)\b/i)
            : null;
          if (versionMatch) app.version = versionMatch[1];

          const captionEl = catalogRoot.querySelector(
            `[data-caption-id="${CSS.escape(app.id)}"]`
          );
          if (captionEl) {
            captionEl.textContent = [app.version, app.size, app.apkFilename || "Android APK"]
              .filter(Boolean)
              .join(" · ");
          }
        } catch {
          // Fallback auf statische Metadaten aus apps.json
        }
      })
    );
  }

  async function init() {
    try {
      const response = await fetch("./apps.json", { cache: "no-cache" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const payload = await response.json();
      state.apps = Array.isArray(payload.apps) ? payload.apps : [];
      renderCatalog();
      refreshLatestReleaseMeta();
    } catch (error) {
      console.error("Fehler beim Laden der App-Liste:", error);
      catalogRoot.innerHTML = `
        <div class="empty-state">
          Die App-Liste konnte gerade nicht geladen werden. Bitte lade die Seite kurz neu.
        </div>
      `;
    }
  }

  init();
})();
