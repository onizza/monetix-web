/* Monetix: Budget & Debt Planner (v1.4.2) — Interactive UI Controller
   Zero external dependencies. Zero Unicode emojis. */
(() => {
  'use strict';

  const THEME_STORAGE_KEY = 'monetix_theme';
  const LANG_STORAGE_KEY = 'monetix_lang';
  const root = document.documentElement;

  const SHOWCASE_SLIDES = {
    desktop: [
      {
        src: 'assets/desktop-overview.webp',
        altEn: 'Monetix Windows desktop Overview dashboard showing Real Safe-to-Spend Today, Net Worth, and Emergency Shield',
        altTh: 'หน้าจอภาพรวม Monetix บนเดสก์ท็อป แสดงยอดใช้ได้จริงวันนี้ ความมั่งคั่งสุทธิ และเกราะฉุกเฉิน',
        en: 'Overview Command Center: Real Safe-to-Spend Today, Net Worth telemetry, Emergency Shield, and instant Quick Capture.',
        th: 'ศูนย์ควบคุมภาพรวม: แสดงยอดใช้ได้จริงวันนี้ ความมั่งคั่งสุทธิ เกราะเงินสำรองฉุกเฉิน และบันทึกด่วนในคลิกเดียว'
      },
      {
        src: 'assets/desktop-pockets.webp',
        altEn: 'Monetix 4-Pocket Payday Auto-Split workspace on Windows desktop',
        altTh: 'หน้าจอแบ่งเงิน 4 กระเป๋าอัตโนมัติใน Monetix บนเดสก์ท็อป',
        en: '4-Pocket Payday Auto-Split: Route every payday into Fixed Bills, Future Goals, Emergency Vault, and Daily Variable.',
        th: 'แบ่งเงิน 4 กระเป๋าอัตโนมัติ: จัดสรรรายรับทุกงวดเข้ากระเป๋าค่าใช้จ่ายคงที่ เป้าหมายอนาคต เงินสำรองฉุกเฉิน และใช้จ่ายรายวัน'
      },
      {
        src: 'assets/desktop-debt.webp',
        altEn: 'Monetix Debt Crusher Snowball vs Avalanche simulator on Windows desktop',
        altTh: 'หน้าจอ Debt Crusher เปรียบเทียบแผนปลดหนี้ Snowball และ Avalanche บนเดสก์ท็อป',
        en: 'Debt Crusher Simulator: Compare Debt Snowball vs. Avalanche with real interest savings, due-date badges, and DSR guardrails.',
        th: 'จำลองแผนปลดหนี้ Debt Crusher: เปรียบเทียบ Snowball กับ Avalanche พร้อมยอดดอกเบี้ยที่ประหยัดได้จริงและเกณฑ์ประเมิน DSR'
      },
      {
        src: 'assets/desktop-networth.webp',
        altEn: 'Monetix Net Worth, asset categories, and Emergency Shield on Windows desktop',
        altTh: 'หน้าจอความมั่งคั่งสุทธิ สัดส่วนสินทรัพย์ และเกราะฉุกเฉินบนเดสก์ท็อป',
        en: 'Net Worth & Emergency Shield: Categorized asset mix, 3/6/12-month emergency runway tracker, and dedicated Sinking Funds.',
        th: 'ความมั่งคั่งสุทธิและเกราะฉุกเฉิน: ติดตามสัดส่วนสินทรัพย์ เงินสำรอง 3/6/12 เดือน และกองทุนกันสำรอง Sinking Funds'
      },
      {
        src: 'assets/desktop-vault.webp',
        altEn: 'Monetix 7-language offline SQLite vault settings, PIN lock, and local backup on Windows desktop',
        altTh: 'หน้าจอตั้งค่าคลังข้อมูลออฟไลน์ 7 ภาษา ระบบล็อก PIN และการสำรองข้อมูลบนเดสก์ท็อป',
        en: 'Private Offline Vault: 7 languages, 7 ISO-4217 currencies, System/Dark/Light themes, 4-digit PIN lock, and local .zip backups.',
        th: 'คลังข้อมูลออฟไลน์ส่วนตัว: รองรับ 7 ภาษา 7 สกุลเงิน ธีมมืด/สว่าง/ตามระบบ ล็อกรหัส PIN 4 หลัก และสำรองไฟล์ .zip ในเครื่อง'
      }
    ],
    mobile: [
      {
        src: 'assets/mobile-overview.webp',
        altEn: 'Monetix Android mobile Overview screen with Real Safe-to-Spend Today',
        altTh: 'หน้าจอภาพรวม Monetix บนมือถือ Android แสดงยอดใช้ได้จริงวันนี้',
        en: 'Real Safe-to-Spend Today on Android: Know your safe daily spending limit after reserving upcoming bills and sinking funds.',
        th: 'ยอดใช้ได้จริงวันนี้บน Android: รู้งบใช้จ่ายปลอดภัยรายวันหลังจากกันยอดบิลที่ใกล้ถึงกำหนดและเงินสำรองล่วงหน้า'
      },
      {
        src: 'assets/mobile-pockets.webp',
        altEn: 'Monetix Android 4-Pocket Payday Auto-Split and daily income cadence',
        altTh: 'หน้าจอแบ่งเงิน 4 กระเป๋าอัตโนมัติบนมือถือ Android',
        en: '4-Pocket Auto-Split on Mobile: Supports Monthly, Bi-Weekly, Weekly, and Daily income cadences with exact cent rounding.',
        th: 'แบ่งเงิน 4 กระเป๋าบนมือถือ: รองรับรอบรายรับรายเดือน รายปักษ์ รายสัปดาห์ และรายวัน ด้วยการคำนวณทศนิยมแม่นยำ'
      },
      {
        src: 'assets/mobile-debt.webp',
        altEn: 'Monetix Android Debt Crusher Snowball vs Avalanche and DSR Guardrail',
        altTh: 'หน้าจอ Debt Crusher และเกณฑ์ประเมิน DSR บนมือถือ Android',
        en: 'Debt Crusher & DSR Guardrail: Separate Reducing-Balance and Flat-Rate loans accurately without overstating interest savings.',
        th: 'แผนปลดหนี้และเกณฑ์ DSR: แยกคำนวณดอกเบี้ยลดต้นลดดอกและดอกเบี้ยคงที่อย่างถูกต้อง พร้อมจำลองความสามารถในการผ่อนชำระ'
      },
      {
        src: 'assets/mobile-networth.webp',
        altEn: 'Monetix Android Emergency Shield and Sinking Funds planner',
        altTh: 'หน้าจอเกราะฉุกเฉินและ Sinking Funds บนมือถือ Android',
        en: 'Emergency Shield & Sinking Funds: Protect your 3/6/12-month emergency buffer and plan annual insurance, tax, or travel reserves.',
        th: 'เกราะฉุกเฉินและ Sinking Funds: ดูแลเงินสำรองฉุกเฉิน 3/6/12 เดือน และวางแผนกันเงินสำหรับประกัน ภาษี และทริปประจำปี'
      },
      {
        src: 'assets/mobile-ocr.webp',
        altEn: 'Monetix Android on-device multi-slip OCR and international currency detection',
        altTh: 'หน้าจอสแกนสลิปบนเครื่องและรองรับหลายสกุลเงินใน Monetix บนมือถือ Android',
        en: 'On-Device Slip OCR & Batch Import: Extract amounts and currencies privately on your phone via OS Photo Picker with zero SMS access.',
        th: 'สแกนสลิปบนเครื่องและนำเข้าเป็นชุด: อ่านยอดและสกุลเงินจากสลิปแบบส่วนตัวผ่าน OS Photo Picker โดยไม่ขอสิทธิ์อ่าน SMS'
      }
    ]
  };

  function safeReadStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }

  function resolveInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const queryLang = (params.get('lang') || '').trim().toLowerCase();
      if (queryLang === 'th' || queryLang === 'en') {
        return queryLang;
      }
    } catch {
      // Ignore URLSearchParams errors
    }

    const hash = (window.location.hash || '').trim().toLowerCase();
    if (hash === '#th') {
      return 'th';
    }
    if (hash === '#en') {
      return 'en';
    }

    const saved = (safeReadStorage(LANG_STORAGE_KEY) || '').trim().toLowerCase();
    if (saved === 'th' || saved === 'en') {
      return saved;
    }

    const attr = (root.getAttribute('data-lang') || '').trim().toLowerCase();
    return attr === 'th' ? 'th' : 'en';
  }

  function resolveInitialTheme() {
    const saved = (safeReadStorage(THEME_STORAGE_KEY) || '').trim().toLowerCase();
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }

    const attr = (root.getAttribute('data-theme') || '').trim().toLowerCase();
    return attr === 'light' ? 'light' : 'dark';
  }

  function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');

    function applyTheme(theme, persist) {
      const next = theme === 'light' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      if (themeToggle) {
        themeToggle.setAttribute('aria-pressed', next === 'light' ? 'true' : 'false');
        themeToggle.setAttribute(
          'aria-label',
          next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
        );
      }
      if (persist) {
        safeWriteStorage(THEME_STORAGE_KEY, next);
      }
    }

    applyTheme(resolveInitialTheme(), false);

    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        applyTheme(current === 'dark' ? 'light' : 'dark', true);
      });
    }
  }

  function initLanguage() {
    const langToggle = document.getElementById('lang-toggle');

    function applyLang(lang, persist) {
      const next = lang === 'th' ? 'th' : 'en';
      root.setAttribute('data-lang', next);
      root.setAttribute('lang', next);
      if (langToggle) {
        langToggle.setAttribute('aria-pressed', next === 'th' ? 'true' : 'false');
        langToggle.setAttribute(
          'aria-label',
          next === 'en' ? 'Switch interface language to Thai' : 'Switch interface language to English'
        );
      }
      if (persist) {
        safeWriteStorage(LANG_STORAGE_KEY, next);
      }
    }

    applyLang(resolveInitialLang(), false);

    if (langToggle) {
      langToggle.addEventListener('click', () => {
        const current = root.getAttribute('data-lang') === 'th' ? 'th' : 'en';
        applyLang(current === 'en' ? 'th' : 'en', true);
      });
    }
  }

  function initMobileNav() {
    const menuToggle = document.getElementById('nav-menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (!menuToggle || !navLinks) {
      return;
    }

    function setOpen(isOpen) {
      navLinks.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }

    menuToggle.addEventListener('click', () => {
      const open = !navLinks.classList.contains('is-open');
      setOpen(open);
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
        setOpen(false);
        menuToggle.focus();
      }
    });
  }

  function initShowcase() {
    const frame = document.querySelector('.showcase-frame');
    const img = document.getElementById('showcase-img');
    const captionEn = document.getElementById('showcase-caption-en');
    const captionTh = document.getElementById('showcase-caption-th');
    const platformTabs = Array.from(document.querySelectorAll('.platform-tab[data-platform]'));
    const slidePills = Array.from(document.querySelectorAll('.slide-pill[data-slide]'));

    if (!frame || !img || platformTabs.length === 0 || slidePills.length === 0) {
      return;
    }

    let currentPlatform = 'desktop';
    let currentSlide = 0;

    function render() {
      const slides = SHOWCASE_SLIDES[currentPlatform] || SHOWCASE_SLIDES.desktop;
      const safeIndex = Math.max(0, Math.min(currentSlide, slides.length - 1));
      const slide = slides[safeIndex];

      frame.classList.toggle('is-mobile', currentPlatform === 'mobile');
      img.setAttribute('src', slide.src);
      img.setAttribute(
        'alt',
        root.getAttribute('data-lang') === 'th' ? slide.altTh : slide.altEn
      );

      if (captionEn) {
        captionEn.textContent = slide.en;
      }
      if (captionTh) {
        captionTh.textContent = slide.th;
      }

      platformTabs.forEach((tab) => {
        const isActive = tab.getAttribute('data-platform') === currentPlatform;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      slidePills.forEach((pill) => {
        const idx = Number.parseInt(pill.getAttribute('data-slide') || '0', 10);
        const isActive = idx === safeIndex;
        pill.classList.toggle('is-active', isActive);
        pill.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }

    platformTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const nextPlatform = tab.getAttribute('data-platform');
        if (nextPlatform === 'desktop' || nextPlatform === 'mobile') {
          currentPlatform = nextPlatform;
          render();
        }
      });
    });

    slidePills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const idx = Number.parseInt(pill.getAttribute('data-slide') || '0', 10);
        if (!Number.isNaN(idx)) {
          currentSlide = idx;
          render();
        }
      });
    });

    render();
  }

  function initFaqAccordion() {
    const items = Array.from(document.querySelectorAll('details.faq-item'));
    if (items.length === 0) {
      return;
    }

    items.forEach((item) => {
      item.addEventListener('toggle', () => {
        if (!item.open) {
          return;
        }
        items.forEach((other) => {
          if (other !== item && other.open) {
            other.open = false;
          }
        });
      });
    });
  }

  initTheme();
  initLanguage();
  initMobileNav();
  initShowcase();
  initFaqAccordion();
})();
