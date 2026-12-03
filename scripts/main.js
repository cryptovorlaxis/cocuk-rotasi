/**
 * ============================================================================
 * ÇOCUK ROTASI — ORTAK UYGULAMA BETİĞİ
 * - Merkezi yapılandırma (sosyal medya & yasal yer tutucular)
 * - Erişilebilir mobil navigasyon (hamburger menü)
 * - Çerez tercih yöneticisi (zorunlu / isteğe bağlı ayrımı)
 * ============================================================================
 */
(function () {
  "use strict";

  const CONFIG = window.COCUK_ROTASI_CONFIG || {};
  const CONSENT_STORAGE_KEY = "cocuk_rotasi_cookie_consent_v1";

  /* --------------------------------------------------------------------------
     1. Merkezi Yapılandırma Değerlerini Sayfaya Uygula
     -------------------------------------------------------------------------- */
  function applySiteConfig() {
    const social = CONFIG.social || {};
    const legal = CONFIG.legal || {};

    // Instagram bağlantıları
    document.querySelectorAll("[data-social='instagram']").forEach((el) => {
      if (social.instagram && social.instagram.url) {
        el.setAttribute("href", social.instagram.url);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    });

    document.querySelectorAll("[data-social-handle='instagram']").forEach((el) => {
      if (social.instagram && social.instagram.handle) {
        el.textContent = social.instagram.handle;
      }
    });

    // YouTube bağlantıları (sahte URL üretilmez; boşsa güvenli bildirim gösterilir)
    document.querySelectorAll("[data-social='youtube']").forEach((el) => {
      if (social.youtube && social.youtube.isConfigured && social.youtube.url) {
        el.setAttribute("href", social.youtube.url);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        el.removeAttribute("data-unconfigured");
      } else {
        el.setAttribute("href", "#youtube-kanali");
        el.removeAttribute("target");
        el.setAttribute("data-unconfigured", "youtube");
        el.addEventListener("click", (event) => {
          const onHomeYoutube = document.getElementById("youtube-kanali");
          if (!onHomeYoutube) {
            event.preventDefault();
            window.location.href = "index.html#youtube-kanali";
            return;
          }
          const noteEl = document.getElementById("youtubeStatusNote");
          if (noteEl) {
            noteEl.textContent =
              "YouTube kanal bağlantısı yakında eklenecektir. (Düzenlemek için: config/site-config.js)";
          }
        });
      }
    });

    document.querySelectorAll("[data-social-handle='youtube']").forEach((el) => {
      if (social.youtube && social.youtube.handle) {
        el.textContent = social.youtube.handle;
      }
    });

    // Facebook bağlantıları
    document.querySelectorAll("[data-social='facebook']").forEach((el) => {
      if (social.facebook && social.facebook.isConfigured && social.facebook.url) {
        el.setAttribute("href", social.facebook.url);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    });

    document.querySelectorAll("[data-social-handle='facebook']").forEach((el) => {
      if (social.facebook && social.facebook.handle) {
        el.textContent = social.facebook.handle;
      }
    });

    // Yasal yer tutucular
    const legalMap = {
      companyName: legal.companyName || "[MARKA/İŞLETME ÜNVANI]",
      contactEmail: legal.contactEmail || "[İLETİŞİM E-POSTASI]",
      address: legal.address || "[ADRES]",
      dataController: legal.dataController || "[VERİ SORUMLUSU BİLGİLERİ]",
      lastUpdated: legal.lastUpdated || "[SON GÜNCELLEME TARİHİ]",
    };

    document.querySelectorAll("[data-legal]").forEach((el) => {
      const key = el.getAttribute("data-legal");
      if (!key || !legalMap[key]) return;
      const val = legalMap[key];
      el.textContent = val;

      // Gerçek bilgi girildiyse yer tutucu vurgusunu otomatik kaldır
      if (!val.startsWith("[")) {
        el.classList.remove("placeholder-token");
      }

      // Eğer gerçek bir e-posta girildiyse mailto bağlantısına dönüştür; yer tutucuysa '#' sıçramasını engelle
      if (key === "contactEmail" && el.tagName === "A") {
        if (!val.startsWith("[")) {
          el.setAttribute("href", `mailto:${val}`);
        } else if (el.getAttribute("href") === "#") {
          el.addEventListener("click", (event) => event.preventDefault());
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     2. Erişilebilir Mobil Hamburger Menü
     -------------------------------------------------------------------------- */
  function initMobileMenu() {
    const toggleBtn = document.getElementById("mobileMenuToggle");
    const mobileNav = document.getElementById("mobileNav");
    if (!toggleBtn || !mobileNav) return;

    const iconOpen = toggleBtn.querySelector("[data-menu-icon='open']");
    const iconClose = toggleBtn.querySelector("[data-menu-icon='close']");

    function setOpen(open) {
      mobileNav.classList.toggle("is-open", open);
      toggleBtn.setAttribute("aria-expanded", String(open));
      toggleBtn.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
      if (iconOpen) iconOpen.style.display = open ? "none" : "block";
      if (iconClose) iconClose.style.display = open ? "block" : "none";
    }

    toggleBtn.addEventListener("click", () => {
      const isOpen = mobileNav.classList.contains("is-open");
      setOpen(!isOpen);
    });

    // Menü içindeki bağlantılara tıklandığında kapat
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    // Escape tuşu ile kapat
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileNav.classList.contains("is-open")) {
        setOpen(false);
        toggleBtn.focus();
      }
    });

    // Masaüstü genişliğine geçildiğinde kapat
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1140 && mobileNav.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. Çerez Tercih Yöneticisi (Zorunlu / İsteğe Bağlı Ayrımı)
     Not: Mevcut sürümde analiz veya reklam çerezi kullanılmamaktadır.
     Bu altyapı, ileride isteğe bağlı çerez eklenmesi durumunda açık rıza
     mekanizmasının hazır olması için tasarlanmıştır.
     -------------------------------------------------------------------------- */
  function readConsent() {
    try {
      const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveConsent(optionalEnabled) {
    const payload = {
      necessary: true,
      optional: Boolean(optionalEnabled),
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Depolama erişilemezse sessizce devam et
    }
    return payload;
  }

  function injectCookieUI() {
    if (document.getElementById("cookieBanner")) return;

    const banner = document.createElement("aside");
    banner.id = "cookieBanner";
    banner.className = "cookie-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-label", "Çerez tercihleri bildirimi");
    banner.innerHTML = `
      <div class="cookie-banner-text">
        <h2>Çerez Tercihleriniz</h2>
        <p>
          Bu web sitesinde şu anda yalnızca temel işleyiş için gerekli tercih saklama mekanizması
          bulunmakta olup analiz veya reklam çerezi aktif değildir. Detaylar için
          <a href="cerez-politikasi.html">Çerez Politikası</a> sayfamızı inceleyebilirsiniz.
        </p>
      </div>
      <div class="cookie-banner-actions">
        <button type="button" class="btn btn-secondary btn-sm" id="cookieOpenPrefsBtn">
          Tercihleri Yönet
        </button>
        <button type="button" class="btn btn-navy btn-sm" id="cookieOnlyNecessaryBtn">
          Yalnızca Zorunlu
        </button>
      </div>
    `;

    const modalBackdrop = document.createElement("div");
    modalBackdrop.id = "cookieModalBackdrop";
    modalBackdrop.className = "cookie-modal-backdrop";
    modalBackdrop.setAttribute("role", "dialog");
    modalBackdrop.setAttribute("aria-modal", "true");
    modalBackdrop.setAttribute("aria-labelledby", "cookieModalTitle");
    modalBackdrop.innerHTML = `
      <div class="cookie-modal">
        <div class="cookie-modal-head">
          <h2 id="cookieModalTitle">Çerez Tercihlerini Yönet</h2>
          <button type="button" class="cookie-modal-close" id="cookieModalCloseBtn" aria-label="Pencereyi kapat">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
        <p>
          Tercihlerinizi aşağıdan belirleyebilirsiniz. İsteğe bağlı çerezler yalnızca açık
          onayınız olması ve ileride ilgili araçların etkinleştirilmesi halinde kullanılabilir.
        </p>

        <div class="cookie-pref-group">
          <div class="cookie-pref-row">
            <strong>Zorunlu Çerezler / Teknik Depolama</strong>
            <span class="badge badge-aqua">Her Zaman Aktif</span>
          </div>
          <p>
            Sitenin temel güvenliği ve seçtiğiniz çerez tercihinin hatırlanması için gereklidir.
          </p>
        </div>

        <div class="cookie-pref-group">
          <div class="cookie-pref-row">
            <label for="optionalCookiesToggle"><strong>İsteğe Bağlı Çerezler (Analiz / Tercih)</strong></label>
            <input type="checkbox" id="optionalCookiesToggle" class="cookie-toggle" />
          </div>
          <p>
            Mevcut sürümde herhangi bir analiz veya reklam çerezi aktif değildir. İleride eklenmesi
            durumunda yalnızca bu izniniz açıkken çalışır.
          </p>
        </div>

        <div class="cookie-modal-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="cookieSaveNecessaryBtn">
            Yalnızca Zorunlu
          </button>
          <button type="button" class="btn btn-primary btn-sm" id="cookieSavePrefsBtn">
            Tercihleri Kaydet
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(banner);
    document.body.appendChild(modalBackdrop);

    const optionalToggle = document.getElementById("optionalCookiesToggle");
    const openPrefsBtn = document.getElementById("cookieOpenPrefsBtn");
    const onlyNecessaryBtn = document.getElementById("cookieOnlyNecessaryBtn");
    const closeBtn = document.getElementById("cookieModalCloseBtn");
    const saveNecessaryBtn = document.getElementById("cookieSaveNecessaryBtn");
    const savePrefsBtn = document.getElementById("cookieSavePrefsBtn");

    function updateStatusDisplays(consent) {
      document.querySelectorAll("[data-cookie-status]").forEach((el) => {
        if (!consent) {
          el.textContent = "Henüz tercih kaydedilmedi (yalnızca zorunlu alan aktif).";
        } else {
          el.textContent = consent.optional
            ? "Mevcut tercihiniz: Zorunlu + İsteğe Bağlı çerezlere izin verildi (şu anda sitede aktif isteğe bağlı çerez bulunmamaktadır)."
            : "Mevcut tercihiniz: Yalnızca Zorunlu teknik depolama aktif.";
        }
      });
    }

    function openModal() {
      const current = readConsent();
      if (optionalToggle) {
        optionalToggle.checked = Boolean(current && current.optional);
      }
      modalBackdrop.classList.add("is-open");
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modalBackdrop.classList.remove("is-open");
    }

    // Daha önce tercih seçilmediyse bildirimi göster
    const existing = readConsent();
    updateStatusDisplays(existing);
    if (!existing) {
      banner.classList.add("is-visible");
    }

    if (openPrefsBtn) {
      openPrefsBtn.addEventListener("click", () => {
        banner.classList.remove("is-visible");
        openModal();
      });
    }

    if (onlyNecessaryBtn) {
      onlyNecessaryBtn.addEventListener("click", () => {
        const saved = saveConsent(false);
        banner.classList.remove("is-visible");
        updateStatusDisplays(saved);
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }

    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) closeModal();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modalBackdrop.classList.contains("is-open")) {
        closeModal();
      }
    });

    if (saveNecessaryBtn) {
      saveNecessaryBtn.addEventListener("click", () => {
        const saved = saveConsent(false);
        closeModal();
        banner.classList.remove("is-visible");
        updateStatusDisplays(saved);
      });
    }

    if (savePrefsBtn) {
      savePrefsBtn.addEventListener("click", () => {
        const saved = saveConsent(optionalToggle ? optionalToggle.checked : false);
        closeModal();
        banner.classList.remove("is-visible");
        updateStatusDisplays(saved);
      });
    }

    // Footer veya Çerez Politikası sayfasındaki "Çerez Tercihleri" tetikleyicileri
    document.querySelectorAll("[data-open-cookie-prefs]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        banner.classList.remove("is-visible");
        openModal();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applySiteConfig();
    initMobileMenu();
    injectCookieUI();
  });
})();
