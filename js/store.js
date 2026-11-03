/**
 * Store links + social redirect helpers for littlelinu.com.
 * Tracking: UTM / App Store campaign params on store URLs only.
 * No analytics cookies on the website.
 */
(function (global) {
  const PLAY_PACKAGE = "app.linu";
  /** Digits only. Empty until iOS is live — iOS then falls through to the landing. */
  const IOS_APP_STORE_ID = "";

  const SOURCES = new Set(["tiktok", "instagram", "youtube"]);

  function detectPlatform(ua) {
    const s = String(ua || global.navigator?.userAgent || "");
    if (/android/i.test(s)) return "android";
    if (/iPhone|iPad|iPod/i.test(s)) return "ios";
    if (/Macintosh/i.test(s) && (global.navigator?.maxTouchPoints || 0) > 1) return "ios";
    return "other";
  }

  function normalizeSource(raw) {
    const s = String(raw || "")
      .trim()
      .toLowerCase();
    return SOURCES.has(s) ? s : "website";
  }

  function playStoreUrl(source) {
    const src = normalizeSource(source);
    const params = new URLSearchParams({
      id: PLAY_PACKAGE,
      utm_source: src,
      utm_medium: "social",
      utm_campaign: "linu_store",
    });
    return `https://play.google.com/store/apps/details?${params.toString()}`;
  }

  function appStoreUrl(source) {
    const id = IOS_APP_STORE_ID.trim();
    if (!id) return null;
    const src = normalizeSource(source);
    const params = new URLSearchParams({
      ct: src,
      mt: "8",
    });
    return `https://apps.apple.com/app/id${id}?${params.toString()}`;
  }

  function sourceFromQuery() {
    try {
      return normalizeSource(new URLSearchParams(global.location.search).get("src"));
    } catch {
      return "website";
    }
  }

  /**
   * Immediate redirect for /go/{source}/ pages.
   * Android → Play; iOS with store id → App Store; else → landing with ?src=.
   */
  function redirectFromSource(source) {
    const src = normalizeSource(source);
    const platform = detectPlatform();
    let target = null;
    if (platform === "android") target = playStoreUrl(src);
    else if (platform === "ios") target = appStoreUrl(src);
    if (!target) {
      target =
        "../../index.html" +
        (src !== "website" ? `?src=${encodeURIComponent(src)}` : "");
    }
    global.location.replace(target);
  }

  function wireLandingButtons(root) {
    const el = root || global.document;
    if (!el) return;
    const src = sourceFromQuery();
    const play = playStoreUrl(src);
    const ios = appStoreUrl(src);
    el.querySelectorAll("[data-store='play']").forEach((node) => {
      node.setAttribute("href", play);
      node.classList.remove("is-disabled");
      node.removeAttribute("aria-disabled");
    });
    el.querySelectorAll("[data-store='ios']").forEach((node) => {
      const kicker = node.querySelector(".store-btn-kicker");
      if (ios) {
        node.setAttribute("href", ios);
        node.classList.remove("is-disabled");
        node.removeAttribute("aria-disabled");
        if (kicker) kicker.setAttribute("data-i18n", "home.getOn");
      } else {
        node.setAttribute("href", "#");
        node.classList.add("is-disabled");
        node.setAttribute("aria-disabled", "true");
        if (kicker) kicker.setAttribute("data-i18n", "home.comingSoon");
        node.addEventListener("click", (e) => e.preventDefault());
      }
    });
  }

  global.LinuStore = {
    PLAY_PACKAGE,
    get IOS_APP_STORE_ID() {
      return IOS_APP_STORE_ID;
    },
    detectPlatform,
    normalizeSource,
    playStoreUrl,
    appStoreUrl,
    sourceFromQuery,
    redirectFromSource,
    wireLandingButtons,
  };
})(typeof window !== "undefined" ? window : globalThis);
