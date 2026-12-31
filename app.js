/* ==========================================================================
   Dr. Aya Alsaiem — website behaviour
   No dependencies. All clinic details live in config.js.
   ========================================================================== */
(function () {
  "use strict";

  var CONFIG = Object.assign(
    {
      WHATSAPP_NUMBER: "",
      EMAIL: "",
      CONSULTATION_FEE: { en: "", ar: "" },
      SOCIALS: {},
      DEFAULT_LANGUAGE: ""
    },
    window.SITE_CONFIG || {}
  );

  var STORAGE_KEY = "aya-lang";
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var currentLang = "en";
  var activeErrors = {};
  var lastBooking = null;
  var toastTimer = null;

  /* ------------------------------------------------------------------------
     Bilingual strings used by JavaScript (static text lives in index.html
     as data-en / data-ar attributes).
     ------------------------------------------------------------------------ */
  var T = {
    en: {
      metaTitle: "Dr. Aya Alsaiem | Aesthetic Doctor in Dubai",
      metaDesc: "Dr. Aya Alsaiem is an aesthetic doctor and general practitioner in Dubai with 8 years of experience in aesthetic medicine. Syrian Board in Dermatology and non-surgical cosmetic dermatology, licensed by the Dubai Health Authority (DHA). Book an online video consultation.",
      ogLocale: "en_US",
      whatsappNotSet: "WhatsApp is not set up yet. The clinic number still needs to be added in config.js — please use the booking form for now.",
      socialSoon: "This social media link will be added soon.",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      errors: {
        nameRequired: "Please enter your full name.",
        nameShort: "Your name should be at least 2 characters.",
        phoneRequired: "Please enter your phone or WhatsApp number.",
        phoneInvalid: "Enter your number with country code, for example +971 50 123 4567.",
        platformRequired: "Please choose a video platform.",
        dateRequired: "Please choose a preferred date.",
        datePast: "Please choose today or a later date.",
        timeRequired: "Please choose a time slot.",
        treatmentRequired: "Please choose a concern or treatment.",
        summary: "Please check the highlighted fields."
      },
      labels: { name: "Name", phone: "Phone / WhatsApp", platform: "Platform", date: "Preferred date", time: "Time slot", treatment: "Concern / treatment", message: "Message" },
      times: { morning: "Morning", afternoon: "Afternoon", evening: "Evening", flexible: "Flexible — any time works" },
      treatments: { consultation: "Skin, dermatology & cosmetic consultation", hairloss: "Hair loss & nail problems", prp: "Plasma (PRP)", glow: "Skin glow injections", botox: "Botox", fillers: "Dermal fillers — full face or lips", collagen: "Collagen stimulators", fotona: "Skin rejuvenation devices — Fotona", unsure: "Not sure yet — I would like advice" },
      confirmTitle: "Your request is ready",
      confirmText: "Review your details below, then send them to the clinic on WhatsApp. Your appointment is confirmed once the clinic replies.",
      sendWa: "Send details on WhatsApp",
      sendEmail: "Send by email instead",
      edit: "Edit request",
      sentHint: "WhatsApp will open in a new tab with your message ready to send.",
      waNotConfigured: "The clinic's WhatsApp number is not set yet, so this request cannot be sent on WhatsApp. Site owner: add WHATSAPP_NUMBER in config.js.",
      headerWa: "Hello Dr. Aya, I would like to book an online video consultation.",
      waLabels: { name: "Name", phone: "Phone / WhatsApp", platform: "Preferred platform", date: "Preferred date", time: "Preferred time", treatment: "Concern / treatment", message: "Message" },
      emailSubject: "Video consultation request"
    },
    ar: {
      metaTitle: "د. آية الصايم | دكتورة تجميل في دبي",
      metaDesc: "د. آية الصايم دكتورة تجميل وطبيبة عامة في دبي، لديها 8 سنوات من الخبرة في مجال التجميل. حاصلة على البورد السوري في الأمراض الجلدية والتجميل غير الجراحي، ومرخصة من هيئة صحة دبي. احجزي استشارة مرئية.",
      ogLocale: "ar_AE",
      whatsappNotSet: "لم يتم إعداد واتساب بعد. يجب إضافة رقم العيادة في ملف config.js — يرجى استخدام نموذج الحجز مؤقتاً.",
      socialSoon: "سيتم إضافة رابط هذا الحساب قريباً.",
      openMenu: "افتحي القائمة",
      closeMenu: "إغلاق القائمة",
      errors: {
        nameRequired: "يرجى إدخال اسمك الكامل.",
        nameShort: "يجب أن يتكوّن الاسم من حرفين على الأقل.",
        phoneRequired: "يرجى إدخال رقم الهاتف أو واتساب.",
        phoneInvalid: "أدخلي الرقم مع رمز الدولة، مثال: \u200E+971 50 123 4567.",
        platformRequired: "يرجى اختيار منصة الفيديو.",
        dateRequired: "يرجى اختيار التاريخ المفضل.",
        datePast: "يرجى اختيار تاريخ اليوم أو تاريخ لاحق.",
        timeRequired: "يرجى اختيار الوقت المفضل.",
        treatmentRequired: "يرجى اختيار المشكلة أو العلاج.",
        summary: "يرجى مراجعة الحقول المعلّمة أدناه."
      },
      labels: { name: "الاسم", phone: "الهاتف / واتساب", platform: "المنصة", date: "التاريخ المفضل", time: "الوقت المفضل", treatment: "المشكلة / العلاج", message: "الرسالة" },
      times: { morning: "صباحاً", afternoon: "بعد الظهر", evening: "مساءً", flexible: "مرن — أي وقت يناسبني" },
      treatments: { consultation: "استشارة البشرة والجلد والتجميل", hairloss: "مشاكل تساقط الشعر والأظافر", prp: "البلازما (PRP)", glow: "إبر النضارة", botox: "البوتوكس", fillers: "فيلر — الوجه الكامل أو الشفاه", collagen: "محفزات الكولاجين", fotona: "أجهزة تجديد البشرة — فوتونا", unsure: "لست متأكدة بعد — أحتاج إلى نصيحة" },
      confirmTitle: "طلبك جاهز",
      confirmText: "راجعي تفاصيلك أدناه، ثم أرسليها إلى العيادة عبر واتساب. يتم تأكيد موعدك عند رد العيادة.",
      sendWa: "إرسال التفاصيل عبر واتساب",
      sendEmail: "الإرسال عبر البريد الإلكتروني بدلاً من ذلك",
      edit: "تعديل الطلب",
      sentHint: "سيُفتح واتساب في نافذة جديدة ورسالتك جاهزة للإرسال.",
      waNotConfigured: "لم يتم إعداد رقم واتساب للعيادة بعد، لذا لا يمكن إرسال هذا الطلب عبر واتساب. لمالكة الموقع: أضيفي WHATSAPP_NUMBER في ملف config.js.",
      headerWa: "مرحباً د. آية، أود حجز استشارة مرئية عبر الفيديو.",
      waLabels: { name: "الاسم", phone: "الهاتف / واتساب", platform: "المنصة المفضلة", date: "التاريخ المفضل", time: "الوقت المفضل", treatment: "المشكلة / العلاج", message: "الرسالة" },
      emailSubject: "طلب استشارة مرئية"
    }
  };

  /* ---------- Small helpers ---------- */
  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function digitsOnly(value) { return String(value || "").replace(/\D/g, ""); }

  function isWhatsAppConfigured() {
    var raw = String(CONFIG.WHATSAPP_NUMBER || "").trim();
    if (!raw || /x/i.test(raw)) return false;
    var digits = digitsOnly(raw);
    return digits.length >= 10 && digits.length <= 15;
  }

  function whatsappLink(message) {
    return "https://wa.me/" + digitsOnly(CONFIG.WHATSAPP_NUMBER) + "?text=" + encodeURIComponent(message);
  }

  function emailIsConfigured() {
    var email = String(CONFIG.EMAIL || "").trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function pad2(n) { return String(n).padStart(2, "0"); }

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }

  function parseLocalDate(value) {
    var parts = String(value).split("-").map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    var d = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
    if (d.getFullYear() !== parts[0] || d.getMonth() !== parts[1] - 1 || d.getDate() !== parts[2]) return null;
    return d;
  }

  function formatDate(value, lang) {
    var d = parseLocalDate(value);
    if (!d) return value;
    try {
      return new Intl.DateTimeFormat(lang === "ar" ? "ar-AE-u-nu-latn" : "en-GB", {
        weekday: "short", day: "numeric", month: "long", year: "numeric"
      }).format(d);
    } catch (err) {
      return value;
    }
  }

  /* ---------- Toast ---------- */
  var toastEl = $("#toast");
  function showToast(message) {
    if (!toastEl) return;
    window.clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    toastTimer = window.setTimeout(function () { toastEl.classList.remove("is-visible"); }, 4800);
  }

  /* ---------- WhatsApp links & social placeholders ---------- */
  function updateWaLinks() {
    var ready = isWhatsAppConfigured();
    var message = T[currentLang].headerWa;
    $$("[data-wa]").forEach(function (link) {
      if (ready) {
        link.setAttribute("href", whatsappLink(message));
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
      } else {
        link.setAttribute("href", "#booking");
        link.removeAttribute("target");
      }
      link.dataset.waReady = ready ? "1" : "0";
    });
  }

  function initGlobalClicks() {
    document.addEventListener("click", function (event) {
      var wa = event.target.closest ? event.target.closest("[data-wa]") : null;
      if (wa && !isWhatsAppConfigured()) {
        event.preventDefault();
        showToast(T[currentLang].whatsappNotSet);
        var booking = $("#booking");
        if (booking) booking.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        return;
      }
      var social = event.target.closest ? event.target.closest("[data-social].is-placeholder") : null;
      if (social) {
        event.preventDefault();
        showToast(T[currentLang].socialSoon);
      }
    });
  }

  function initSocials() {
    var socials = CONFIG.SOCIALS || {};
    $$("[data-social]").forEach(function (link) {
      var url = String(socials[link.dataset.social] || "").trim();
      if (url) {
        link.setAttribute("href", url);
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
        link.classList.remove("is-placeholder");
      } else {
        link.setAttribute("href", "#");
        link.classList.add("is-placeholder");
      }
    });
  }

  /* ---------- Language ---------- */
  function getInitialLang() {
    var stored = null;
    try { stored = window.localStorage.getItem(STORAGE_KEY); } catch (err) { stored = null; }
    if (stored === "en" || stored === "ar") return stored;
    if (CONFIG.DEFAULT_LANGUAGE === "en" || CONFIG.DEFAULT_LANGUAGE === "ar") return CONFIG.DEFAULT_LANGUAGE;
    var nav = (navigator.language || "en").toLowerCase();
    return nav.indexOf("ar") === 0 ? "ar" : "en";
  }

  function setMeta(selector, value) {
    var el = $(selector);
    if (el) el.setAttribute("content", value);
  }

  function applyLanguage(lang, persist) {
    currentLang = lang === "ar" ? "ar" : "en";
    var t = T[currentLang];
    var root = document.documentElement;
    root.setAttribute("lang", currentLang);
    root.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");

    $$("[data-en]").forEach(function (el) {
      el.textContent = currentLang === "ar" ? el.dataset.ar : el.dataset.en;
    });
    $$("[data-en-html]").forEach(function (el) {
      el.innerHTML = currentLang === "ar" ? el.dataset.arHtml : el.dataset.enHtml;
    });
    $$("[data-en-alt]").forEach(function (el) { el.setAttribute("alt", currentLang === "ar" ? el.dataset.arAlt : el.dataset.enAlt); });
    $$("[data-en-placeholder]").forEach(function (el) { el.setAttribute("placeholder", currentLang === "ar" ? el.dataset.arPlaceholder : el.dataset.enPlaceholder); });
    $$("[data-en-aria-label]").forEach(function (el) { el.setAttribute("aria-label", currentLang === "ar" ? el.dataset.arAriaLabel : el.dataset.enAriaLabel); });
    $$("[data-en-title]").forEach(function (el) { el.setAttribute("title", currentLang === "ar" ? el.dataset.arTitle : el.dataset.enTitle); });

    $$(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === currentLang));
    });

    /* SEO + social meta */
    document.title = t.metaTitle;
    setMeta('meta[name="description"]', t.metaDesc);
    setMeta('meta[property="og:title"]', t.metaTitle);
    setMeta('meta[property="og:description"]', t.metaDesc);
    setMeta('meta[property="og:locale"]', t.ogLocale);
    setMeta('meta[name="twitter:title"]', t.metaTitle);
    setMeta('meta[name="twitter:description"]', t.metaDesc);

    /* Consultation fee placeholder */
    var fee = CONFIG.CONSULTATION_FEE && CONFIG.CONSULTATION_FEE[currentLang];
    $$(".fee-value").forEach(function (el) { el.textContent = fee || "—"; });

    /* Copyright year */
    $$("[data-year]").forEach(function (el) {
      el.textContent = el.textContent.replace(/\d{4}/, String(new Date().getFullYear()));
    });

    updateWaLinks();
    if (lb.open) renderLightbox();

    if (Object.keys(activeErrors).length) renderErrors();
    var success = $("#bookingSuccess");
    if (success && !success.hidden && lastBooking) renderConfirmation(false);

    if (persist) {
      try { window.localStorage.setItem(STORAGE_KEY, currentLang); } catch (err) { /* storage can be blocked */ }
    }
  }

  function initLanguageToggle() {
    $$(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.dataset.lang && btn.dataset.lang !== currentLang) applyLanguage(btn.dataset.lang, true);
      });
    });
  }

  /* ---------- Header, mobile menu, parallax, reveal ---------- */
  var header = $(".site-header");
  var menuToggle = $("#menuToggle");
  var mobileMenu = $("#mobileMenu");

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.dataset.enAriaLabel = open ? T.en.closeMenu : T.en.openMenu;
    menuToggle.dataset.arAriaLabel = open ? T.ar.closeMenu : T.ar.openMenu;
    menuToggle.setAttribute("aria-label", T[currentLang][open ? "closeMenu" : "openMenu"]);
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
    if (open) {
      var top = header ? Math.round(header.getBoundingClientRect().bottom + 18) : 80;
      mobileMenu.style.paddingTop = Math.max(70, top) + "px";
    }
  }

  function initMenu() {
    if (!menuToggle || !mobileMenu) return;
    setMenu(false);
    menuToggle.addEventListener("click", function () {
      setMenu(!mobileMenu.classList.contains("is-open"));
    });
    $$("a", mobileMenu).forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1080 && mobileMenu.classList.contains("is-open")) setMenu(false);
      else if (mobileMenu.classList.contains("is-open") && header) {
        mobileMenu.style.paddingTop = Math.max(70, Math.round(header.getBoundingClientRect().bottom + 18)) + "px";
      }
    });
  }

  function initHeader() {
    if (!header) return;
    var update = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initReveal() {
    var items = $$(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window) || reduceMotion) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    items.forEach(function (el) { observer.observe(el); });
  }

  function initParallax() {
    var items = $$("[data-parallax]");
    if (!items.length || reduceMotion) return;
    var ticking = false;
    var clear = function (el) {
      if (el.dataset.parallaxVar === "1") el.style.removeProperty("--parallax-y");
      else el.style.transform = "";
    };
    var update = function () {
      ticking = false;
      if (window.innerWidth < 900) {
        items.forEach(clear);
        return;
      }
      var vh = window.innerHeight;
      items.forEach(function (el) {
        var host = el.parentElement || el;
        var rect = host.getBoundingClientRect();
        if (rect.bottom < -vh * 0.5 || rect.top > vh * 1.5) return;
        var progress = (vh / 2 - (rect.top + rect.height / 2)) / vh;
        var offset = Math.max(-64, Math.min(64, progress * parseFloat(el.dataset.parallax) * 460));
        if (el.dataset.parallaxVar === "1") {
          el.style.setProperty("--parallax-y", offset.toFixed(1) + "px");
        } else {
          el.style.transform = "translate3d(0, " + offset.toFixed(1) + "px, 0)";
        }
      });
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  function initScrollUi() {
    var bar = $(".scroll-progress");
    if (!bar) return;
    var ticking = false;
    var update = function () {
      ticking = false;
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var ratio = Math.max(0, Math.min(1, window.scrollY / max));
      bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("load", update);
    update();
  }

  function initCursorGlow() {
    var glow = $(".cursor-glow");
    if (!glow || reduceMotion) return;
    if (!window.matchMedia || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.innerWidth < 1100) return;
    var targetX = 0, targetY = 0, curX = 0, curY = 0, raf = 0, running = false;
    var tick = function () {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      glow.style.transform = "translate3d(" + curX.toFixed(1) + "px, " + curY.toFixed(1) + "px, 0)";
      if (Math.abs(targetX - curX) > 0.4 || Math.abs(targetY - curY) > 0.4) {
        raf = window.requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };
    window.addEventListener("pointermove", function (event) {
      if (event.pointerType && event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      glow.classList.add("is-active");
      if (!running) {
        running = true;
        if (!raf) curX = targetX, curY = targetY;
        raf = window.requestAnimationFrame(tick);
      }
    }, { passive: true });
    document.addEventListener("pointerleave", function () { glow.classList.remove("is-active"); });
  }

  /* ---------- Lightbox (shared by galleries and reviews) ---------- */
  var lb = { open: false, items: [], index: 0, origin: null, timer: null };

  function lightboxEls() {
    return {
      box: $("#lightbox"),
      img: $("#lbImg"),
      cap: $("#lbCap"),
      close: $("[data-lb-close]"),
      prev: $("[data-lb-prev]"),
      next: $("[data-lb-next]")
    };
  }

  function renderLightbox() {
    var el = lightboxEls();
    if (!el.box || !lb.items.length) return;
    var item = lb.items[lb.index] || {};
    if (el.img) {
      el.img.src = item.src || "";
      el.img.alt = (currentLang === "ar" ? item.ar : item.en) || "";
    }
    if (el.cap) el.cap.textContent = currentLang === "ar" ? (item.ar || "") : (item.en || "");
    if (el.prev) el.prev.hidden = lb.items.length < 2;
    if (el.next) el.next.hidden = lb.items.length < 2;
  }

  function openLightbox(items, index, origin) {
    var el = lightboxEls();
    if (!el.box || !items || !items.length) return;
    window.clearTimeout(lb.timer);
    lb.items = items;
    lb.index = ((index % items.length) + items.length) % items.length;
    lb.origin = origin || document.activeElement;
    lb.open = true;
    renderLightbox();
    el.box.hidden = false;
    window.requestAnimationFrame(function () { el.box.classList.add("is-open"); });
    document.body.classList.add("lb-open");
    if (el.close) { try { el.close.focus({ preventScroll: true }); } catch (err) { el.close.focus(); } }
  }

  function closeLightbox() {
    var el = lightboxEls();
    if (!el.box || !lb.open) return;
    lb.open = false;
    el.box.classList.remove("is-open");
    document.body.classList.remove("lb-open");
    window.clearTimeout(lb.timer);
    lb.timer = window.setTimeout(function () { el.box.hidden = true; }, reduceMotion ? 0 : 320);
    if (lb.origin && lb.origin.focus) { try { lb.origin.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
    lb.origin = null;
  }

  function stepLightbox(delta) {
    if (!lb.open || lb.items.length < 2) return;
    lb.index = ((lb.index + delta) % lb.items.length + lb.items.length) % lb.items.length;
    renderLightbox();
  }

  function initLightbox() {
    var el = lightboxEls();
    if (!el.box) return;
    if (el.close) el.close.addEventListener("click", closeLightbox);
    if (el.prev) el.prev.addEventListener("click", function () { stepLightbox(-1); });
    if (el.next) el.next.addEventListener("click", function () { stepLightbox(1); });
    el.box.addEventListener("click", function (event) {
      if (event.target === el.box || (event.target.classList && event.target.classList.contains("lb-figure"))) closeLightbox();
    });
    document.addEventListener("keydown", function (event) {
      if (!lb.open) return;
      if (event.key === "Escape") { event.preventDefault(); closeLightbox(); }
      else if (event.key === "ArrowLeft") { event.preventDefault(); stepLightbox(-1); }
      else if (event.key === "ArrowRight") { event.preventDefault(); stepLightbox(1); }
    });
  }

  /* ---------- Before & After galleries (one tab per procedure) ---------- */
  function initGallery() {
    var root = $("[data-gallery]");
    if (!root) return;
    var tabs = $$("[data-gallery-tab]", root);
    var panels = $$("[data-gallery-panel]", root);
    if (!tabs.length || !panels.length) return;

    var states = {};
    var activeKey = tabs[0].dataset.galleryTab;
    var paused = false;
    var hovered = false;
    var inView = !("IntersectionObserver" in window);

    panels.forEach(function (panel) {
      var key = panel.dataset.galleryPanel;
      var slides = $$("[data-gallery-slide]", panel);
      var thumbs = $$("[data-gallery-go]", panel);
      states[key] = {
        key: key,
        panel: panel,
        slides: slides,
        thumbs: thumbs,
        strip: $("[data-gallery-strip]", panel),
        current: $("[data-gallery-current]", panel),
        index: 0,
        count: slides.length,
        timer: null
      };
    });

    function pad(num) { return (num < 10 ? "0" : "") + num; }

    function tabName(key) {
      var tab = tabs.filter(function (t) { return t.dataset.galleryTab === key; })[0];
      var span = tab ? $(".pg-tab-name", tab) : null;
      return span ? { en: span.dataset.en || "", ar: span.dataset.ar || "" } : { en: key, ar: key };
    }

    function ensureSlide(st, i) {
      var slide = st.slides[((i % st.count) + st.count) % st.count];
      var img = slide ? $("img", slide) : null;
      if (img && !img.getAttribute("src") && img.dataset.src) img.src = img.dataset.src;
    }

    function mark(key, manual) {
      var st = states[key];
      if (!st) return;
      /* Load only the visible slide and its neighbours, not the whole panel. */
      ensureSlide(st, st.index - 1);
      ensureSlide(st, st.index);
      ensureSlide(st, st.index + 1);
      st.slides.forEach(function (slide, i) {
        var on = i === st.index;
        slide.classList.toggle("is-active", on);
        slide.setAttribute("aria-hidden", String(!on));
      });
      st.thumbs.forEach(function (thumb, i) {
        var on = i === st.index;
        thumb.classList.toggle("is-active", on);
        thumb.setAttribute("aria-current", on ? "true" : "false");
      });
      if (st.current) st.current.textContent = pad(st.index + 1);
    }

    function go(key, next, manual) {
      var st = states[key];
      if (!st || st.count < 1) return;
      st.index = ((next % st.count) + st.count) % st.count;
      mark(key, manual);
    }

    function stopAll() {
      Object.keys(states).forEach(function (key) { window.clearInterval(states[key].timer); states[key].timer = null; });
    }

    function play() {
      stopAll();
      if (reduceMotion || !inView) return;
      var st = states[activeKey];
      if (!st || st.count < 2) return;
      st.timer = window.setInterval(function () {
        if (paused || hovered || document.hidden || lb.open) return;
        go(activeKey, st.index + 1, false);
      }, 5200);
    }

    function selectTab(key, focusTab) {
      if (!states[key]) return;
      activeKey = key;
      tabs.forEach(function (tab) {
        var on = tab.dataset.galleryTab === key;
        tab.classList.toggle("is-active", on);
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        if (on && focusTab) { try { tab.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
      });
      panels.forEach(function (panel) {
        panel.classList.toggle("is-active", panel.dataset.galleryPanel === key);
      });
      mark(key, false);
      play();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { selectTab(tab.dataset.galleryTab, false); });
      tab.addEventListener("keydown", function (event) {
        var next = null;
        if (event.key === "ArrowRight") next = (i + 1) % tabs.length;
        else if (event.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = tabs.length - 1;
        if (next === null) return;
        event.preventDefault();
        selectTab(tabs[next].dataset.galleryTab, true);
      });
    });

    Object.keys(states).forEach(function (key) {
      var st = states[key];
      var panel = st.panel;
      var viewport = $("[data-gallery-viewport]", panel);
      var prev = $("[data-gallery-prev]", panel);
      var next = $("[data-gallery-next]", panel);

      if (prev) prev.addEventListener("click", function () { go(key, st.index - 1, true); });
      if (next) next.addEventListener("click", function () { go(key, st.index + 1, true); });

      st.thumbs.forEach(function (thumb, i) {
        thumb.addEventListener("click", function () { go(key, i, true); });
      });

      function galleryItems() {
        var name = tabName(key);
        return st.slides.map(function (slide, i) {
          var img = $("img", slide);
          return {
            src: img ? (img.getAttribute("src") || img.dataset.src || "") : "",
            en: name.en + " — " + (i + 1) + " / " + st.count,
            ar: name.ar + " — " + (i + 1) + " / " + st.count
          };
        });
      }
      st.items = galleryItems;

      if (viewport) {
        var suppressClick = false;
        viewport.addEventListener("click", function () {
          if (suppressClick) { suppressClick = false; return; }
          openLightbox(galleryItems(), st.index, viewport);
        });
        viewport.addEventListener("keydown", function (event) {
          if (event.key === "ArrowLeft") { event.preventDefault(); go(key, st.index - 1, true); }
          else if (event.key === "ArrowRight") { event.preventDefault(); go(key, st.index + 1, true); }
          else if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openLightbox(galleryItems(), st.index, viewport); }
        });
        var startX = null, startY = null;
        viewport.addEventListener("touchstart", function (event) {
          var t = event.changedTouches[0];
          startX = t.clientX; startY = t.clientY;
        }, { passive: true });
        viewport.addEventListener("touchend", function (event) {
          if (startX === null) return;
          var t = event.changedTouches[0];
          var dx = t.clientX - startX, dy = t.clientY - startY;
          startX = null;
          if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
            suppressClick = true;
            window.setTimeout(function () { suppressClick = false; }, 500);
            go(key, dx < 0 ? st.index + 1 : st.index - 1, true);
          }
        }, { passive: true });
      }
    });

    root.addEventListener("mouseenter", function () { hovered = true; });
    root.addEventListener("mouseleave", function () { hovered = false; });
    root.addEventListener("focusin", function () { paused = true; });
    root.addEventListener("focusout", function (event) {
      if (!event.relatedTarget || !root.contains(event.relatedTarget)) paused = false;
    });

    $$("[data-gallery-jump]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        selectTab(link.dataset.galleryJump, false);
        var target = $("#results");
        if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      });
    });

    mark(activeKey, false);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) play(); else stopAll();
      }, { threshold: 0.15 }).observe(root);
    }
    play();
  }

  /* ---------- FAQ accordion ---------- */
  function initFaq() {
    var items = $$(".faq-item");
    if (!items.length) return;
    function setItem(item, open) {
      var btn = $(".faq-q", item);
      var panel = $(".faq-panel", item);
      if (!btn || !panel) return;
      item.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      panel.setAttribute("aria-hidden", String(!open));
    }
    items.forEach(function (item) {
      var btn = $(".faq-q", item);
      if (!btn) return;
      setItem(item, item.classList.contains("is-open"));
      btn.addEventListener("click", function () {
        var willOpen = !item.classList.contains("is-open");
        items.forEach(function (other) { setItem(other, other === item && willOpen); });
      });
    });
  }

  /* ---------- Patient reviews carousel ---------- */
  function initReviews() {
    var root = $("[data-reviews]");
    if (!root) return;
    var slides = $$("[data-reviews-slide]", root);
    var dots = $$("[data-reviews-go]", root);
    var current = $("[data-reviews-current]", root);
    var viewport = $("[data-reviews-viewport]", root);
    var prev = $("[data-reviews-prev]", root);
    var next = $("[data-reviews-next]", root);
    var count = slides.length;
    if (count < 1) return;

    var index = 0;
    var timer = null;
    var paused = false;
    var hovered = false;
    var inView = !("IntersectionObserver" in window);

    function pad(num) { return (num < 10 ? "0" : "") + num; }

    function mark() {
      slides.forEach(function (slide, i) {
        var off = ((i - index) % count + count) % count;
        slide.classList.remove("is-active", "is-prev", "is-next");
        if (off === 0) slide.classList.add("is-active");
        else if (off === 1) slide.classList.add("is-next");
        else if (off === count - 1 && count > 2) slide.classList.add("is-prev");
        slide.setAttribute("aria-hidden", String(off !== 0));
      });
      dots.forEach(function (dot, i) {
        var on = i === index;
        dot.classList.toggle("is-active", on);
        dot.setAttribute("aria-current", on ? "true" : "false");
      });
      if (current) current.textContent = pad(index + 1);
    }

    function stop() { window.clearInterval(timer); timer = null; }

    function play() {
      stop();
      if (reduceMotion || count < 2 || !inView) return;
      timer = window.setInterval(function () {
        if (paused || hovered || document.hidden || lb.open) return;
        index = (index + 1) % count;
        mark();
      }, 6000);
    }

    function go(nextIndex, manual) {
      index = ((nextIndex % count) + count) % count;
      mark();
      if (manual) play();
    }

    function reviewItems() {
      return slides.map(function (slide, i) {
        var img = $("img", slide);
        return {
          src: img ? img.getAttribute("src") : "",
          en: "Patient review — " + (i + 1) + " / " + count,
          ar: "مراجعة — " + (i + 1) + " / " + count
        };
      });
    }

    dots.forEach(function (dot) {
      dot.addEventListener("click", function () { go(parseInt(dot.dataset.reviewsGo, 10) || 0, true); });
    });
    if (prev) prev.addEventListener("click", function () { go(index - 1, true); });
    if (next) next.addEventListener("click", function () { go(index + 1, true); });

    slides.forEach(function (slide, i) {
      var button = $("[data-reviews-open]", slide);
      if (!button) return;
      button.addEventListener("click", function () {
        if (i === index) openLightbox(reviewItems(), index, button);
        else go(i, true);
      });
    });

    if (viewport) {
      viewport.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft") { event.preventDefault(); go(index - 1, true); }
        else if (event.key === "ArrowRight") { event.preventDefault(); go(index + 1, true); }
        else if (event.key === "Enter" || event.key === " ") {
          if (event.target.closest && event.target.closest("[data-reviews-open]")) return;
          event.preventDefault();
          openLightbox(reviewItems(), index, viewport);
        }
      });
      var startX = null, startY = null;
      viewport.addEventListener("touchstart", function (event) {
        var t = event.changedTouches[0];
        startX = t.clientX; startY = t.clientY;
      }, { passive: true });
      viewport.addEventListener("touchend", function (event) {
        if (startX === null) return;
        var t = event.changedTouches[0];
        var dx = t.clientX - startX, dy = t.clientY - startY;
        startX = null;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          go(dx < 0 ? index + 1 : index - 1, true);
        }
      }, { passive: true });
    }

    root.addEventListener("mouseenter", function () { hovered = true; });
    root.addEventListener("mouseleave", function () { hovered = false; });
    root.addEventListener("focusin", function () { paused = true; });
    root.addEventListener("focusout", function (event) {
      if (!event.relatedTarget || !root.contains(event.relatedTarget)) paused = false;
    });

    mark();
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) play(); else stop();
      }, { threshold: 0.15 }).observe(root);
    }
    play();
  }

  /* ---------- Booking form ---------- */
  var TIME_VALUES = ["morning", "afternoon", "evening", "flexible"];
  var TREATMENT_VALUES = ["consultation", "hairloss", "injectables", "botox", "fillers", "collagen", "fotona", "unsure"];
  var FIELD_ORDER = ["fullName", "phone", "platform", "preferredDate", "timeSlot", "treatment"];

  function fieldFor(name) {
    if (name === "platform") {
      var radio = $('input[name="platform"]');
      return radio ? radio.closest(".field") : null;
    }
    var control = document.getElementById(name);
    return control ? control.closest(".field") : null;
  }

  function controlFor(name) {
    if (name === "platform") return $('input[name="platform"]');
    return document.getElementById(name);
  }

  function collectFormData() {
    var platform = $('input[name="platform"]:checked');
    return {
      fullName: ($("#fullName") ? $("#fullName").value : "").trim(),
      phone: ($("#phone") ? $("#phone").value : "").trim(),
      platform: platform ? platform.value : "",
      preferredDate: ($("#preferredDate") ? $("#preferredDate").value : "").trim(),
      timeSlot: ($("#timeSlot") ? $("#timeSlot").value : "").trim(),
      treatment: ($("#treatment") ? $("#treatment").value : "").trim(),
      message: ($("#message") ? $("#message").value : "").trim()
    };
  }

  function validateForm(data) {
    var errors = {};
    if (!data.fullName) errors.fullName = "nameRequired";
    else if (data.fullName.length < 2) errors.fullName = "nameShort";

    if (!data.phone) errors.phone = "phoneRequired";
    else {
      var compact = data.phone.replace(/[\s\-().]/g, "");
      if (!/^\+\d{8,15}$/.test(compact)) errors.phone = "phoneInvalid";
    }

    if (!data.platform) errors.platform = "platformRequired";

    if (!data.preferredDate) errors.preferredDate = "dateRequired";
    else if (!parseLocalDate(data.preferredDate)) errors.preferredDate = "dateRequired";
    else if (data.preferredDate < todayISO()) errors.preferredDate = "datePast";

    if (!data.timeSlot || TIME_VALUES.indexOf(data.timeSlot) === -1) errors.timeSlot = "timeRequired";
    if (!data.treatment || TREATMENT_VALUES.indexOf(data.treatment) === -1) errors.treatment = "treatmentRequired";
    return errors;
  }

  function renderErrors() {
    var t = T[currentLang];
    FIELD_ORDER.forEach(function (name) {
      var key = activeErrors[name];
      var errorEl = document.getElementById("err-" + name);
      if (errorEl) errorEl.textContent = key ? (t.errors[key] || "") : "";
      var field = fieldFor(name);
      if (field) field.classList.toggle("has-error", Boolean(key));
      if (name === "platform") {
        $$('input[name="platform"]').forEach(function (radio) {
          radio.setAttribute("aria-invalid", key ? "true" : "false");
          radio.setAttribute("aria-describedby", "err-platform");
        });
      } else {
        var control = controlFor(name);
        if (control) control.setAttribute("aria-invalid", key ? "true" : "false");
      }
    });
    var summary = $("#formErrorSummary");
    if (summary) {
      var count = Object.keys(activeErrors).length;
      summary.hidden = count === 0;
      summary.textContent = count ? t.errors.summary : "";
    }
  }

  function buildBookingMessage(data, lang) {
    var t = T[lang];
    var L = t.waLabels;
    var lines = [
      t.headerWa,
      "",
      L.name + ": " + data.fullName,
      L.phone + ": " + data.phone,
      L.platform + ": " + data.platform,
      L.date + ": " + formatDate(data.preferredDate, lang),
      L.time + ": " + (t.times[data.timeSlot] || data.timeSlot),
      L.treatment + ": " + (t.treatments[data.treatment] || data.treatment)
    ];
    if (data.message) lines.push(L.message + ": " + data.message);
    return lines.join("\n");
  }

  function backToForm() {
    var wrap = $("#bookingSuccess");
    var formWrap = $("#bookingFormWrap");
    if (wrap) wrap.hidden = true;
    if (formWrap) formWrap.hidden = false;
    var card = formWrap ? formWrap.closest(".booking-card") : null;
    if (card) card.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    var nameInput = $("#fullName");
    if (nameInput) { try { nameInput.focus({ preventScroll: true }); } catch (err) { nameInput.focus(); } }
  }

  function renderConfirmation(announce) {
    var wrap = $("#bookingSuccess");
    var formWrap = $("#bookingFormWrap");
    var data = lastBooking;
    if (!wrap || !formWrap || !data) return;
    var t = T[currentLang];
    var message = buildBookingMessage(data, currentLang);
    var waReady = isWhatsAppConfigured();
    var emailReady = emailIsConfigured();
    var waHref = waReady ? whatsappLink(message) : "";
    var mailHref = emailReady
      ? "mailto:" + String(CONFIG.EMAIL).trim() + "?subject=" + encodeURIComponent(t.emailSubject + " — " + data.fullName) + "&body=" + encodeURIComponent(message)
      : "";

    var rows = [
      { label: t.labels.name, value: escapeHTML(data.fullName) },
      { label: t.labels.phone, value: '<bdi dir="ltr">' + escapeHTML(data.phone) + "</bdi>" },
      { label: t.labels.platform, value: escapeHTML(data.platform) },
      { label: t.labels.date, value: escapeHTML(formatDate(data.preferredDate, currentLang)) },
      { label: t.labels.time, value: escapeHTML(t.times[data.timeSlot] || data.timeSlot) },
      { label: t.labels.treatment, value: escapeHTML(t.treatments[data.treatment] || data.treatment) }
    ];
    if (data.message) rows.push({ label: t.labels.message, value: escapeHTML(data.message).replace(/\n/g, "<br>") });

    var html = '<span class="success-icon" aria-hidden="true"><svg class="icon"><use href="#i-check"></use></svg></span>';
    html += '<h3 class="success-title">' + escapeHTML(t.confirmTitle) + "</h3>";
    html += '<p class="success-text">' + escapeHTML(t.confirmText) + "</p>";
    html += '<div class="success-summary">' + rows.map(function (row) {
      return '<div class="success-row"><span class="success-label">' + escapeHTML(row.label) + '</span><span class="success-value">' + row.value + "</span></div>";
    }).join("") + "</div>";

    html += '<div class="success-actions">';
    if (waReady) {
      html += '<a class="btn btn--wa-solid btn--lg btn--block" href="' + escapeHTML(waHref) + '" target="_blank" rel="noopener noreferrer"><svg class="icon" aria-hidden="true"><use href="#i-whatsapp"></use></svg><span>' + escapeHTML(t.sendWa) + "</span></a>";
    }
    if (emailReady) {
      html += '<a class="btn btn--outline btn--lg btn--block" href="' + escapeHTML(mailHref) + '"><svg class="icon" aria-hidden="true"><use href="#i-mail"></use></svg><span>' + escapeHTML(t.sendEmail) + "</span></a>";
    }
    html += '<button type="button" class="link-btn" data-edit-booking>' + escapeHTML(t.edit) + "</button></div>";

    if (!waReady) {
      html += '<p class="success-note is-warning" role="status">' + escapeHTML(t.waNotConfigured) + "</p>";
    } else if (!emailReady) {
      html += '<p class="success-note">' + escapeHTML(t.sentHint) + "</p>";
    }

    wrap.innerHTML = html;
    wrap.hidden = false;
    formWrap.hidden = true;

    var edit = $("[data-edit-booking]", wrap);
    if (edit) edit.addEventListener("click", backToForm);

    if (announce) {
      try { wrap.focus({ preventScroll: true }); } catch (err) { wrap.focus(); }
      var card = wrap.closest(".booking-card");
      if (card) card.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    }
  }

  function initBooking() {
    var form = $("#bookingForm");
    if (!form) return;
    var dateInput = $("#preferredDate");
    if (dateInput) dateInput.min = todayISO();
    $$('input[name="platform"]').forEach(function (radio) { radio.setAttribute("aria-describedby", "err-platform"); });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = collectFormData();
      activeErrors = validateForm(data);
      renderErrors();
      var firstInvalid = FIELD_ORDER.find(function (name) { return activeErrors[name]; });
      if (firstInvalid) {
        var control = controlFor(firstInvalid);
        if (control) { try { control.focus(); } catch (err) { /* ignore */ } }
        return;
      }
      lastBooking = data;
      renderConfirmation(true);
    });

    function handleFieldChange(event) {
      var target = event.target;
      var name = target && target.name;
      if (!name || !activeErrors[name] || !Object.keys(activeErrors).length) return;
      var fresh = validateForm(collectFormData());
      if (fresh[name]) activeErrors[name] = fresh[name];
      else delete activeErrors[name];
      renderErrors();
    }
    form.addEventListener("input", handleFieldChange);
    form.addEventListener("change", handleFieldChange);
  }

  function initBookingLinks() {
    $$("[data-book-treatment]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        var success = $("#bookingSuccess");
        if (success && !success.hidden) backToForm();
        var select = $("#treatment");
        var wanted = link.dataset.bookTreatment;
        if (select && wanted) {
          var exists = Array.prototype.some.call(select.options, function (option) { return option.value === wanted; });
          if (exists) {
            select.value = wanted;
            if (activeErrors.treatment) {
              var fresh = validateForm(collectFormData());
              if (fresh.treatment) activeErrors.treatment = fresh.treatment;
              else delete activeErrors.treatment;
              renderErrors();
            }
          }
        }
        var target = $("#booking");
        if (target) target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        window.setTimeout(function () {
          var nameInput = $("#fullName");
          if (nameInput) { try { nameInput.focus({ preventScroll: true }); } catch (err) { /* ignore */ } }
        }, reduceMotion ? 0 : 560);
      });
    });
  }

  /* ---------- Start ---------- */
  initLanguageToggle();
  initGlobalClicks();
  initSocials();
  initMenu();
  initHeader();
  initReveal();
  initParallax();
  initScrollUi();
  initCursorGlow();
  initLightbox();
  initGallery();
  initFaq();
  initReviews();
  initBooking();
  initBookingLinks();
  applyLanguage(getInitialLang(), false);
})();
