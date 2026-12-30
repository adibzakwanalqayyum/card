(function () {
  // =========================================================================
  // DOM REFERENCES & CORE STATE (AUDITED & NULL-SAFE AGAINST index.html)
  // =========================================================================
  const cardStage = document.getElementById('cardStage');
  const cardInner = document.getElementById('cardInner');
  const cardShadow = document.getElementById('cardShadow');
  const cardContactShadow = document.getElementById('cardContactShadow');
  const availabilityBar = document.getElementById('availabilityBar');
  const cardHeader = document.getElementById('cardHeader');
  const copyrightBar = document.getElementById('copyrightBar');
  const copyrightNotice = document.getElementById('copyrightNotice');
  const controlsBar = document.getElementById('controlsBar');
  const actionsNav = document.getElementById('actionsNav');
  const officialBioBar = document.getElementById('officialBioBar');
  const officialBioBtn = document.getElementById('officialBioBtn');
  const themeColorMeta = document.getElementById('themeColorMeta') || document.querySelector('meta[name="theme-color"]');

  const faceBM = document.getElementById('faceBM');
  const faceEN = document.getElementById('faceEN');
  const facePhoto = document.getElementById('facePhoto');
  const allFaces = [faceBM, faceEN, facePhoto].filter(Boolean);
  const faceLayers = new Map(
    allFaces.map((face) => [
      face,
      {
        spotUv: face.querySelector('.card-spot-uv'),
        spotUvBase: face.querySelector('.card-spot-uv-base'),
        sheen: face.querySelector('.card-sheen'),
        shade: face.querySelector('.card-shade')
      }
    ])
  );

  const frontImg = document.getElementById('frontImg');
  const backImg = document.getElementById('backImg');
  const photoImg = document.getElementById('photoImg');
  const frontFallback = document.getElementById('frontFallback');
  const backFallback = document.getElementById('backFallback');
  const photoFallback = document.getElementById('photoFallback');

  const localPreviewBar = document.getElementById('localPreviewBar');
  const uploadFrontInput = document.getElementById('uploadFrontInput');
  const uploadBackInput = document.getElementById('uploadBackInput');
  const uploadPhotoInput = document.getElementById('uploadPhotoInput');
  const uploadContactInput = document.getElementById('uploadContactInput');

  const statusPill = document.getElementById('statusPill');
  const statusDot = document.getElementById('statusDot');
  const statusNodes = Array.from(document.querySelectorAll('[data-status]'));
  const hintNodes = Array.from(document.querySelectorAll('[data-hint]'));
  const langNodes = Array.from(document.querySelectorAll('[data-lang]'));
  const scanNodes = Array.from(document.querySelectorAll('[data-scan]'));

  const btnBM = document.getElementById('btnBM');
  const btnPhoto = document.getElementById('btnPhoto');
  const btnEN = document.getElementById('btnEN');
  const shareCardBtn = document.getElementById('shareCardBtn');
  const scanModeBtn = document.getElementById('scanModeBtn');
  const exitScanModeBtn = document.getElementById('exitScanModeBtn');

  const saveContactBtn = document.getElementById('saveContactBtn');
  const linktreeBtn = document.getElementById('linktreeBtn');
  const cvBtn = document.getElementById('cvBtn');
  const callBtn = document.getElementById('callBtn');
  const chatBtn = document.getElementById('chatBtn');
  const emailBtn = document.getElementById('emailBtn');
  const downloadCardBtn = document.getElementById('downloadCardBtn');
  const toastBanner = document.getElementById('toastBanner');

  const saveCardModal = document.getElementById('saveCardModal');
  const saveCardModalImg = document.getElementById('saveCardModalImg');
  const saveCardModalTitle = document.getElementById('saveCardModalTitle');
  const saveCardModalHint = document.getElementById('saveCardModalHint');
  const saveCardModalClose = document.getElementById('saveCardModalClose');
  const saveCardModalCloseLabel = document.getElementById('saveCardModalCloseLabel');

  // I. Smart Call Choice Sheet Elements
  const contactChoiceModal = document.getElementById('contactChoiceModal');
  const contactChoiceClose = document.getElementById('contactChoiceClose');
  const contactChoiceCloseLabel = document.getElementById('contactChoiceCloseLabel');
  const directCallAction = document.getElementById('directCallAction');
  const directCallLabel = document.getElementById('directCallLabel');
  const whatsappCallAction = document.getElementById('whatsappCallAction');
  const whatsappCallLabel = document.getElementById('whatsappCallLabel');
  const telegramCallAction = document.getElementById('telegramCallAction');
  const telegramCallLabel = document.getElementById('telegramCallLabel');

  // J. Smart Message / Chat Choice Sheet Elements
  const chatChoiceModal = document.getElementById('chatChoiceModal');
  const chatChoiceClose = document.getElementById('chatChoiceClose');
  const chatChoiceCloseLabel = document.getElementById('chatChoiceCloseLabel');
  const smsChatAction = document.getElementById('smsChatAction');
  const smsChatLabel = document.getElementById('smsChatLabel');
  const whatsappChatAction = document.getElementById('whatsappChatAction');
  const whatsappChatLabel = document.getElementById('whatsappChatLabel');
  const telegramChatAction = document.getElementById('telegramChatAction');
  const telegramChatLabel = document.getElementById('telegramChatLabel');
  const chatGreetingToggle = document.getElementById('chatGreetingToggle');
  const chatGreetingToggleLabel = document.getElementById('chatGreetingToggleLabel');

  // K. Smart Email Choice Sheet Elements
  const emailChoiceModal = document.getElementById('emailChoiceModal');
  const emailChoiceClose = document.getElementById('emailChoiceClose');
  const emailChoiceCloseLabel = document.getElementById('emailChoiceCloseLabel');
  const mailAppAction = document.getElementById('mailAppAction');
  const mailAppLabel = document.getElementById('mailAppLabel');
  const gmailWebAction = document.getElementById('gmailWebAction');
  const gmailWebLabel = document.getElementById('gmailWebLabel');
  const outlookWebAction = document.getElementById('outlookWebAction');
  const outlookWebLabel = document.getElementById('outlookWebLabel');

  // L. Official Profile & Biodata Quick-Copy Sheet Elements
  const officialBioModal = document.getElementById('officialBioModal');
  const officialBioTitle = document.getElementById('officialBioTitle');
  const officialBioClose = document.getElementById('officialBioClose');
  const officialBioCloseLabel = document.getElementById('officialBioCloseLabel');
  const officialAffiliationSectionLabel = document.getElementById('officialAffiliationSectionLabel');
  const officialBioRole = document.getElementById('officialBioRole');
  const officialBioAffiliation = document.getElementById('officialBioAffiliation');
  const officialBioPhone = document.getElementById('officialBioPhone');
  const officialBioEmail = document.getElementById('officialBioEmail');
  const officialBioSectionLabel = document.getElementById('officialBioSectionLabel');
  const officialBioText = document.getElementById('officialBioText');
  const copyOfficialBioBtn = document.getElementById('copyOfficialBioBtn');
  const copyOfficialBioLabel = document.getElementById('copyOfficialBioLabel');
  const copyAffiliationBtn = document.getElementById('copyAffiliationBtn');
  const copyAffiliationLabel = document.getElementById('copyAffiliationLabel');
  const copyBothBioBtn = document.getElementById('copyBothBioBtn');
  const copyBothBioLabel = document.getElementById('copyBothBioLabel');

  // M. Native Share & Offline QR Modal Elements
  const shareQrModal = document.getElementById('shareQrModal');
  const shareQrClose = document.getElementById('shareQrClose');
  const offlineQrBox = document.getElementById('offlineQrBox');
  const shareQrUrlText = document.getElementById('shareQrUrlText');
  const copyShareLinkBtn = document.getElementById('copyShareLinkBtn');
  const nativeShareActionBtn = document.getElementById('nativeShareActionBtn');

  // N. Persistent Copyright Protection Modal Elements
  const copyrightModal = document.getElementById('copyrightModal');
  const copyrightModalText = document.getElementById('copyrightModalText');
  const copyrightAcknowledgeBtn = document.getElementById('copyrightAcknowledgeBtn');

  const CARD_HALF_Z = 1;
  const CENTER_RADIUS = 0.34;
  const CORNER_RADIUS = 0.60;
  const BUTTON_POLISH_MS = 115;
  const BUTTON_POLISH_LONG_MS = 220;
  const COPYRIGHT_LONG_PRESS_MS = 450;
  const COPYRIGHT_MOVE_TOLERANCE_PX = 10;

  const state = {
    view: 'bm',
    lang: 'bm',
    isScanMode: false,
    isScanRotated: false,
    frontLoaded: false,
    backLoaded: false,
    photoLoaded: false,
    contactPhotoLoaded: false,
    contactPhotoImg: null,
    frontSrc: '',
    backSrc: '',
    photoSrc: '',
    probesFinished: 0,
    pendingResize: false,
    landscapeRatio: 1064 / 638,
    qrRenderedUrl: '',
    lastCopyrightDateKey: ''
  };

  const phys = {
    mode: 'idle',
    axis: 'Y',
    frontFace: faceBM,
    backFace: faceEN,
    primaryDeg: 0,
    primaryVel: 0,
    targetDeg: 0,
    offDeg: 0,
    offVel: 0,
    targetOffDeg: 0,
    pressRx: 0,
    pressRxVel: 0,
    targetPressRx: 0,
    pressRy: 0,
    pressRyVel: 0,
    targetPressRy: 0,
    liftZ: 0,
    liftVel: 0,
    targetLiftZ: 0,
    pressScale: 1,
    pressScaleVel: 0,
    targetPressScale: 1,
    pendingView: null,
    rafId: null,
    lastTime: 0,
    halfwayHapticFired: false,
    entranceActive: false,
    entranceStart: 0,
    entranceDuration: 320,
    glintPending: false,
    glintActive: false,
    glintStart: 0,
    glintDuration: 920
  };

  const drag = {
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lockedAxis: null,
    lockedDir: null,
    originDelta: 0,
    samples: [],
    normX: 0,
    normY: 0,
    interruptedFlip: false,
    savedTargetDeg: 0,
    savedAxis: 'Y',
    baseDeg: 0
  };

  const tilt = {
    active: false,
    hasGyro: false,
    permissionRequested: false,
    permissionInFlight: false,
    usingCursor: false,
    baseMat: null,
    prevGyroMat: null,
    lastCurMat: null,
    lastGyroTime: 0,
    lastActiveGyroMoveTime: 0,
    isGyroMoving: false,
    gyroSpeed: 0,
    baseGx: null,
    baseGy: null,
    baseGz: null,
    curRx: 0,
    curRy: 0,
    targetRx: 0,
    targetRy: 0,
    inertiaRx: 0,
    inertiaRy: 0,
    inertiaZ: 0,
    lastCursorX: null,
    lastCursorY: null,
    lastCursorMoveTime: 0,
    cursorMovedThisFrame: false,
    cursorEngage: 0,
    cursorPosRx: 0,
    cursorPosRy: 0
  };

  let toastTimer = null;
  let modeTransitionTimer = null;
  let wakeLockSentinel = null;
  let lastAppliedLang = null;
  const polishingButtons = new WeakSet();
  const longPressVisualRafs = new WeakMap();

  function savePreferredCardLang(lang) {
    try {
      if (lang === 'bm' || lang === 'en') {
        localStorage.setItem('preferredCardLang', lang);
      }
    } catch (_) {}
  }

  // Prevent unintended pinch-zoom or drag-selection ghosts
  document.addEventListener('gesturestart', (e) => {
    e.preventDefault();
  }, { passive: false });

  document.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches.length > 1) {
      e.preventDefault();
    }
  }, { passive: false });

  if (cardStage) {
    cardStage.addEventListener('dragstart', (e) => {
      e.preventDefault();
    });
  }

  document.addEventListener('selectstart', (e) => {
    const target = e.target;
    const tag = target && target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (target && typeof target.closest === 'function' && target.closest('.allow-context')) return;
    e.preventDefault();
  });

  // =========================================================================
  // MODERN WEB CAPABILITIES, BUTTON POLISH & MODAL HELPERS
  // =========================================================================
  const CARD_SHARE_URL = 'https://adibzakwanalqayyum.github.io/card/';
  const PHONE_E164 = '+60105651694';
  const PHONE_DISPLAY = '+60 10 565 1694';
  const WA_NUMBER = '60105651694';

  const reducedMotionQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  function prefersReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function triggerHaptic(durationMs = 9) {
    if (prefersReducedMotion()) return;
    try {
      if (navigator && typeof navigator.vibrate === 'function') {
        navigator.vibrate(durationMs);
      }
    } catch (_) {}
  }

  function setLocalPreviewVisible(visible) {
    if (!localPreviewBar) return;
    localPreviewBar.hidden = !visible;
    localPreviewBar.classList.toggle('hidden', !visible);
  }

  function openModalBackdrop(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
  }

  // Blur focused descendant BEFORE setting aria-hidden="true" to prevent Chrome/Edge focus warnings
  function closeModalBackdrop(modalEl) {
    if (!modalEl) return;
    try {
      const activeEl = document.activeElement;
      if (activeEl && modalEl.contains(activeEl) && typeof activeEl.blur === 'function') {
        activeEl.blur();
      }
    } catch (_) {}
    modalEl.setAttribute('aria-hidden', 'true');
    modalEl.classList.remove('is-open');
  }

  function isModalOpen(modalEl) {
    return Boolean(modalEl && modalEl.classList.contains('is-open'));
  }

  // Standard .tactile-btn 115ms frame-synced press-and-release completion helper
  function runWithButtonPolish(btn, callback, customDurationMs) {
    if (typeof callback !== 'function') return;
    if (prefersReducedMotion() || !btn || !btn.classList || !btn.classList.contains('tactile-btn')) {
      callback();
      return;
    }
    if (polishingButtons.has(btn)) return;

    const targetMs = typeof customDurationMs === 'number' ? customDurationMs : BUTTON_POLISH_MS;

    polishingButtons.add(btn);
    btn.classList.add('is-polishing');

    let finished = false;
    let startTime = 0;
    let rafHandle = 0;

    function finish() {
      if (finished) return;
      finished = true;
      if (rafHandle) cancelAnimationFrame(rafHandle);
      btn.removeEventListener('transitionend', onMotionEnd);
      btn.removeEventListener('animationend', onMotionEnd);
      btn.classList.remove('is-polishing');
      polishingButtons.delete(btn);
      callback();
    }

    function onMotionEnd(e) {
      if (e.target !== btn) return;
      if (e.type === 'transitionend' && e.propertyName && e.propertyName !== 'transform') return;
      if (startTime > 0 && (performance.now() - startTime) < targetMs * 0.8) return;
      finish();
    }

    function tick(now) {
      if (finished) return;
      if (startTime === 0) startTime = now;
      if ((now - startTime) >= targetMs) {
        finish();
      } else {
        rafHandle = requestAnimationFrame(tick);
      }
    }

    btn.addEventListener('transitionend', onMotionEnd);
    btn.addEventListener('animationend', onMotionEnd);
    rafHandle = requestAnimationFrame(tick);
  }

  // 220ms .is-pressing tactile visual feedback for external <a class="tactile-btn-long"> links
  function playLongLinkPressVisual(el) {
    if (!el || !el.classList || prefersReducedMotion()) return;
    const prevRaf = longPressVisualRafs.get(el);
    if (prevRaf) cancelAnimationFrame(prevRaf);

    el.classList.add('is-pressing');
    let startTime = 0;

    function step(now) {
      if (startTime === 0) startTime = now;
      if ((now - startTime) >= BUTTON_POLISH_LONG_MS) {
        el.classList.remove('is-pressing');
        longPressVisualRafs.delete(el);
      } else {
        longPressVisualRafs.set(el, requestAnimationFrame(step));
      }
    }

    longPressVisualRafs.set(el, requestAnimationFrame(step));
  }

  function bindTactileLongExternalLink(el) {
    if (!el) return;

    el.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      playLongLinkPressVisual(el);
    }, { passive: true });

    el.addEventListener('click', (e) => {
      if (e.defaultPrevented) return;
      playLongLinkPressVisual(el);

      const isStandalone = (typeof window.matchMedia === 'function' && window.matchMedia('(display-mode: standalone)').matches) ||
        window.navigator.standalone === true;

      if (isStandalone) {
        e.preventDefault();
        const win = window.open(el.href, '_blank', 'noopener,noreferrer');
        if (!win || win.closed) {
          window.location.assign(el.href);
        }
      }
    });
  }

  function clearStuckButtonVisuals() {
    document.querySelectorAll('.tactile-btn-long.is-pressing').forEach((el) => {
      const prevRaf = longPressVisualRafs.get(el);
      if (prevRaf) {
        cancelAnimationFrame(prevRaf);
        longPressVisualRafs.delete(el);
      }
      el.classList.remove('is-pressing');
    });
    if (saveContactBtn) saveContactBtn.classList.remove('is-glowing');
  }

  function syncThemeColor() {
    if (!themeColorMeta) return;
    const color = state.isScanMode ? '#090F1E' : '#F7F5F0';
    if (themeColorMeta.getAttribute('content') !== color) {
      themeColorMeta.setAttribute('content', color);
    }
  }

  function showToast(message) {
    if (!toastBanner) return;
    toastBanner.textContent = message;
    toastBanner.classList.remove('opacity-0');
    toastBanner.classList.add('opacity-100');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastBanner.classList.remove('opacity-100');
      toastBanner.classList.add('opacity-0');
    }, 2400);
  }

  function copyTextToClipboard(text) {
    triggerHaptic(8);
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.opacity = '0';
      textarea.style.userSelect = 'text';
      textarea.style.webkitUserSelect = 'text';
      document.body.appendChild(textarea);
      textarea.select();
      textarea.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (ok) return true;
    } catch (_) {}

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(text).catch(() => {});
        return true;
      }
    } catch (_) {}
    return false;
  }

  // =========================================================================
  // DAILY COPYRIGHT DATE ENGINE (ASIA/KUALA_LUMPUR)
  // =========================================================================
  const EN_MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const BM_MONTHS_SHORT = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
  const EN_MONTHS_FULL = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const BM_MONTHS_FULL = [
    'Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun',
    'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'
  ];

  let copyrightDateFormatter = null;
  try {
    if (typeof Intl !== 'undefined' && typeof Intl.DateTimeFormat === 'function') {
      copyrightDateFormatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kuala_Lumpur',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric'
      });
    }
  } catch (_) {
    copyrightDateFormatter = null;
  }

  function getMalaysiaDateParts() {
    const now = new Date();
    if (copyrightDateFormatter && typeof copyrightDateFormatter.formatToParts === 'function') {
      try {
        const parts = copyrightDateFormatter.formatToParts(now);
        let year = 0;
        let month = 0;
        let day = 0;
        for (let i = 0; i < parts.length; i++) {
          const p = parts[i];
          if (p.type === 'year') year = parseInt(p.value, 10);
          else if (p.type === 'month') month = parseInt(p.value, 10);
          else if (p.type === 'day') day = parseInt(p.value, 10);
        }
        if (year > 0 && month >= 1 && month <= 12 && day >= 1 && day <= 31) {
          return { year, month, day };
        }
      } catch (_) {}
    }

    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const myt = new Date(utcMs + 8 * 3600000);
    return {
      year: myt.getFullYear(),
      month: myt.getMonth() + 1,
      day: myt.getDate()
    };
  }

  function updateCopyrightDates(force, precomputedParts) {
    const parts = precomputedParts || getMalaysiaDateParts();
    const dateKey = `${parts.year}-${parts.month}-${parts.day}`;
    if (!force && state.lastCopyrightDateKey === dateKey) return;
    state.lastCopyrightDateKey = dateKey;

    const dd = String(parts.day).padStart(2, '0');
    const mIdx = clamp(parts.month - 1, 0, 11);
    const yyyy = String(parts.year);

    const shortDateEN = `${dd} ${EN_MONTHS_SHORT[mIdx]} ${yyyy}`;
    const shortDateBM = `${dd} ${BM_MONTHS_SHORT[mIdx]} ${yyyy}`;
    const fullDateEN = `${dd} ${EN_MONTHS_FULL[mIdx]} ${yyyy}`;
    const fullDateBM = `${dd} ${BM_MONTHS_FULL[mIdx]} ${yyyy}`;

    const shortNoticeEN = `© 26 Dec 2026 – ${shortDateEN} Adib Zakwan Al-Qayyum. All rights reserved.`;
    const shortNoticeBM = `© 26 Dis 2026 – ${shortDateBM} Adib Zakwan Al-Qayyum. Hak cipta terpelihara.`;

    const fullModalEN = `© Designed, developed, and all rights reserved by Adib Zakwan Al-Qayyum bin Shahbuddin, 26 December 2026 – ${fullDateEN}.`;
    const fullModalBM = `© Direka, dibangunkan, dan hak cipta terpelihara oleh Adib Zakwan Al-Qayyum bin Shahbuddin, 26 Disember 2026 – ${fullDateBM}.`;

    if (copyrightNotice) {
      const bmShortSpan = copyrightNotice.querySelector('[data-lang="bm"]');
      const enShortSpan = copyrightNotice.querySelector('[data-lang="en"]');
      if (bmShortSpan) bmShortSpan.textContent = shortNoticeBM;
      if (enShortSpan) enShortSpan.textContent = shortNoticeEN;
      if (!bmShortSpan && !enShortSpan) {
        copyrightNotice.textContent = state.lang === 'en' ? shortNoticeEN : shortNoticeBM;
      }
    }

    if (copyrightModalText) {
      const bmFullSpan = copyrightModalText.querySelector('[data-lang="bm"]');
      const enFullSpan = copyrightModalText.querySelector('[data-lang="en"]');
      if (bmFullSpan) bmFullSpan.textContent = fullModalBM;
      if (enFullSpan) enFullSpan.textContent = fullModalEN;
      if (!bmFullSpan && !enFullSpan) {
        copyrightModalText.textContent = state.lang === 'en' ? fullModalEN : fullModalBM;
      }
    }
  }

  function syncCopyrightAcknowledgeLabel() {
    if (!copyrightAcknowledgeBtn) return;
    const bmSpan = copyrightAcknowledgeBtn.querySelector('[data-lang="bm"]');
    const enSpan = copyrightAcknowledgeBtn.querySelector('[data-lang="en"]');
    if (bmSpan) bmSpan.textContent = 'Maklum';
    if (enSpan) enSpan.textContent = 'Acknowledged';
    if (!bmSpan && !enSpan) {
      copyrightAcknowledgeBtn.textContent = state.lang === 'en' ? 'Acknowledged' : 'Maklum';
    }
  }

  // =========================================================================
  // PERSISTENT COPYRIGHT PROTECTION MODAL (GLOBAL RIGHT-CLICK + LONG-PRESS)
  // =========================================================================
  let suppressNextProtectedClick = false;
  let suppressClickResetTimer = null;

  function isCopyrightExemptTarget(target) {
    if (!target || target.nodeType !== 1) return false;
    const tag = target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return true;
    if (typeof target.closest === 'function') {
      if (target.closest('.allow-context, input, textarea, #saveCardModalImg, #copyAffiliationBtn, #copyOfficialBioBtn, #copyBothBioBtn, #copyShareLinkBtn')) {
        return true;
      }
    }
    return false;
  }

  function openCopyrightModal() {
    if (!copyrightModal) return;
    updateCopyrightDates(true);
    syncCopyrightAcknowledgeLabel();
    if (copyrightAcknowledgeBtn) {
      const isEN = state.lang === 'en';
      copyrightAcknowledgeBtn.classList.toggle('crystal-purple-active', isEN);
      copyrightAcknowledgeBtn.classList.toggle('crystal-navy-active', !isEN);
    }
    openModalBackdrop(copyrightModal);
  }

  function closeCopyrightModal() {
    closeModalBackdrop(copyrightModal);
  }

  if (copyrightNotice) {
    copyrightNotice.addEventListener('click', () => {
      runWithButtonPolish(copyrightNotice, openCopyrightModal, BUTTON_POLISH_MS);
    });
  }

  if (copyrightAcknowledgeBtn) {
    copyrightAcknowledgeBtn.addEventListener('click', () => {
      runWithButtonPolish(copyrightAcknowledgeBtn, closeCopyrightModal, BUTTON_POLISH_MS);
    });
  }

  // Global right-click (contextmenu) protection across the entire document (including scan mode)
  document.addEventListener('contextmenu', (e) => {
    if (isCopyrightExemptTarget(e.target)) return;
    e.preventDefault();
    if (!isModalOpen(copyrightModal)) {
      triggerHaptic(10);
      openCopyrightModal();
    }
  }, true);

  // Global touch long-press (>450ms without moving >10px) protection outside exempt elements
  const longPressGuard = {
    timer: null,
    active: false,
    startX: 0,
    startY: 0
  };

  function cancelCopyrightLongPress() {
    if (longPressGuard.timer) {
      clearTimeout(longPressGuard.timer);
      longPressGuard.timer = null;
    }
    longPressGuard.active = false;
  }

  function abortActiveCardDragCleanly() {
    if (!drag.active) return;
    drag.active = false;
    drag.pointerId = null;
    phys.targetPressRx = 0;
    phys.targetPressRy = 0;
    phys.mode = 'rebound';
    phys.targetDeg = 0;
    phys.targetOffDeg = 0;
    phys.targetLiftZ = 0;
    phys.targetPressScale = 1;
    startPhysicsLoop();
  }

  document.addEventListener('touchstart', (e) => {
    cancelCopyrightLongPress();
    if (!e.touches || e.touches.length !== 1) return;
    if (isModalOpen(copyrightModal)) return;
    if (isCopyrightExemptTarget(e.target)) return;

    const touch = e.touches[0];
    longPressGuard.active = true;
    longPressGuard.startX = touch.clientX;
    longPressGuard.startY = touch.clientY;
    longPressGuard.timer = setTimeout(() => {
      if (!longPressGuard.active) return;
      longPressGuard.active = false;
      longPressGuard.timer = null;

      abortActiveCardDragCleanly();
      suppressNextProtectedClick = true;
      if (suppressClickResetTimer) clearTimeout(suppressClickResetTimer);
      suppressClickResetTimer = setTimeout(() => {
        suppressNextProtectedClick = false;
      }, 450);

      triggerHaptic(10);
      openCopyrightModal();
    }, COPYRIGHT_LONG_PRESS_MS);
  }, { passive: true, capture: true });

  document.addEventListener('touchmove', (e) => {
    if (!longPressGuard.active) return;
    if (!e.touches || e.touches.length !== 1) {
      cancelCopyrightLongPress();
      return;
    }
    const touch = e.touches[0];
    const moved = Math.hypot(touch.clientX - longPressGuard.startX, touch.clientY - longPressGuard.startY);
    if (moved > COPYRIGHT_MOVE_TOLERANCE_PX) {
      cancelCopyrightLongPress();
    }
  }, { passive: true, capture: true });

  document.addEventListener('touchend', cancelCopyrightLongPress, { passive: true, capture: true });
  document.addEventListener('touchcancel', cancelCopyrightLongPress, { passive: true, capture: true });

  document.addEventListener('click', (e) => {
    if (!suppressNextProtectedClick) return;
    if (copyrightModal && copyrightModal.contains(e.target)) return;
    suppressNextProtectedClick = false;
    e.preventDefault();
    e.stopPropagation();
  }, true);

  async function requestScreenWakeLock() {
    if (!state.isScanMode) return;
    try {
      if ('wakeLock' in navigator && navigator.wakeLock && typeof navigator.wakeLock.request === 'function') {
        wakeLockSentinel = await navigator.wakeLock.request('screen');
        wakeLockSentinel.addEventListener('release', () => {
          wakeLockSentinel = null;
        });
      }
    } catch (_) {
      wakeLockSentinel = null;
    }
  }

  async function releaseScreenWakeLock() {
    if (!wakeLockSentinel) return;
    try {
      await wakeLockSentinel.release();
    } catch (_) {}
    wakeLockSentinel = null;
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      clearStuckButtonVisuals();
      updateCopyrightDates(false);
      if (state.isScanMode && !wakeLockSentinel) {
        requestScreenWakeLock();
      }
    }
  });

  function warmOfflineAssetCache(url) {
    try {
      if (
        !url ||
        url.startsWith('blob:') ||
        !window.isSecureContext ||
        window.location.protocol !== 'https:' ||
        !('caches' in window)
      ) {
        return;
      }
      caches.open('uitm-card-v2').then((cache) => cache.add(url)).catch(() => {});
    } catch (_) {}
  }

  // Auto-Calibrate Selective Spot-UV Band Height to Exact Blue/Purple Header
  function calibrateSpotUvBand(imgEl, faceEl) {
    const layers = faceLayers.get(faceEl);
    if (!layers || !layers.spotUv || !imgEl || !imgEl.naturalWidth || !imgEl.naturalHeight) return;
    try {
      const sampleW = 120;
      const sampleH = Math.max(40, Math.round((imgEl.naturalHeight / imgEl.naturalWidth) * sampleW));
      const canvas = document.createElement('canvas');
      canvas.width = sampleW;
      canvas.height = sampleH;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      ctx.drawImage(imgEl, 0, 0, sampleW, sampleH);
      const maxScanRow = Math.min(sampleH - 1, Math.round(sampleH * 0.24));
      const xCols = [
        Math.round(sampleW * 0.12),
        Math.round(sampleW * 0.28),
        Math.round(sampleW * 0.46),
        Math.round(sampleW * 0.78),
        Math.round(sampleW * 0.90)
      ];
      const data = ctx.getImageData(0, 0, sampleW, maxScanRow + 1).data;

      let lastDarkRow = -1;
      for (let y = 0; y <= maxScanRow; y++) {
        let darkCount = 0;
        for (let c = 0; c < xCols.length; c++) {
          const idx = (y * sampleW + xCols[c]) * 4;
          const luma = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
          if (luma < 175) darkCount++;
        }
        if (darkCount >= 4) {
          lastDarkRow = y;
        } else if (lastDarkRow >= Math.round(sampleH * 0.06)) {
          break;
        }
      }

      if (lastDarkRow > 0) {
        const pct = ((lastDarkRow + 1.2) / sampleH) * 100;
        if (pct >= 8 && pct <= 22) {
          layers.spotUv.style.height = `${pct.toFixed(2)}%`;
        }
      }
    } catch (_) {}
  }

  // Smart Head-to-Upper-Chest Auto-Framing for Contact Apps
  function computeHeadToNeckCropRect(imgEl) {
    const sw = imgEl.naturalWidth;
    const sh = imgEl.naturalHeight;
    const aspect = sw / sh;

    let cropSide = Math.min(sw, sh);
    let sx = (sw - cropSide) * 0.5;
    let sy = (sh - cropSide) * 0.14;

    if (aspect < 0.92) {
      cropSide = aspect < 0.68 ? Math.min(sw, sh * 0.58) : sw;
      sx = (sw - cropSide) * 0.5;
      sy = sh * (aspect < 0.68 ? 0.045 : 0.025);
    } else if (aspect > 1.15) {
      cropSide = sh;
      sx = (sw - cropSide) * 0.5;
      sy = 0;
    }

    try {
      const maxDim = 96;
      const scale = maxDim / Math.max(sw, sh);
      const aw = Math.max(24, Math.round(sw * scale));
      const ah = Math.max(24, Math.round(sh * scale));
      const scanCanvas = document.createElement('canvas');
      scanCanvas.width = aw;
      scanCanvas.height = ah;
      const sctx = scanCanvas.getContext('2d', { willReadFrequently: true });
      if (sctx) {
        sctx.drawImage(imgEl, 0, 0, aw, ah);
        const px = sctx.getImageData(0, 0, aw, ah).data;

        const samplePx = (x, y) => {
          const i = (y * aw + x) * 4;
          return [px[i], px[i + 1], px[i + 2]];
        };
        const cTL = samplePx(2, 2);
        const cTR = samplePx(aw - 3, 2);
        const cTM = samplePx(Math.floor(aw * 0.5), 1);

        const colorDist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
        const isUniformBackdrop = colorDist(cTL, cTR) < 42 && colorDist(cTL, cTM) < 46;

        if (isUniformBackdrop) {
          const bgR = (cTL[0] + cTR[0] + cTM[0]) / 3;
          const bgG = (cTL[1] + cTR[1] + cTM[1]) / 3;
          const bgB = (cTL[2] + cTR[2] + cTM[2]) / 3;

          let headTopRow = -1;
          let minSubX = aw;
          let maxSubX = 0;

          for (let y = 2; y < Math.floor(ah * 0.55); y++) {
            let fgCount = 0;
            let rowMinX = aw;
            let rowMaxX = 0;
            for (let x = Math.floor(aw * 0.14); x < Math.floor(aw * 0.86); x++) {
              const i = (y * aw + x) * 4;
              const dist = Math.hypot(px[i] - bgR, px[i + 1] - bgG, px[i + 2] - bgB);
              if (dist > 34) {
                fgCount++;
                if (x < rowMinX) rowMinX = x;
                if (x > rowMaxX) rowMaxX = x;
              }
            }
            if (fgCount >= Math.max(3, Math.floor(aw * 0.06))) {
              if (headTopRow === -1) headTopRow = y;
              if (y <= headTopRow + Math.floor(ah * 0.28)) {
                if (rowMinX < minSubX) minSubX = rowMinX;
                if (rowMaxX > maxSubX) maxSubX = rowMaxX;
              }
            }
          }

          if (headTopRow >= 0 && maxSubX > minSubX) {
            const headTopY = (headTopRow / ah) * sh;
            const headWidth = ((maxSubX - minSubX) / aw) * sw;
            const subjectCenterX = (((minSubX + maxSubX) * 0.5) / aw) * sw;

            const idealSide = clamp(headWidth * 1.85, Math.min(sw, sh) * 0.52, Math.min(sw, sh));
            cropSide = idealSide;

            const desiredTopY = headTopY - cropSide * 0.12;
            sy = clamp(desiredTopY, 0, Math.max(0, sh - cropSide));
            sx = clamp(subjectCenterX - cropSide * 0.5, 0, Math.max(0, sw - cropSide));
          }
        }
      }
    } catch (_) {}

    return {
      sx: Math.round(clamp(sx, 0, Math.max(0, sw - cropSide))),
      sy: Math.round(clamp(sy, 0, Math.max(0, sh - cropSide))),
      cropSide: Math.round(clamp(cropSide, 1, Math.min(sw, sh)))
    };
  }

  function buildEmbeddedVCardPhotoField() {
    const sourceImg = (state.contactPhotoLoaded && state.contactPhotoImg)
      ? state.contactPhotoImg
      : (state.photoLoaded && photoImg ? photoImg : null);

    if (!sourceImg || !sourceImg.naturalWidth || !sourceImg.naturalHeight) {
      return '';
    }

    try {
      const outSize = 360;
      const canvas = document.createElement('canvas');
      canvas.width = outSize;
      canvas.height = outSize;
      const ctx = canvas.getContext('2d');
      if (!ctx) return '';

      const { sx, sy, cropSide } = computeHeadToNeckCropRect(sourceImg);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(sourceImg, sx, sy, cropSide, cropSide, 0, 0, outSize, outSize);

      const dataUrl = canvas.toDataURL('image/jpeg', 0.84);
      const commaIdx = dataUrl.indexOf(',');
      const b64 = commaIdx > -1 ? dataUrl.slice(commaIdx + 1) : '';
      if (!b64) return '';

      const rawLine = 'PHOTO;ENCODING=b;TYPE=JPEG:' + b64;
      const chunks = rawLine.match(/.{1,72}/g);
      return chunks ? chunks.join('\r\n ') : rawLine;
    } catch (_) {
      return '';
    }
  }

  // =========================================================================
  // 90% RESPONSIVE VIEWPORT AUTO-SCALER + AUTO-LANDSCAPE SCAN MODE
  // =========================================================================
  function shouldRotateScanToLandscape(rawW, rawH) {
    if (!state.isScanMode) return false;
    const isPortrait = rawH > rawW;
    const isMobileOrTablet = Math.min(rawW, rawH) <= 1024 ||
      (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches);
    return isPortrait && isMobileOrTablet;
  }

  function updateViewportScale(forceImmediate) {
    if (!forceImmediate && (drag.active || phys.mode === 'flip')) {
      state.pendingResize = true;
      return;
    }
    state.pendingResize = false;

    let vv = null;
    try { vv = window.visualViewport || null; } catch (_) {}

    const isPinchZoomed = Boolean(vv && typeof vv.scale === 'number' && vv.scale > 1.02);
    const rawW = Math.round((!isPinchZoomed && vv && vv.width > 0) ? vv.width : (window.innerWidth || document.documentElement.clientWidth || 1024));
    const rawH = Math.round((!isPinchZoomed && vv && vv.height > 0) ? vv.height : (window.innerHeight || document.documentElement.clientHeight || 768));

    document.documentElement.style.setProperty('--app-vw', `${rawW}px`);
    document.documentElement.style.setProperty('--app-vh', `${rawH}px`);

    const rotateScan = shouldRotateScanToLandscape(rawW, rawH);
    state.isScanRotated = rotateScan;
    document.body.classList.toggle('scan-rotated', rotateScan);

    const vw = rotateScan ? rawH : rawW;
    const vh = rotateScan ? rawW : rawH;
    const lRatio = state.landscapeRatio || (1064 / 638);

    const maxW90 = Math.floor(vw * 0.90);
    const maxH90 = Math.floor(vh * 0.90);
    const isShortLandscape = vw > vh && vh < 540;

    const controlsReserve = isShortLandscape ? 46 : 56;
    const headerReserve = state.isScanMode ? 0 : (isShortLandscape ? 66 : (vw < 440 ? 96 : 82));
    const copyrightReserve = state.isScanMode ? 0 : 28;
    const navReserve = state.isScanMode ? 0 : (isShortLandscape ? 0 : 156);
    const verticalFlipClearance = state.isScanMode ? 10 : 14;

    const scanAvailH = Math.max(135, maxH90 - controlsReserve - verticalFlipClearance);
    const scanWidth = Math.max(220, Math.min(1040, maxW90, Math.floor(scanAvailH * lRatio)));

    const normalAvailH = isShortLandscape
      ? Math.max(135, maxH90 - headerReserve - copyrightReserve - controlsReserve - verticalFlipClearance)
      : Math.max(165, maxH90 - headerReserve - copyrightReserve - controlsReserve - navReserve - verticalFlipClearance);
    const desktopCap = vw < 640 ? maxW90 : 820;
    const normalWidth = Math.max(220, Math.min(desktopCap, maxW90, Math.floor(normalAvailH * lRatio)));

    document.documentElement.style.setProperty('--card-max-width', `${normalWidth}px`);
    document.documentElement.style.setProperty('--actions-max-width', `${normalWidth}px`);
    document.documentElement.style.setProperty('--scan-max-width', `${scanWidth}px`);

    if (controlsBar) {
      const activeBarWidth = state.isScanMode ? scanWidth : normalWidth;
      controlsBar.classList.toggle('is-wide-bar', activeBarWidth >= 600);
    }
  }

  function scheduleScaleUpdate(forceImmediate) {
    updateViewportScale(Boolean(forceImmediate));
    requestAnimationFrame(() => updateViewportScale(Boolean(forceImmediate)));
  }

  // =========================================================================
  // DIRECTIONAL RULES & FACE HELPERS
  // =========================================================================
  function getFaceElement(viewKey) {
    if (viewKey === 'en') return faceEN;
    if (viewKey === 'photo') return facePhoto;
    return faceBM;
  }

  function getViewFromFace(faceEl) {
    if (faceEl === faceEN) return 'en';
    if (faceEl === facePhoto) return 'photo';
    return 'bm';
  }

  function getWarmBackFace(frontFaceEl) {
    if (frontFaceEl === faceBM) return faceEN;
    if (frontFaceEl === faceEN) return faceBM;
    return state.lang === 'en' ? faceEN : faceBM;
  }

  function getAllowedTarget(currentView, dirKey) {
    if (currentView === 'bm') return (dirKey === 'right' || dirKey === 'down') ? 'en' : null;
    if (currentView === 'en') return (dirKey === 'left' || dirKey === 'up') ? 'bm' : null;
    if (dirKey === 'left' || dirKey === 'up') return 'bm';
    if (dirKey === 'right' || dirKey === 'down') return 'en';
    return null;
  }

  function getAxisAndSign(dirKey) {
    if (dirKey === 'right') return { axis: 'Y', sign: 1 };
    if (dirKey === 'left') return { axis: 'Y', sign: -1 };
    if (dirKey === 'down') return { axis: 'X', sign: -1 };
    return { axis: 'X', sign: 1 };
  }

  function toCardLocalDelta(dx, dy) {
    return state.isScanRotated ? { x: dy, y: -dx } : { x: dx, y: dy };
  }

  function getNormalizedCardPoint(clientX, clientY) {
    if (!cardStage) return { nx: 0, ny: 0 };
    const rect = cardStage.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    if (state.isScanRotated) {
      const halfW = Math.max(1, rect.height * 0.5);
      const halfH = Math.max(1, rect.width * 0.5);
      return {
        nx: clamp((clientY - cy) / halfW, -1, 1),
        ny: clamp(-(clientX - cx) / halfH, -1, 1)
      };
    }
    const halfW = Math.max(1, rect.width * 0.5);
    const halfH = Math.max(1, rect.height * 0.5);
    return {
      nx: clamp((clientX - cx) / halfW, -1, 1),
      ny: clamp((clientY - cy) / halfH, -1, 1)
    };
  }

  // =========================================================================
  // UI LABELS & HARMONIZED SOFT-EXECUTIVE STATIONERY STYLES
  // =========================================================================
  let metaSyncTimer = null;

  function scheduleDocumentMetaSync(isEnglish) {
    if (metaSyncTimer) clearTimeout(metaSyncTimer);
    const applyMeta = () => {
      metaSyncTimer = null;
      if (phys.mode === 'flip' || drag.active) {
        metaSyncTimer = setTimeout(applyMeta, 120);
        return;
      }
      const targetLang = isEnglish ? 'en-GB' : 'ms';
      const targetTitle = isEnglish
        ? 'Adib Zakwan Al-Qayyum bin Shahbuddin — UiTM Digital Business Card'
        : 'Adib Zakwan Al-Qayyum bin Shahbuddin — Kad Nama Digital UiTM';
      if (document.documentElement.lang !== targetLang) document.documentElement.lang = targetLang;
      if (document.title !== targetTitle) document.title = targetTitle;
      syncThemeColor();
    };
    if (phys.mode === 'flip' || drag.active) {
      metaSyncTimer = setTimeout(applyMeta, 160);
    } else {
      applyMeta();
    }
  }

  function updateLabelsAndStyles() {
    const isPhoto = state.view === 'photo';
    const isEnglish = state.lang === 'en';
    const langToggled = lastAppliedLang !== null && lastAppliedLang !== state.lang;
    lastAppliedLang = state.lang;

    document.body.dataset.lang = isEnglish ? 'en' : 'bm';
    if (langToggled) {
      savePreferredCardLang(state.lang);
      if (typeof window.triggerLanguageMicroBlur === 'function') {
        window.triggerLanguageMicroBlur();
      }
    }

    scheduleDocumentMetaSync(isEnglish);
    updateCopyrightDates(false);
    syncCopyrightAcknowledgeLabel();

    if (statusPill) {
      statusPill.classList.toggle('crystal-navy-active', state.view === 'bm');
      statusPill.classList.toggle('crystal-teal-active', isPhoto);
      statusPill.classList.toggle('crystal-purple-active', state.view === 'en');
    }

    if (statusDot) {
      statusDot.style.backgroundColor = isPhoto
        ? '#99F6E4'
        : (state.view === 'en' ? '#F5D0FE' : '#93C5FD');
    }

    const activeStatusKey = isPhoto ? (isEnglish ? 'photo-en' : 'photo-bm') : (isEnglish ? 'en' : 'bm');
    statusNodes.forEach((node) => {
      const active = node.getAttribute('data-status') === activeStatusKey;
      node.classList.toggle('is-ghost', !active);
      node.setAttribute('aria-hidden', String(!active));
    });

    hintNodes.forEach((node) => {
      const active = node.getAttribute('data-hint') === activeStatusKey;
      node.classList.toggle('is-ghost', !active);
      node.setAttribute('aria-hidden', String(!active));
    });

    langNodes.forEach((node) => {
      const active = node.getAttribute('data-lang') === (isEnglish ? 'en' : 'bm');
      node.classList.toggle('is-ghost', !active);
      node.setAttribute('aria-hidden', String(!active));
    });

    if (scanNodes.length > 0) {
      const activeScanKey = (state.isScanMode ? 'active-' : 'normal-') + (isEnglish ? 'en' : 'bm');
      scanNodes.forEach((node) => {
        const active = node.getAttribute('data-scan') === activeScanKey;
        node.classList.toggle('is-ghost', !active);
        node.setAttribute('aria-hidden', String(!active));
      });
    }

    if (btnBM) {
      btnBM.setAttribute('aria-pressed', String(state.view === 'bm'));
      btnBM.classList.toggle('crystal-navy-active', state.view === 'bm');
      btnBM.classList.toggle('crystal-navy-tint', state.view !== 'bm');
    }

    if (btnPhoto) {
      btnPhoto.setAttribute('aria-pressed', String(isPhoto));
      btnPhoto.setAttribute('title', isEnglish ? 'Photo' : 'Gambar');
      btnPhoto.setAttribute('aria-label', isEnglish ? 'Photo' : 'Gambar');
      btnPhoto.classList.toggle('crystal-teal-active', isPhoto);
      btnPhoto.classList.toggle('crystal-teal-tint', !isPhoto);
    }

    if (btnEN) {
      btnEN.setAttribute('aria-pressed', String(state.view === 'en'));
      btnEN.classList.toggle('crystal-purple-active', state.view === 'en');
      btnEN.classList.toggle('crystal-purple-tint', state.view !== 'en');
    }

    if (saveContactBtn) {
      saveContactBtn.classList.toggle('crystal-purple-active', isEnglish);
      saveContactBtn.classList.toggle('crystal-navy-active', !isEnglish);
    }

    if (copyShareLinkBtn) {
      copyShareLinkBtn.classList.toggle('crystal-purple-active', isEnglish);
      copyShareLinkBtn.classList.toggle('crystal-navy-active', !isEnglish);
    }

    if (copyrightAcknowledgeBtn) {
      copyrightAcknowledgeBtn.classList.toggle('crystal-purple-active', isEnglish);
      copyrightAcknowledgeBtn.classList.toggle('crystal-navy-active', !isEnglish);
    }

    if (callBtn) {
      callBtn.setAttribute('title', isEnglish ? 'Call' : 'Panggilan');
      callBtn.setAttribute('aria-label', isEnglish ? 'Call' : 'Panggilan');
    }
    if (chatBtn) {
      chatBtn.setAttribute('title', isEnglish ? 'Message / Chat' : 'Mesej / Chat');
      chatBtn.setAttribute('aria-label', isEnglish ? 'Message / Chat' : 'Mesej / Chat');
    }
    if (emailBtn) {
      emailBtn.setAttribute('title', isEnglish ? 'Email' : 'E-mel');
      emailBtn.setAttribute('aria-label', isEnglish ? 'Email' : 'E-mel');
    }

    if (downloadCardBtn) {
      downloadCardBtn.disabled = isPhoto;
      downloadCardBtn.setAttribute('aria-disabled', String(isPhoto));
      downloadCardBtn.classList.toggle('opacity-45', isPhoto);
      downloadCardBtn.classList.toggle('cursor-not-allowed', isPhoto);
      downloadCardBtn.classList.toggle('cursor-pointer', !isPhoto);
    }

    if (scanModeBtn) {
      scanModeBtn.setAttribute('aria-pressed', String(state.isScanMode));
    }
    if (exitScanModeBtn) {
      exitScanModeBtn.classList.toggle('hidden', !state.isScanMode);
      exitScanModeBtn.setAttribute('aria-pressed', String(state.isScanMode));
    }

    if (shareCardBtn) {
      shareCardBtn.classList.toggle('hidden', state.isScanMode);
      shareCardBtn.setAttribute('title', isEnglish ? 'Share card' : 'Kongsi kad');
      shareCardBtn.setAttribute('aria-label', isEnglish ? 'Share card and QR code' : 'Kongsi kad dan kod QR');
    }
  }

  // =========================================================================
  // TEAR-FREE GPU 3D FACE MOUNTING & ADAPTIVE 60-120FPS TRANSFORM PIPELINE
  // =========================================================================
  let lastRenderedFront = null;
  let lastRenderedBack = null;
  let lastRenderedAxis = null;
  let lastShowFront = null;

  function resetFaceLighting(faceEl) {
    const layers = faceLayers.get(faceEl);
    if (!layers) return;
    if (layers.spotUvBase) layers.spotUvBase.style.opacity = '0';
    if (layers.sheen) layers.sheen.style.opacity = '0';
    if (layers.shade) layers.shade.style.opacity = '0';
  }

  function cancelArrivalGlint() {
    phys.glintPending = false;
    phys.glintActive = false;
  }

  function syncFaceTransforms(force) {
    if (phys.backFace === phys.frontFace) {
      phys.backFace = getWarmBackFace(phys.frontFace);
    }
    const needsUpdate = Boolean(force) ||
      lastRenderedFront !== phys.frontFace ||
      lastRenderedBack !== phys.backFace ||
      lastRenderedAxis !== phys.axis;

    if (!needsUpdate) return;
    lastRenderedFront = phys.frontFace;
    lastRenderedBack = phys.backFace;
    lastRenderedAxis = phys.axis;
    lastShowFront = null;

    const backAxisTransform = phys.axis === 'X' ? 'rotateX(180deg)' : 'rotateY(180deg)';
    allFaces.forEach((face) => {
      if (!face) return;
      if (face === phys.frontFace) {
        face.style.transform = `translateZ(${CARD_HALF_Z}px)`;
        face.style.visibility = 'visible';
        face.style.pointerEvents = 'auto';
      } else if (face === phys.backFace) {
        face.style.transform = `${backAxisTransform} translateZ(${CARD_HALF_Z}px)`;
        face.style.visibility = 'visible';
        face.style.pointerEvents = 'none';
      } else {
        face.style.transform = 'translateZ(-1px)';
        face.style.visibility = 'hidden';
        face.style.opacity = '0';
        face.style.pointerEvents = 'none';
        resetFaceLighting(face);
      }
    });
  }

  function applyCardTransform(nowTimestamp) {
    if (!cardInner) return;
    const now = typeof nowTimestamp === 'number' ? nowTimestamp : performance.now();

    const rad = (phys.primaryDeg * Math.PI) / 180;
    const absRad = Math.abs(rad);
    const cosRad = Math.cos(absRad);
    const edgeThin = Math.abs(cosRad);
    const sinRad = Math.sin(absRad);

    let entranceLiftZ = 0;
    let entrancePitchX = 0;
    let entranceScale = 1;
    if (phys.entranceActive) {
      if (phys.entranceStart === 0) phys.entranceStart = now;
      const elapsed = Math.max(0, now - phys.entranceStart);
      const progress = clamp(elapsed / phys.entranceDuration, 0, 1);
      const airEase = 1 - Math.pow(1 - progress, 3);
      const remain = 1 - airEase;
      entranceLiftZ = 22 * remain;
      entrancePitchX = 2.6 * remain;
      entranceScale = 1 + 0.016 * remain;
      if (cardStage) {
        if (progress < 0.72) {
          cardStage.style.opacity = clamp(0.18 + (progress / 0.72) * 0.82, 0.18, 1).toFixed(3);
        } else if (cardStage.style.opacity) {
          cardStage.style.opacity = '';
        }
      }
      if (progress >= 1) {
        phys.entranceActive = false;
        if (cardStage) cardStage.style.opacity = '';
        if (phys.glintPending && !prefersReducedMotion() && !drag.active && phys.mode === 'idle') {
          phys.glintPending = false;
          phys.glintActive = true;
          phys.glintStart = now;
        }
      }
    }

    // Single subtle 3-degree arrival tilt & spot-UV sheen sweep right after entrance
    let glintRx = 0;
    let glintRy = 0;
    let glintSheenBoost = 0;
    let glintSheenShift = 0;
    if (phys.glintActive) {
      if (prefersReducedMotion() || drag.active || phys.mode !== 'idle') {
        phys.glintActive = false;
      } else {
        const gElapsed = Math.max(0, now - phys.glintStart);
        const gProg = clamp(gElapsed / phys.glintDuration, 0, 1);
        const bell = Math.sin(Math.PI * gProg);
        const smoothBell = bell * bell;
        glintRy = 3.0 * Math.sin(Math.PI * gProg) * Math.cos(Math.PI * 0.12 * gProg);
        glintRx = -1.2 * smoothBell;
        glintSheenBoost = smoothBell;
        glintSheenShift = -18 + 36 * gProg;
        if (gProg >= 1) {
          phys.glintActive = false;
        }
      }
    }

    // Taper live tilt cleanly at the 90-degree midpoint so CSS backface culling
    // and JS 90-degree face swap stay aligned with zero blank mid-flip flash
    const flipAttenuation = (phys.mode === 'flip' || drag.active)
      ? (cosRad * cosRad)
      : 1;

    const liveRx = ((tilt.curRx + tilt.inertiaRx) + phys.pressRx) * flipAttenuation + entrancePitchX + glintRx;
    const liveRy = ((tilt.curRy + tilt.inertiaRy) + phys.pressRy) * flipAttenuation + glintRy;

    const flipRotY = phys.axis === 'Y' ? phys.primaryDeg : (phys.offDeg * flipAttenuation);
    const flipRotX = phys.axis === 'X' ? phys.primaryDeg : (phys.offDeg * flipAttenuation);

    const flipClearanceZ = sinRad * sinRad * 24;
    const flipSweep = Math.sin(2 * rad);

    const visualTiltX = liveRx + (phys.axis === 'X' ? flipSweep * 12 : phys.offDeg);
    const visualTiltY = liveRy + (phys.axis === 'Y' ? flipSweep * 13 : phys.offDeg);

    const gyroLiftZ = Math.min(8, Math.hypot(liveRx, liveRy) * 0.24);
    const totalZ = phys.liftZ + entranceLiftZ + flipClearanceZ + gyroLiftZ + tilt.inertiaZ * flipAttenuation;
    const scale = phys.pressScale * entranceScale;

    // Toggle active vs inactive card faces cleanly at the 90-degree midpoint
    const showFront = Math.abs(phys.primaryDeg) < 90;

    if (showFront !== lastShowFront) {
      lastShowFront = showFront;
      if (phys.frontFace) {
        phys.frontFace.style.opacity = showFront ? '1' : '0';
        phys.frontFace.style.pointerEvents = showFront ? 'auto' : 'none';
      }
      if (phys.backFace && phys.backFace !== phys.frontFace) {
        phys.backFace.style.opacity = showFront ? '0' : '1';
        phys.backFace.style.pointerEvents = showFront ? 'none' : 'auto';
      }
      resetFaceLighting(showFront ? phys.backFace : phys.frontFace);
    }

    cardInner.style.transform =
      `translate3d(0px, 0px, ${totalZ.toFixed(2)}px) ` +
      `rotateY(${liveRy.toFixed(2)}deg) ` +
      `rotateX(${liveRx.toFixed(2)}deg) ` +
      `rotateY(${flipRotY.toFixed(2)}deg) ` +
      `rotateX(${flipRotX.toFixed(2)}deg) ` +
      `scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;

    const airLift = Math.max(0, totalZ);
    const pressDepth = Math.max(0, -totalZ);

    if (cardShadow) {
      const shadowX = clamp(-visualTiltY * 1.38, -30, 30);
      const shadowY = clamp(9.5 + visualTiltX * 1.18 + airLift * 0.34 - pressDepth * 0.28, -4, 38);
      const castSpread = 0.955 + airLift * 0.0022 - pressDepth * 0.0014;
      const shadowScaleX = castSpread * (phys.axis === 'Y' ? (0.40 + 0.60 * edgeThin) : 1) * scale;
      const shadowScaleY = castSpread * (phys.axis === 'X' ? (0.40 + 0.60 * edgeThin) : 1) * scale;
      const shadowAlpha = clamp((0.23 + airLift * 0.0036 - pressDepth * 0.003) * (0.56 + 0.44 * edgeThin), 0.10, 0.44);

      cardShadow.style.transform =
        `translate3d(${shadowX.toFixed(1)}px, ${shadowY.toFixed(1)}px, 0) ` +
        `scale(${shadowScaleX.toFixed(3)}, ${shadowScaleY.toFixed(3)})`;
      cardShadow.style.opacity = shadowAlpha.toFixed(3);
    }

    if (cardContactShadow) {
      const flatGrounding = Math.exp(-airLift * 0.088) * (0.28 + 0.72 * Math.pow(edgeThin, 1.6));
      const contactX = clamp(-visualTiltY * 0.26, -6, 6);
      const contactY = clamp(2.2 + visualTiltX * 0.22 + airLift * 0.08 - pressDepth * 0.07, 0.5, 7);
      const contactBase = (0.994 + airLift * 0.0007) * scale;
      const contactScaleX = contactBase * (phys.axis === 'Y' ? (0.34 + 0.66 * edgeThin) : 1);
      const contactScaleY = contactBase * (phys.axis === 'X' ? (0.34 + 0.66 * edgeThin) : 1);
      const contactAlpha = clamp((0.44 + pressDepth * 0.007) * flatGrounding, 0.02, 0.56);

      cardContactShadow.style.transform =
        `translate3d(${contactX.toFixed(2)}px, ${contactY.toFixed(2)}px, 0) ` +
        `scale(${contactScaleX.toFixed(3)}, ${contactScaleY.toFixed(3)})`;
      cardContactShadow.style.opacity = contactAlpha.toFixed(3);
    }

    const tiltMagnitude = Math.min(1, Math.hypot(visualTiltX, visualTiltY) / 17.5);
    const spotBaseOpacity = Math.max(Math.pow(tiltMagnitude, 0.85) * 0.55, glintSheenBoost * 0.42);
    const spotSweepOpacity = Math.max(Math.pow(tiltMagnitude, 0.78) * 0.72, glintSheenBoost * 0.66);
    const shadeOpacity = clamp((1 - edgeThin) * 0.11 + tiltMagnitude * 0.055, 0, 0.16);

    const activeFace = showFront ? phys.frontFace : phys.backFace;
    const activeLayers = faceLayers.get(activeFace);
    if (activeLayers) {
      const isBack = !showFront;
      const signedTiltY = (isBack && phys.axis === 'Y') ? -visualTiltY : visualTiltY;
      const signedTiltX = (isBack && phys.axis === 'X') ? -visualTiltX : visualTiltX;
      const spotUvShiftX = phys.glintActive
        ? glintSheenShift
        : clamp(-signedTiltY * 1.05 + signedTiltX * 0.42, -20, 20);
      if (activeLayers.spotUvBase) activeLayers.spotUvBase.style.opacity = spotBaseOpacity.toFixed(3);
      if (activeLayers.sheen) {
        activeLayers.sheen.style.transform = `translate3d(${spotUvShiftX.toFixed(2)}%, 0%, 0)`;
        activeLayers.sheen.style.opacity = spotSweepOpacity.toFixed(3);
      }
      if (activeLayers.shade) activeLayers.shade.style.opacity = shadeOpacity.toFixed(3);
    }
  }

  // =========================================================================
  // ADAPTIVE 60-120FPS RIGID-BODY PHYSICS LOOP (DOMHighResTimeStamp dt <= 0.05s)
  // =========================================================================
  const GIMBAL_IDLE_DELAY_MS = 0;
  const GIMBAL_RETURN_RATE = 3.4;

  function startPhysicsLoop() {
    if (phys.rafId !== null) return;
    phys.lastTime = 0;
    phys.rafId = requestAnimationFrame(stepPhysics);
  }

  function stepPhysics(now) {
    const dt = phys.lastTime > 0
      ? clamp((now - phys.lastTime) / 1000, 0.0005, 0.05)
      : (1 / 120);
    phys.lastTime = now;

    if (tilt.hasGyro && tilt.baseMat && tilt.lastCurMat) {
      if ((now - tilt.lastGyroTime) > 24) {
        tilt.gyroSpeed *= Math.exp(-10.0 * dt);
        tilt.isGyroMoving = false;
      }
      const gyroIdle = !tilt.isGyroMoving && (now - tilt.lastActiveGyroMoveTime) >= GIMBAL_IDLE_DELAY_MS;
      const rb = tilt.baseMat;
      const cm = tilt.lastCurMat;
      const trace =
        rb[0] * cm[0] + rb[3] * cm[3] + rb[6] * cm[6] +
        rb[1] * cm[1] + rb[4] * cm[4] + rb[7] * cm[7] +
        rb[2] * cm[2] + rb[5] * cm[5] + rb[8] * cm[8];
      const gimbalRate = trace < -0.2 ? 7.5 : (gyroIdle ? GIMBAL_RETURN_RATE : 0.45);
      const matBlend = 1 - Math.exp(-gimbalRate * dt);
      for (let i = 0; i < 9; i++) {
        rb[i] += (cm[i] - rb[i]) * matBlend;
      }
      orthonormalizeMatrix(rb);
      updateGyroTargetAngles(now);
    } else if (!tilt.hasGyro && tilt.usingCursor) {
      if (tilt.cursorMovedThisFrame) {
        tilt.cursorMovedThisFrame = false;
      } else if ((now - tilt.lastCursorMoveTime) >= GIMBAL_IDLE_DELAY_MS) {
        tilt.cursorEngage *= Math.exp(-GIMBAL_RETURN_RATE * dt);
        if (tilt.cursorEngage < 0.003) {
          tilt.cursorEngage = 0;
          tilt.targetRx = 0;
          tilt.targetRy = 0;
          tilt.usingCursor = false;
        } else {
          tilt.targetRx = tilt.cursorPosRx * tilt.cursorEngage;
          tilt.targetRy = tilt.cursorPosRy * tilt.cursorEngage;
        }
      }
    }

    const tiltLerp = 1 - Math.exp(-13.5 * dt);
    tilt.curRx += (tilt.targetRx - tilt.curRx) * tiltLerp;
    tilt.curRy += (tilt.targetRy - tilt.curRy) * tiltLerp;

    const inertiaDecay = Math.exp(-8.0 * dt);
    tilt.inertiaRx *= inertiaDecay;
    tilt.inertiaRy *= inertiaDecay;
    tilt.inertiaZ *= inertiaDecay;

    const subSteps = dt > 0.018 ? 2 : 1;
    const subDt = dt / subSteps;

    for (let s = 0; s < subSteps; s++) {
      if (phys.mode === 'flip' || phys.mode === 'rebound') {
        const stiffness = phys.mode === 'flip'
          ? (phys.axis === 'X' ? 265 : 225)
          : 280;
        const damping = phys.mode === 'flip'
          ? (phys.axis === 'X' ? 31.0 : 28.5)
          : 23.0;

        const displacement = phys.primaryDeg - phys.targetDeg;
        const springAcc = -stiffness * displacement - damping * phys.primaryVel;
        const airDrag = -0.00038 * phys.primaryVel * Math.abs(phys.primaryVel);
        phys.primaryVel += (springAcc + airDrag) * subDt;
        phys.primaryDeg += phys.primaryVel * subDt;

        if (phys.mode === 'flip' && !phys.halfwayHapticFired && Math.abs(phys.primaryDeg) >= 90) {
          phys.halfwayHapticFired = true;
          triggerHaptic(8);
        }

        const closeEnough = Math.abs(phys.primaryDeg - phys.targetDeg) < 0.45 && Math.abs(phys.primaryVel) < 3.5;
        if (closeEnough) {
          if (phys.mode === 'flip' && Math.abs(phys.targetDeg) >= 179) {
            phys.frontFace = phys.backFace;
            phys.backFace = getWarmBackFace(phys.frontFace);
            phys.primaryDeg = 0;
            phys.targetDeg = 0;
            phys.primaryVel = 0;
            phys.pendingView = null;
            phys.halfwayHapticFired = false;
            phys.mode = 'idle';
            syncFaceTransforms(true);
          } else {
            phys.primaryDeg = 0;
            phys.targetDeg = 0;
            phys.primaryVel = 0;
            phys.halfwayHapticFired = false;
            phys.mode = 'idle';
          }

          if (state.pendingResize) updateViewportScale(true);
          break;
        }
      } else if (phys.mode === 'drag' && !drag.lockedAxis && Math.abs(phys.primaryDeg) > 0.05) {
        phys.primaryDeg *= Math.exp(-10.0 * subDt);
      }

      const offDisp = phys.offDeg - phys.targetOffDeg;
      phys.offVel += (-280 * offDisp - 24 * phys.offVel) * subDt;
      phys.offDeg += phys.offVel * subDt;

      const prxDisp = phys.pressRx - phys.targetPressRx;
      phys.pressRxVel += (-280 * prxDisp - 24 * phys.pressRxVel) * subDt;
      phys.pressRx += phys.pressRxVel * subDt;

      const pryDisp = phys.pressRy - phys.targetPressRy;
      phys.pressRyVel += (-280 * pryDisp - 24 * phys.pressRyVel) * subDt;
      phys.pressRy += phys.pressRyVel * subDt;

      const liftDisp = phys.liftZ - phys.targetLiftZ;
      phys.liftVel += (-280 * liftDisp - 24 * phys.liftVel) * subDt;
      phys.liftZ += phys.liftVel * subDt;

      const scaleDisp = phys.pressScale - phys.targetPressScale;
      phys.pressScaleVel += (-300 * scaleDisp - 24 * phys.pressScaleVel) * subDt;
      phys.pressScale += phys.pressScaleVel * subDt;
    }

    applyCardTransform(now);

    const gyroSettled = !tilt.hasGyro || (
      !tilt.isGyroMoving &&
      (now - tilt.lastActiveGyroMoveTime) >= GIMBAL_IDLE_DELAY_MS &&
      Math.abs(tilt.targetRx) < 0.04 &&
      Math.abs(tilt.targetRy) < 0.04 &&
      Math.abs(tilt.curRx) < 0.04 &&
      Math.abs(tilt.curRy) < 0.04
    );
    const cursorSettled = !tilt.usingCursor &&
      Math.abs(tilt.targetRx - tilt.curRx) < 0.03 &&
      Math.abs(tilt.targetRy - tilt.curRy) < 0.03 &&
      Math.abs(tilt.curRx) < 0.03 &&
      Math.abs(tilt.curRy) < 0.03;

    const isSettled =
      !phys.entranceActive &&
      !phys.glintPending &&
      !phys.glintActive &&
      phys.mode === 'idle' &&
      !drag.active &&
      Math.abs(phys.primaryDeg) < 0.05 &&
      Math.abs(phys.offDeg) < 0.05 &&
      Math.abs(phys.offVel) < 0.1 &&
      Math.abs(phys.pressRx) < 0.03 &&
      Math.abs(phys.pressRy) < 0.03 &&
      Math.abs(phys.liftZ) < 0.05 &&
      Math.abs(phys.pressScale - 1) < 0.0005 &&
      gyroSettled &&
      (tilt.hasGyro || cursorSettled) &&
      Math.abs(tilt.inertiaRx) < 0.03 &&
      Math.abs(tilt.inertiaRy) < 0.03 &&
      Math.abs(tilt.inertiaZ) < 0.03;

    if (isSettled) {
      phys.primaryDeg = 0;
      phys.offDeg = 0;
      phys.pressRx = 0;
      phys.pressRy = 0;
      phys.liftZ = 0;
      phys.pressScale = 1;
      tilt.curRx = 0;
      tilt.curRy = 0;
      tilt.targetRx = 0;
      tilt.targetRy = 0;
      if (tilt.hasGyro && tilt.baseMat && tilt.lastCurMat) {
        for (let i = 0; i < 9; i++) tilt.baseMat[i] = tilt.lastCurMat[i];
      }
      applyCardTransform(now);
      phys.rafId = null;
      phys.lastTime = 0;
    } else {
      phys.rafId = requestAnimationFrame(stepPhysics);
    }
  }

  function promoteBackFaceIfPastHalfway() {
    if (Math.abs(phys.primaryDeg) >= 90 && phys.backFace && phys.backFace !== phys.frontFace) {
      phys.frontFace = phys.backFace;
      phys.backFace = getWarmBackFace(phys.frontFace);
      phys.primaryDeg = phys.primaryDeg > 0 ? (phys.primaryDeg - 180) : (phys.primaryDeg + 180);
      phys.primaryVel *= 0.35;
      phys.halfwayHapticFired = false;
      syncFaceTransforms(true);
      return true;
    }
    return false;
  }

  function switchPrimaryAxis(newAxis) {
    if (phys.axis === newAxis) {
      syncFaceTransforms(false);
      return;
    }
    const oldPrimary = phys.primaryDeg;
    const oldPrimaryVel = phys.primaryVel;
    phys.axis = newAxis;
    phys.primaryDeg = phys.offDeg;
    phys.primaryVel = phys.offVel;
    phys.offDeg = oldPrimary;
    phys.offVel = oldPrimaryVel;
    syncFaceTransforms(true);
  }

  function triggerFlipToView(targetView, dirKey, injectedAngularVel = 0, fromDragRelease = false) {
    cancelArrivalGlint();
    if (!fromDragRelease) promoteBackFaceIfPastHalfway();

    const nextFace = getFaceElement(targetView);
    if (!nextFace) return;

    phys.targetPressRx = 0;
    phys.targetPressRy = 0;

    if (nextFace === phys.frontFace) {
      if (targetView === 'bm' || targetView === 'en') state.lang = targetView;
      state.view = targetView;
      phys.mode = 'rebound';
      phys.targetDeg = 0;
      phys.targetOffDeg = 0;
      phys.targetLiftZ = 0;
      phys.targetPressScale = 1;
      phys.halfwayHapticFired = false;
      updateLabelsAndStyles();
      startPhysicsLoop();
      return;
    }

    const { axis, sign } = getAxisAndSign(dirKey);
    switchPrimaryAxis(axis);

    if (prefersReducedMotion()) {
      if (targetView === 'bm' || targetView === 'en') state.lang = targetView;
      state.view = targetView;
      if (cardInner) {
        cardInner.classList.add('reduced-fade');
        cardInner.style.opacity = '0.68';
      }
      phys.frontFace = nextFace;
      phys.backFace = getWarmBackFace(nextFace);
      phys.primaryDeg = 0;
      phys.primaryVel = 0;
      phys.targetDeg = 0;
      phys.offDeg = 0;
      phys.offVel = 0;
      phys.targetOffDeg = 0;
      phys.pressRx = 0;
      phys.pressRy = 0;
      phys.liftZ = 0;
      phys.liftVel = 0;
      phys.targetLiftZ = 0;
      phys.pressScale = 1;
      phys.targetPressScale = 1;
      phys.mode = 'idle';
      syncFaceTransforms(true);
      applyCardTransform();
      updateLabelsAndStyles();
      if (cardInner) {
        requestAnimationFrame(() => { cardInner.style.opacity = '1'; });
      }
      return;
    }

    if (targetView === 'bm' || targetView === 'en') state.lang = targetView;
    state.view = targetView;

    phys.backFace = nextFace;
    syncFaceTransforms(true);

    phys.targetDeg = sign * 180;
    phys.targetOffDeg = 0;
    phys.targetLiftZ = 0;
    phys.targetPressScale = 1;
    phys.halfwayHapticFired = Math.abs(phys.primaryDeg) >= 90;

    const baseKick = sign * 185;
    const sameDirVel = (injectedAngularVel * sign > 0) ? clamp(injectedAngularVel, -680, 680) : 0;
    phys.primaryVel = fromDragRelease
      ? (Math.abs(sameDirVel) > Math.abs(baseKick) ? sameDirVel : baseKick)
      : (phys.primaryVel * 0.20 + sign * 275);

    phys.mode = 'flip';
    updateLabelsAndStyles();
    startPhysicsLoop();
  }

  function triggerBlockedNudge(dirKey, leverStrength = 1) {
    if (phys.mode === 'flip') return;
    cancelArrivalGlint();
    const { axis, sign } = getAxisAndSign(dirKey);
    switchPrimaryAxis(axis);
    phys.mode = 'rebound';
    phys.targetDeg = 0;
    phys.targetOffDeg = 0;
    phys.targetPressRx = 0;
    phys.targetPressRy = 0;
    phys.targetLiftZ = 0;
    phys.targetPressScale = 1;
    phys.primaryDeg = clamp(phys.primaryDeg + sign * (13 * leverStrength), -22, 22);
    phys.primaryVel = sign * 115 * leverStrength;
    startPhysicsLoop();
  }

  function triggerCentrePress() {
    if (phys.mode === 'flip') return;
    cancelArrivalGlint();
    phys.mode = 'rebound';
    phys.targetDeg = 0;
    phys.targetOffDeg = 0;
    phys.targetPressRx = 0;
    phys.targetPressRy = 0;
    phys.targetLiftZ = 0;
    phys.targetPressScale = 1;
    phys.pressScale = 0.968;
    phys.pressScaleVel = -0.18;
    phys.liftZ = -10;
    phys.liftVel = -35;
    startPhysicsLoop();
  }

  function triggerCornerFlex(nx, ny) {
    if (phys.mode === 'flip') return;
    cancelArrivalGlint();
    switchPrimaryAxis('Y');
    phys.mode = 'rebound';
    phys.targetDeg = 0;
    phys.targetOffDeg = 0;
    phys.targetPressRx = 0;
    phys.targetPressRy = 0;
    phys.targetLiftZ = 0;
    phys.targetPressScale = 1;
    const cornerTorque = clamp(Math.hypot(nx, ny), 0.65, 1.35);
    phys.primaryDeg = nx * 13 * cornerTorque;
    phys.primaryVel = nx * 88 * cornerTorque;
    phys.offDeg = -ny * 12 * cornerTorque;
    phys.offVel = -ny * 82 * cornerTorque;
    phys.pressScale = 0.982;
    startPhysicsLoop();
  }

  // =========================================================================
  // POINTER TAP, CENTRE/CORNER & LIVE 1:1 DRAG/FLICK HANDLERS
  // =========================================================================
  function recordDragSample(deg, timestamp) {
    const now = typeof timestamp === 'number' && timestamp > 0 ? timestamp : performance.now();
    drag.samples.push({ t: now, deg });
    const cutoff = now - 90;
    while (drag.samples.length > 2 && drag.samples[0].t < cutoff) {
      drag.samples.shift();
    }
  }

  function computeDragVelocity() {
    if (drag.samples.length < 2) return 0;
    const first = drag.samples[0];
    const last = drag.samples[drag.samples.length - 1];
    const dt = (last.t - first.t) / 1000;
    if (dt < 0.004) return 0;
    return clamp((last.deg - first.deg) / dt, -900, 900);
  }

  if (cardStage) {
    cardStage.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      if (e.isPrimary === false) return;
      if (isModalOpen(copyrightModal)) return;
      cancelArrivalGlint();
      requestGyroPermissionOnce();
      if (state.isScanMode && !wakeLockSentinel) requestScreenWakeLock();

      const wasFlipping = phys.mode === 'flip';
      const promoted = promoteBackFaceIfPastHalfway();
      const interruptedBeforeHalfway = wasFlipping && !promoted;

      drag.active = true;
      drag.pointerId = e.pointerId;
      drag.startX = e.clientX;
      drag.startY = e.clientY;
      drag.lockedAxis = null;
      drag.lockedDir = null;
      drag.originDelta = 0;
      drag.samples = [];
      drag.interruptedFlip = interruptedBeforeHalfway;
      drag.savedTargetDeg = phys.targetDeg;
      drag.savedAxis = phys.axis;
      drag.baseDeg = interruptedBeforeHalfway ? phys.primaryDeg : 0;

      const pt = getNormalizedCardPoint(e.clientX, e.clientY);
      drag.normX = pt.nx;
      drag.normY = pt.ny;

      if (e.pointerType === 'mouse' && !tilt.hasGyro) {
        tilt.cursorEngage = 0;
        tilt.usingCursor = false;
        tilt.targetRx = 0;
        tilt.targetRy = 0;
      }

      phys.mode = 'drag';
      phys.primaryVel = 0;
      phys.offVel = 0;
      phys.halfwayHapticFired = Math.abs(phys.primaryDeg) >= 90;
      phys.targetOffDeg = 0;
      phys.targetPressRx = -pt.ny * 3.5;
      phys.targetPressRy = pt.nx * 3.5;
      phys.targetPressScale = 0.988;
      phys.targetLiftZ = -4;

      try {
        if (cardStage.setPointerCapture) cardStage.setPointerCapture(e.pointerId);
      } catch (_) {}

      startPhysicsLoop();
    });

    cardStage.addEventListener('pointermove', (e) => {
      if (!drag.active || e.pointerId !== drag.pointerId) return;

      const rawDx = e.clientX - drag.startX;
      const rawDy = e.clientY - drag.startY;
      const local = toCardLocalDelta(rawDx, rawDy);

      if (!drag.lockedAxis) {
        if (Math.abs(local.x) < 8 && Math.abs(local.y) < 8) return;
        cancelCopyrightLongPress();
        if (Math.abs(local.x) >= Math.abs(local.y)) {
          drag.lockedAxis = 'Y';
          drag.originDelta = local.x;
        } else {
          drag.lockedAxis = 'X';
          drag.originDelta = local.y;
        }
        if (drag.lockedAxis !== drag.savedAxis) {
          drag.baseDeg = 0;
        }
        switchPrimaryAxis(drag.lockedAxis);
        syncFaceTransforms(true);
      }

      const rect = cardStage.getBoundingClientRect();
      const cardW = Math.max(160, state.isScanRotated ? rect.height : rect.width);
      const cardH = Math.max(100, state.isScanRotated ? rect.width : rect.height);

      const rawDelta = drag.lockedAxis === 'Y'
        ? (local.x - drag.originDelta)
        : (local.y - drag.originDelta);

      const dirKey = drag.lockedAxis === 'Y'
        ? (rawDelta >= 0 ? 'right' : 'left')
        : (rawDelta >= 0 ? 'down' : 'up');
      drag.lockedDir = dirKey;

      const visibleView = getViewFromFace(phys.frontFace);
      const allowedTarget = getAllowedTarget(visibleView, dirKey);
      const { sign } = getAxisAndSign(dirKey);
      const span = drag.lockedAxis === 'Y' ? cardW : cardH;
      const rawDeg = (Math.abs(rawDelta) / span) * 180;

      if (allowedTarget) {
        const targetFace = getFaceElement(allowedTarget);
        if (phys.backFace !== targetFace) {
          phys.backFace = targetFace;
          syncFaceTransforms(true);
        }
        const carryDeg = (drag.baseDeg * sign > 0) ? Math.abs(drag.baseDeg) : 0;
        phys.primaryDeg = sign * clamp(carryDeg + rawDeg, 0, 174);
        if (!phys.halfwayHapticFired && Math.abs(phys.primaryDeg) >= 90) {
          phys.halfwayHapticFired = true;
          triggerHaptic(8);
        }
      } else {
        const resisted = 26 * (1 - Math.exp(-rawDeg / 58));
        phys.primaryDeg = sign * resisted;
      }

      phys.targetOffDeg = 0;
      phys.targetPressRx = 0;
      phys.targetPressRy = 0;
      phys.targetLiftZ = 0;
      phys.targetPressScale = 1;
      recordDragSample(phys.primaryDeg, e.timeStamp);
      startPhysicsLoop();
    });

    function finishPointerInteraction(e, wasCancelled) {
      if (!drag.active) return;
      drag.active = false;
      drag.pointerId = null;

      phys.targetPressRx = 0;
      phys.targetPressRy = 0;

      if (e && e.pointerType === 'mouse') {
        tilt.lastCursorX = e.clientX;
        tilt.lastCursorY = e.clientY;
      }

      if (wasCancelled) {
        const visibleView = getViewFromFace(phys.frontFace);
        if (state.view !== visibleView) {
          state.view = visibleView;
          if (visibleView === 'bm' || visibleView === 'en') state.lang = visibleView;
          updateLabelsAndStyles();
        }
        phys.mode = 'rebound';
        phys.targetDeg = 0;
        phys.targetOffDeg = 0;
        phys.targetLiftZ = 0;
        phys.targetPressScale = 1;
        startPhysicsLoop();
        return;
      }

      if (drag.lockedAxis && drag.lockedDir) {
        const visibleView = getViewFromFace(phys.frontFace);
        const allowedTarget = getAllowedTarget(visibleView, drag.lockedDir);
        const { sign } = getAxisAndSign(drag.lockedDir);
        const vel = computeDragVelocity();
        const degAbs = Math.abs(phys.primaryDeg);
        const flickForward = (vel * sign) > 210 && degAbs > 16;

        if (allowedTarget && (degAbs > 48 || flickForward)) {
          triggerFlipToView(allowedTarget, drag.lockedDir, vel, true);
        } else {
          if (state.view !== visibleView) {
            state.view = visibleView;
            if (visibleView === 'bm' || visibleView === 'en') state.lang = visibleView;
            updateLabelsAndStyles();
          }
          phys.mode = 'rebound';
          phys.targetDeg = 0;
          phys.targetOffDeg = 0;
          phys.targetLiftZ = 0;
          phys.targetPressScale = 1;
          startPhysicsLoop();
        }
        return;
      }

      const nx = drag.normX;
      const ny = drag.normY;
      const absX = Math.abs(nx);
      const absY = Math.abs(ny);
      const dist = Math.hypot(nx, ny);

      if (dist <= CENTER_RADIUS) {
        if (drag.interruptedFlip) {
          phys.mode = 'flip';
          phys.targetDeg = drag.savedTargetDeg;
          phys.targetLiftZ = 0;
          phys.targetPressScale = 1;
          startPhysicsLoop();
          return;
        }
        triggerCentrePress();
        return;
      }

      if (absX >= CORNER_RADIUS && absY >= CORNER_RADIUS) {
        if (drag.interruptedFlip) {
          phys.mode = 'flip';
          phys.targetDeg = drag.savedTargetDeg;
          phys.targetLiftZ = 0;
          phys.targetPressScale = 1;
          startPhysicsLoop();
          return;
        }
        triggerCornerFlex(nx, ny);
        return;
      }

      const tapDir = absX >= absY
        ? (nx >= 0 ? 'right' : 'left')
        : (ny >= 0 ? 'down' : 'up');

      const targetView = getAllowedTarget(state.view, tapDir);
      if (targetView) {
        triggerFlipToView(targetView, tapDir, 0, false);
      } else if (drag.interruptedFlip) {
        phys.mode = 'flip';
        phys.targetDeg = drag.savedTargetDeg;
        phys.targetLiftZ = 0;
        phys.targetPressScale = 1;
        startPhysicsLoop();
      } else {
        const lever = clamp(Math.max(absX, absY), 0.7, 1.2);
        triggerBlockedNudge(tapDir, lever);
      }
    }

    cardStage.addEventListener('pointerup', (e) => finishPointerInteraction(e, false));
    cardStage.addEventListener('pointercancel', (e) => finishPointerInteraction(e, true));

    cardStage.addEventListener('touchmove', (e) => {
      if (drag.active || (e.touches && e.touches.length > 1)) e.preventDefault();
    }, { passive: false });

    cardStage.addEventListener('keydown', (e) => {
      if (isModalOpen(copyrightModal)) return;
      const keyMap = { ArrowRight: 'right', ArrowLeft: 'left', ArrowDown: 'down', ArrowUp: 'up' };
      if (keyMap[e.key]) {
        e.preventDefault();
        const dir = keyMap[e.key];
        const target = getAllowedTarget(state.view, dir);
        if (target) triggerFlipToView(target, dir, 0, false);
        else triggerBlockedNudge(dir, 1);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const fallbackDir = state.view === 'bm' ? 'right' : (state.view === 'en' ? 'left' : (state.lang === 'en' ? 'right' : 'left'));
        const target = getAllowedTarget(state.view, fallbackDir);
        if (target) triggerFlipToView(target, fallbackDir, 0, false);
      }
    });
  }

  // =========================================================================
  // GYROSCOPE, ACCELEROMETER & FULL-VIEWPORT DESKTOP CURSOR GIMBAL
  // =========================================================================
  function buildOrientationMatrix(alphaDeg, betaDeg, gammaDeg) {
    const a = ((alphaDeg || 0) * Math.PI) / 180;
    const b = ((betaDeg || 0) * Math.PI) / 180;
    const g = ((gammaDeg || 0) * Math.PI) / 180;

    const ca = Math.cos(a), sa = Math.sin(a);
    const cb = Math.cos(b), sb = Math.sin(b);
    const cg = Math.cos(g), sg = Math.sin(g);

    return [
      ca * cg - sa * sb * sg, -sa * cb, ca * sg + sa * sb * cg,
      sa * cg + ca * sb * sg,  ca * cb, sa * sg - ca * sb * cg,
      -cb * sg,                sb,      cb * cg
    ];
  }

  function orthonormalizeMatrix(m) {
    let c2x = m[2], c2y = m[5], c2z = m[8];
    const len2 = Math.hypot(c2x, c2y, c2z);
    if (len2 < 1e-4) {
      if (tilt.lastCurMat) { for (let i = 0; i < 9; i++) m[i] = tilt.lastCurMat[i]; }
      return;
    }
    c2x /= len2; c2y /= len2; c2z /= len2;

    let c0x = m[0], c0y = m[3], c0z = m[6];
    const dot02 = c0x * c2x + c0y * c2y + c0z * c2z;
    c0x -= dot02 * c2x; c0y -= dot02 * c2y; c0z -= dot02 * c2z;
    const len0 = Math.hypot(c0x, c0y, c0z);
    if (len0 < 1e-4) {
      if (tilt.lastCurMat) { for (let i = 0; i < 9; i++) m[i] = tilt.lastCurMat[i]; }
      return;
    }
    c0x /= len0; c0y /= len0; c0z /= len0;

    const c1x = c2y * c0z - c2z * c0y;
    const c1y = c2z * c0x - c2x * c0z;
    const c1z = c2x * c0y - c2y * c0x;

    m[0] = c0x; m[1] = c1x; m[2] = c2x;
    m[3] = c0y; m[4] = c1y; m[5] = c2y;
    m[6] = c0z; m[7] = c1z; m[8] = c2z;
  }

  function updateGyroTargetAngles(nowTimestamp) {
    if (!tilt.baseMat || !tilt.lastCurMat) return;
    const now = typeof nowTimestamp === 'number' ? nowTimestamp : performance.now();
    const rb = tilt.baseMat;
    const curMat = tilt.lastCurMat;

    const zx = curMat[2], zy = curMat[5], zz = curMat[8];
    const nx = rb[0] * zx + rb[3] * zy + rb[6] * zz;
    const ny = rb[1] * zx + rb[4] * zy + rb[7] * zz;
    const nz = rb[2] * zx + rb[5] * zy + rb[8] * zz;

    const safeNz = Math.max(0.28, nz);
    let dRoll = (Math.atan2(nx, safeNz) * 180) / Math.PI;
    let dPitch = (Math.atan2(-ny, safeNz) * 180) / Math.PI;

    let screenAngle = 0;
    try {
      screenAngle = (window.screen && window.screen.orientation && typeof window.screen.orientation.angle === 'number')
        ? window.screen.orientation.angle
        : (typeof window.orientation === 'number' ? window.orientation : 0);
    } catch (_) {}

    if (screenAngle === 90 || state.isScanRotated) {
      const tmp = dRoll;
      dRoll = dPitch;
      dPitch = -tmp;
    } else if (screenAngle === -90 || screenAngle === 270) {
      const tmp = dRoll;
      dRoll = -dPitch;
      dPitch = tmp;
    }

    if (!tilt.isGyroMoving && (now - tilt.lastActiveGyroMoveTime) >= GIMBAL_IDLE_DELAY_MS) {
      const mag = Math.hypot(dRoll, dPitch);
      if (mag < 1.2) {
        const taper = (mag / 1.2) * (mag / 1.2);
        dRoll *= taper;
        dPitch *= taper;
      }
    }

    const MAX_RY = 18.5;
    const MAX_RX = 16.5;
    tilt.targetRy = MAX_RY * Math.tanh((dRoll * 0.95) / MAX_RY);
    tilt.targetRx = MAX_RX * Math.tanh((-dPitch * 0.95) / MAX_RX);
  }

  function handleDeviceOrientation(e) {
    if (prefersReducedMotion()) return;
    if (e.beta === null || e.gamma === null || Number.isNaN(e.beta) || Number.isNaN(e.gamma)) return;

    tilt.hasGyro = true;
    tilt.usingCursor = false;
    const now = performance.now();
    const dtGyro = tilt.lastGyroTime > 0 ? clamp((now - tilt.lastGyroTime) / 1000, 0.002, 0.25) : (1 / 120);
    tilt.lastGyroTime = now;

    const curMat = buildOrientationMatrix(e.alpha, e.beta, e.gamma);

    if (!tilt.baseMat || !tilt.prevGyroMat || tilt.baseGx === null) {
      tilt.baseMat = curMat.slice();
      tilt.prevGyroMat = curMat.slice();
      tilt.lastCurMat = curMat.slice();
      tilt.lastActiveGyroMoveTime = now;
      tilt.isGyroMoving = false;
      tilt.gyroSpeed = 0;
      tilt.baseGx = 1; tilt.baseGy = 0; tilt.baseGz = 0;
    } else {
      const pm = tilt.prevGyroMat;
      const dotSum =
        pm[0] * curMat[0] + pm[1] * curMat[1] + pm[2] * curMat[2] +
        pm[3] * curMat[3] + pm[4] * curMat[4] + pm[5] * curMat[5] +
        pm[6] * curMat[6] + pm[7] * curMat[7] + pm[8] * curMat[8];
      const dThetaDeg = (Math.acos(clamp((dotSum - 1) * 0.5, -1, 1)) * 180) / Math.PI;
      const instSpeed = dThetaDeg / dtGyro;
      const blendRate = instSpeed < tilt.gyroSpeed ? 90 : 48;
      const speedBlend = 1 - Math.exp(-blendRate * dtGyro);
      tilt.gyroSpeed += (instSpeed - tilt.gyroSpeed) * speedBlend;
      if (instSpeed > 6.5 && tilt.gyroSpeed > 6.0) {
        tilt.isGyroMoving = true;
        tilt.lastActiveGyroMoveTime = now;
        cancelArrivalGlint();
      } else {
        tilt.isGyroMoving = false;
      }
      tilt.prevGyroMat = curMat;
      tilt.lastCurMat = curMat;
    }

    updateGyroTargetAngles(now);
    startPhysicsLoop();
  }

  function handleDeviceMotion(e) {
    if (prefersReducedMotion()) return;
    const acc = e.acceleration;
    if (!acc) return;
    const rawAx = acc.x || 0;
    const rawAy = acc.y || 0;
    const rawAz = acc.z || 0;
    const ax = Math.abs(rawAx) > 0.20 ? rawAx : 0;
    const ay = Math.abs(rawAy) > 0.20 ? rawAy : 0;
    const az = Math.abs(rawAz) > 0.25 ? rawAz : 0;

    tilt.inertiaRy = clamp(tilt.inertiaRy - ax * 0.34, -5.5, 5.5);
    tilt.inertiaRx = clamp(tilt.inertiaRx + ay * 0.32, -5.5, 5.5);
    tilt.inertiaZ = clamp(tilt.inertiaZ + az * 0.48, -8, 8);
    if (ax !== 0 || ay !== 0 || az !== 0) startPhysicsLoop();
  }

  function bindSensorListeners() {
    if (tilt.active) return;
    tilt.active = true;
    window.addEventListener('deviceorientation', handleDeviceOrientation, { passive: true });
    window.addEventListener('devicemotion', handleDeviceMotion, { passive: true });
  }

  function requestGyroPermissionOnce() {
    if (tilt.permissionRequested || tilt.permissionInFlight || prefersReducedMotion()) return;
    try {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        tilt.permissionInFlight = true;
        DeviceOrientationEvent.requestPermission()
          .then((perm) => {
            tilt.permissionInFlight = false;
            tilt.permissionRequested = true;
            if (perm === 'granted') bindSensorListeners();
          })
          .catch(() => { tilt.permissionInFlight = false; });
      } else {
        tilt.permissionRequested = true;
        bindSensorListeners();
      }
    } catch (_) {
      tilt.permissionInFlight = false;
    }
  }

  try {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission !== 'function') {
      bindSensorListeners();
    } else if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      const unlockIOSGyro = () => {
        requestGyroPermissionOnce();
        if (tilt.permissionRequested) {
          window.removeEventListener('click', unlockIOSGyro, true);
          window.removeEventListener('touchend', unlockIOSGyro, true);
        }
      };
      window.addEventListener('click', unlockIOSGyro, true);
      window.addEventListener('touchend', unlockIOSGyro, true);
    }
  } catch (_) {}

  function updateDesktopViewportCursor(clientX, clientY) {
    if (!cardStage || tilt.hasGyro || drag.active || prefersReducedMotion()) return;

    let moveDist = 16;
    if (tilt.lastCursorX !== null && tilt.lastCursorY !== null) {
      moveDist = Math.hypot(clientX - tilt.lastCursorX, clientY - tilt.lastCursorY);
      if (moveDist < 0.4) return;
    }
    cancelArrivalGlint();
    tilt.lastCursorX = clientX;
    tilt.lastCursorY = clientY;
    tilt.lastCursorMoveTime = performance.now();
    tilt.cursorMovedThisFrame = true;

    const rect = cardStage.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const vw = window.innerWidth || document.documentElement.clientWidth || 1024;
    const vh = window.innerHeight || document.documentElement.clientHeight || 768;

    const maxReachX = Math.max(rect.width * 0.65, cx, vw - cx, 1);
    const maxReachY = Math.max(rect.height * 0.65, cy, vh - cy, 1);

    let vx, vy;
    if (state.isScanRotated) {
      vx = clamp((clientY - cy) / maxReachY, -1, 1);
      vy = clamp(-(clientX - cx) / maxReachX, -1, 1);
    } else {
      vx = clamp((clientX - cx) / maxReachX, -1, 1);
      vy = clamp((clientY - cy) / maxReachY, -1, 1);
    }

    const MAX_RY = 18.5;
    const MAX_RX = 16.5;
    tilt.cursorPosRy = vx * MAX_RY;
    tilt.cursorPosRx = -vy * MAX_RX;
    tilt.cursorEngage = clamp(tilt.cursorEngage + moveDist / 34, 0, 1);
    tilt.usingCursor = true;

    tilt.targetRy = tilt.cursorPosRy * tilt.cursorEngage;
    tilt.targetRx = tilt.cursorPosRx * tilt.cursorEngage;
    startPhysicsLoop();
  }

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || drag.active || tilt.hasGyro) return;
    updateDesktopViewportCursor(e.clientX, e.clientY);
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    if (tilt.hasGyro) return;
    tilt.cursorMovedThisFrame = false;
    tilt.lastCursorMoveTime = 0;
    startPhysicsLoop();
  }, { passive: true });

  window.addEventListener('blur', () => {
    if (tilt.hasGyro) return;
    tilt.cursorMovedThisFrame = false;
    tilt.lastCursorMoveTime = 0;
    startPhysicsLoop();
  }, { passive: true });

  function resetGimbalBaseline() {
    tilt.baseMat = null;
    tilt.prevGyroMat = null;
    tilt.lastCurMat = null;
    tilt.isGyroMoving = false;
    tilt.baseGx = null; tilt.baseGy = null; tilt.baseGz = null;
    tilt.cursorMovedThisFrame = false;
    tilt.cursorEngage = 0;
    tilt.usingCursor = false;
    tilt.targetRx = 0;
    tilt.targetRy = 0;
  }

  // =========================================================================
  // REAL-TIME VIEW SWITCHER (0MS) & AUTO-LANDSCAPE SCAN MODE
  // =========================================================================
  const viewOrder = { bm: 0, photo: 1, en: 2 };

  // BM / Photo / EN buttons execute IMMEDIATELY (0ms delay) for real-time card flipping
  function switchToViewViaButton(targetView) {
    requestGyroPermissionOnce();
    if (targetView === 'bm' || targetView === 'en') {
      savePreferredCardLang(targetView);
    }
    if (targetView === state.view) {
      if (phys.mode === 'flip') return;
      triggerCentrePress();
      return;
    }
    const dir = viewOrder[targetView] > viewOrder[state.view] ? 'right' : 'left';
    triggerFlipToView(targetView, dir, 0, false);
  }

  if (btnBM) btnBM.addEventListener('click', () => switchToViewViaButton('bm'));
  if (btnPhoto) btnPhoto.addEventListener('click', () => switchToViewViaButton('photo'));
  if (btnEN) btnEN.addEventListener('click', () => switchToViewViaButton('en'));

  function applyScanModeCore(enable) {
    state.isScanMode = Boolean(enable);

    if (cardStage) cardStage.classList.add('mode-animating');
    if (controlsBar) controlsBar.classList.add('mode-animating');
    if (modeTransitionTimer) clearTimeout(modeTransitionTimer);
    modeTransitionTimer = setTimeout(() => {
      if (cardStage) cardStage.classList.remove('mode-animating');
      if (controlsBar) controlsBar.classList.remove('mode-animating');
    }, 380);

    if (cardStage) cardStage.classList.toggle('scan-mode', state.isScanMode);
    if (controlsBar) controlsBar.classList.toggle('scan-mode', state.isScanMode);
    document.documentElement.classList.toggle('scan-bg', state.isScanMode);
    document.body.classList.toggle('scan-bg', state.isScanMode);
    syncThemeColor();

    if (availabilityBar) availabilityBar.classList.toggle('hidden', state.isScanMode);
    if (cardHeader) cardHeader.classList.toggle('hidden', state.isScanMode);
    if (copyrightBar) copyrightBar.classList.toggle('hidden', state.isScanMode);
    if (actionsNav) actionsNav.classList.toggle('hidden', state.isScanMode);
    if (officialBioBar) officialBioBar.classList.toggle('hidden', state.isScanMode);
    if (shareCardBtn) shareCardBtn.classList.toggle('hidden', state.isScanMode);
    if (exitScanModeBtn) exitScanModeBtn.classList.toggle('hidden', !state.isScanMode);

    if (state.isScanMode) {
      requestScreenWakeLock();
      setLocalPreviewVisible(false);
    } else {
      releaseScreenWakeLock();
      if (state.probesFinished >= 2 && !state.frontLoaded && !state.backLoaded) {
        setLocalPreviewVisible(true);
      }
    }

    resetGimbalBaseline();
    phys.pressRx = 0;
    phys.pressRy = 0;
    phys.targetPressRx = 0;
    phys.targetPressRy = 0;
    phys.offDeg = 0;
    phys.targetOffDeg = 0;
    tilt.curRx = 0;
    tilt.curRy = 0;
    tilt.inertiaRx = 0;
    tilt.inertiaRy = 0;
    if (cardInner) {
      cardInner.style.transform = 'translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
    updateLabelsAndStyles();
    scheduleScaleUpdate(true);
  }

  function setScanMode(enable) {
    if (typeof window.toggleScanModeWithFLIP === 'function') {
      window.toggleScanModeWithFLIP(Boolean(enable), applyScanModeCore);
    } else {
      applyScanModeCore(enable);
    }
  }

  if (scanModeBtn) {
    scanModeBtn.addEventListener('click', () => {
      requestGyroPermissionOnce();
      runWithButtonPolish(scanModeBtn, () => setScanMode(!state.isScanMode), BUTTON_POLISH_MS);
    });
  }

  if (exitScanModeBtn) {
    exitScanModeBtn.addEventListener('click', () => {
      runWithButtonPolish(exitScanModeBtn, () => setScanMode(false), BUTTON_POLISH_MS);
    });
  }
  // === TAMAT BAHAGIAN 1 — TAMPAL BAHAGIAN 2 TERUS DI BAWAH BARIS INI ===
  // =========================================================================
  // SAVE CONTACT (.VCF) & EXTERNAL LINK HELPERS
  // =========================================================================
  let saveGlowTimer = null;

  if (saveContactBtn) {
    saveContactBtn.addEventListener('click', () => {
      triggerHaptic(10);
      saveContactBtn.classList.add('is-glowing');
      if (saveGlowTimer) clearTimeout(saveGlowTimer);
      saveGlowTimer = setTimeout(() => {
        saveContactBtn.classList.remove('is-glowing');
      }, 280);

      runWithButtonPolish(saveContactBtn, () => {
        const isEnglish = state.lang === 'en';
        const vcfLines = [
          'BEGIN:VCARD',
          'VERSION:3.0',
          'N:Shahbuddin;Adib Zakwan Al-Qayyum bin;;;',
          'FN:Adib Zakwan Al-Qayyum bin Shahbuddin',
          'ORG:Universiti Teknologi MARA (UiTM);' + (isEnglish ? 'Academy of Language Studies' : 'Akademi Pengajian Bahasa'),
          'TITLE:' + (isEnglish ? 'Lecturer - Department of Malay Studies' : 'Pensyarah - Jabatan Pengajian Melayu'),
          `TEL;TYPE=CELL,VOICE:${PHONE_E164}`,
          'EMAIL;TYPE=WORK,INTERNET:adibzakwanalqayyum@uitm.edu.my',
          'ADR;TYPE=WORK:;;Universiti Teknologi MARA;Shah Alam;Selangor;40450;Malaysia',
          `URL:${CARD_SHARE_URL}`,
          'item2.URL:https://linktr.ee/adibzakwanalqayyum',
          'item2.X-ABLabel:Linktree',
          'item3.URL:https://expert.uitm.edu.my/expert/adibzakwanalqayyum/cv-full',
          'item3.X-ABLabel:UiTM Expert CV'
        ];

        const photoField = buildEmbeddedVCardPhotoField();
        if (photoField) vcfLines.push(photoField);
        vcfLines.push('END:VCARD');

        const blob = new Blob([vcfLines.join('\r\n')], { type: 'text/vcard;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Adib_Zakwan_UiTM.vcf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 15000);

        showToast(isEnglish ? 'Contact file downloaded' : 'Fail kenalan telah dimuat turun');
      }, BUTTON_POLISH_MS);
    });
  }

  function isIOSStandaloneApp() {
    const ua = navigator.userAgent || '';
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isStandalone = Boolean(
      window.navigator.standalone === true ||
      (typeof window.matchMedia === 'function' && window.matchMedia('(display-mode: standalone)').matches)
    );
    return isIOS && isStandalone;
  }

  function applyExternalHref(el, url) {
    if (!el || !url) return;
    if (isIOSStandaloneApp() && url.startsWith('https://')) {
      el.setAttribute('href', url.replace(/^https:\/\//i, 'x-safari-https://'));
      el.removeAttribute('target');
      el.removeAttribute('rel');
    } else {
      el.setAttribute('href', url);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    }
  }

  function handleIframeExternalClick(e, targetUrl, fallbackCopyValue, labelBM, labelEN, afterCloseFn) {
    let isInIframe = false;
    try { isInIframe = window.self !== window.top; } catch (_) { isInIframe = true; }
    if (isInIframe) {
      e.preventDefault();
      const win = window.open(targetUrl, '_blank', 'noopener,noreferrer');
      if (!win) {
        copyTextToClipboard(fallbackCopyValue || targetUrl);
        showToast(
          state.lang === 'en'
            ? `${labelEN} copied (Preview blocks external tabs — works live on GitHub)`
            : `${labelBM} disalin (Pratonton menyekat tab luar — berfungsi di GitHub)`
        );
      }
    }
    if (typeof afterCloseFn === 'function') {
      setTimeout(afterCloseFn, 120);
    }
  }

  // =========================================================================
  // I. SMART CALL CHOICE SHEET (PANGGILAN, WHATSAPP, TELEGRAM)
  // =========================================================================
  const WHATSAPP_BASE_URL = `https://wa.me/${WA_NUMBER}`;
  const TELEGRAM_BASE_URL = `https://t.me/${PHONE_E164}`;

  function renderContactChoiceModal() {
    const isEN = state.lang === 'en';
    if (contactChoiceCloseLabel) contactChoiceCloseLabel.textContent = isEN ? 'Close' : 'Tutup';
    if (directCallLabel) directCallLabel.textContent = isEN ? 'Call' : 'Panggilan';
    if (whatsappCallLabel) whatsappCallLabel.textContent = 'WhatsApp';
    if (telegramCallLabel) telegramCallLabel.textContent = 'Telegram';
    if (directCallAction) {
      directCallAction.classList.toggle('crystal-purple-active', isEN);
      directCallAction.classList.toggle('crystal-navy-active', !isEN);
    }
    applyExternalHref(whatsappCallAction, WHATSAPP_BASE_URL);
    applyExternalHref(telegramCallAction, TELEGRAM_BASE_URL);
  }

  function openContactChoiceModal() {
    if (!contactChoiceModal) return;
    renderContactChoiceModal();
    openModalBackdrop(contactChoiceModal);
  }

  function closeContactChoiceModal() {
    closeModalBackdrop(contactChoiceModal);
  }

  if (contactChoiceClose) {
    contactChoiceClose.addEventListener('click', () => {
      runWithButtonPolish(contactChoiceClose, closeContactChoiceModal, BUTTON_POLISH_MS);
    });
  }
  if (contactChoiceModal) {
    contactChoiceModal.addEventListener('click', (e) => {
      if (e.target === contactChoiceModal) closeContactChoiceModal();
    });
  }
  if (directCallAction) {
    directCallAction.addEventListener('click', () => {
      setTimeout(closeContactChoiceModal, 120);
    });
  }
  if (whatsappCallAction) {
    whatsappCallAction.addEventListener('click', (e) => {
      handleIframeExternalClick(e, WHATSAPP_BASE_URL, PHONE_DISPLAY, 'Nombor telefon', 'Phone number', closeContactChoiceModal);
    });
  }
  if (telegramCallAction) {
    telegramCallAction.addEventListener('click', (e) => {
      handleIframeExternalClick(e, TELEGRAM_BASE_URL, PHONE_DISPLAY, 'Nombor telefon', 'Phone number', closeContactChoiceModal);
    });
  }

  // =========================================================================
  // J. SMART MESSAGE / CHAT CHOICE SHEET (MESEJ/SMS, WHATSAPP, TELEGRAM + BM/EN OFFICIAL MESSAGE)
  // =========================================================================
  function getOfficialChatMessage() {
    if (state.lang === 'en') {
      return 'Good day, Mr Adib Zakwan Al-Qayyum bin Shahbuddin. I obtained your contact details through your UiTM digital business card.';
    }
    return 'Assalamualaikum dan salam sejahtera, Tuan Adib Zakwan Al-Qayyum bin Shahbuddin. Saya memperoleh maklumat perhubungan tuan melalui kad nama digital UiTM.';
  }

  function buildSmsChatUrl() {
    const includeMsg = Boolean(chatGreetingToggle && chatGreetingToggle.checked);
    if (!includeMsg) return `sms:${PHONE_E164}`;
    const ua = navigator.userAgent || '';
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const sep = isIOS ? '&' : '?';
    return `sms:${PHONE_E164}${sep}body=${encodeURIComponent(getOfficialChatMessage())}`;
  }

  function buildWhatsAppChatUrl() {
    const includeMsg = Boolean(chatGreetingToggle && chatGreetingToggle.checked);
    return includeMsg
      ? `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(getOfficialChatMessage())}`
      : WHATSAPP_BASE_URL;
  }

  function buildTelegramChatUrl() {
    const includeMsg = Boolean(chatGreetingToggle && chatGreetingToggle.checked);
    return includeMsg
      ? `${TELEGRAM_BASE_URL}?text=${encodeURIComponent(getOfficialChatMessage())}`
      : TELEGRAM_BASE_URL;
  }

  function syncChatActionHrefs() {
    if (smsChatAction) smsChatAction.setAttribute('href', buildSmsChatUrl());
    applyExternalHref(whatsappChatAction, buildWhatsAppChatUrl());
    applyExternalHref(telegramChatAction, buildTelegramChatUrl());
  }

  function renderChatChoiceModal() {
    const isEN = state.lang === 'en';
    if (chatChoiceCloseLabel) chatChoiceCloseLabel.textContent = isEN ? 'Close' : 'Tutup';
    if (smsChatLabel) smsChatLabel.textContent = isEN ? 'Message' : 'Mesej';
    if (whatsappChatLabel) whatsappChatLabel.textContent = 'WhatsApp';
    if (telegramChatLabel) telegramChatLabel.textContent = 'Telegram';
    if (chatGreetingToggleLabel) {
      chatGreetingToggleLabel.textContent = isEN
        ? 'Include official message automatically'
        : 'Sertakan mesej rasmi secara automatik';
    }
    if (smsChatAction) {
      smsChatAction.classList.toggle('crystal-purple-active', isEN);
      smsChatAction.classList.toggle('crystal-navy-active', !isEN);
    }
    syncChatActionHrefs();
  }

  function openChatChoiceModal() {
    if (!chatChoiceModal) return;
    renderChatChoiceModal();
    openModalBackdrop(chatChoiceModal);
  }

  function closeChatChoiceModal() {
    closeModalBackdrop(chatChoiceModal);
  }

  if (chatChoiceClose) {
    chatChoiceClose.addEventListener('click', () => {
      runWithButtonPolish(chatChoiceClose, closeChatChoiceModal, BUTTON_POLISH_MS);
    });
  }
  if (chatChoiceModal) {
    chatChoiceModal.addEventListener('click', (e) => {
      if (e.target === chatChoiceModal) closeChatChoiceModal();
    });
  }
  if (chatGreetingToggle) {
    chatGreetingToggle.addEventListener('change', syncChatActionHrefs);
  }
  if (smsChatAction) {
    smsChatAction.addEventListener('click', () => {
      syncChatActionHrefs();
      setTimeout(closeChatChoiceModal, 120);
    });
  }
  if (whatsappChatAction) {
    whatsappChatAction.addEventListener('click', (e) => {
      syncChatActionHrefs();
      handleIframeExternalClick(e, buildWhatsAppChatUrl(), PHONE_DISPLAY, 'Nombor telefon', 'Phone number', closeChatChoiceModal);
    });
  }
  if (telegramChatAction) {
    telegramChatAction.addEventListener('click', (e) => {
      syncChatActionHrefs();
      handleIframeExternalClick(e, buildTelegramChatUrl(), PHONE_DISPLAY, 'Nombor telefon', 'Phone number', closeChatChoiceModal);
    });
  }

  // =========================================================================
  // K. SMART EMAIL CHOICE SHEET (E-MEL, GMAIL, OUTLOOK)
  // =========================================================================
  const OFFICIAL_EMAIL = 'adibzakwanalqayyum@uitm.edu.my';
  const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(OFFICIAL_EMAIL)}`;
  const OUTLOOK_COMPOSE_URL = `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(OFFICIAL_EMAIL)}`;

  function renderEmailChoiceModal() {
    const isEN = state.lang === 'en';
    if (emailChoiceCloseLabel) emailChoiceCloseLabel.textContent = isEN ? 'Close' : 'Tutup';
    if (mailAppLabel) mailAppLabel.textContent = isEN ? 'Email' : 'E-mel';
    if (gmailWebLabel) gmailWebLabel.textContent = 'Gmail';
    if (outlookWebLabel) outlookWebLabel.textContent = 'Outlook';
    if (mailAppAction) {
      mailAppAction.setAttribute('href', `mailto:${OFFICIAL_EMAIL}`);
      mailAppAction.classList.toggle('crystal-purple-active', isEN);
      mailAppAction.classList.toggle('crystal-navy-active', !isEN);
    }
    applyExternalHref(gmailWebAction, GMAIL_COMPOSE_URL);
    applyExternalHref(outlookWebAction, OUTLOOK_COMPOSE_URL);
  }

  function openEmailChoiceModal() {
    if (!emailChoiceModal) return;
    renderEmailChoiceModal();
    openModalBackdrop(emailChoiceModal);
  }

  function closeEmailChoiceModal() {
    closeModalBackdrop(emailChoiceModal);
  }

  if (emailChoiceClose) {
    emailChoiceClose.addEventListener('click', () => {
      runWithButtonPolish(emailChoiceClose, closeEmailChoiceModal, BUTTON_POLISH_MS);
    });
  }
  if (emailChoiceModal) {
    emailChoiceModal.addEventListener('click', (e) => {
      if (e.target === emailChoiceModal) closeEmailChoiceModal();
    });
  }
  if (mailAppAction) {
    mailAppAction.addEventListener('click', () => {
      setTimeout(closeEmailChoiceModal, 120);
    });
  }
  if (gmailWebAction) {
    gmailWebAction.addEventListener('click', (e) => {
      handleIframeExternalClick(e, GMAIL_COMPOSE_URL, OFFICIAL_EMAIL, 'Alamat e-mel', 'Email address', closeEmailChoiceModal);
    });
  }
  if (outlookWebAction) {
    outlookWebAction.addEventListener('click', (e) => {
      handleIframeExternalClick(e, OUTLOOK_COMPOSE_URL, OFFICIAL_EMAIL, 'Alamat e-mel', 'Email address', closeEmailChoiceModal);
    });
  }

  // =========================================================================
  // L. OFFICIAL PROFILE & BIODATA QUICK-COPY SHEET (AUTO BM / EN SYNC)
  // =========================================================================
  const OFFICIAL_PROFILES = {
    bm: {
      title: 'Profil Rasmi',
      close: 'Tutup',
      affiliationHeading: 'AFILIASI',
      role: 'Pensyarah · Jabatan Pengajian Melayu',
      affiliation: 'Akademi Pengajian Bahasa, Universiti Teknologi MARA (UiTM), 40450 Shah Alam, Selangor, Malaysia',
      phoneLine: 'No. Tel: +60105651694',
      emailLine: 'E-mel: adibzakwanalqayyum@uitm.edu.my',
      bioHeading: 'BIODATA',
      bio: 'Adib Zakwan Al-Qayyum bin Shahbuddin merupakan Pensyarah di Jabatan Pengajian Melayu, Akademi Pengajian Bahasa, Universiti Teknologi MARA (UiTM), Shah Alam. Beliau bergiat aktif dalam pengajaran, penyelidikan dan penerbitan ilmiah yang berkaitan dengan pengajian bahasa serta kesusasteraan Melayu.',
      affiliationBlock: [
        'Adib Zakwan Al-Qayyum bin Shahbuddin',
        'Pensyarah',
        'Jabatan Pengajian Melayu',
        'Akademi Pengajian Bahasa',
        'Universiti Teknologi MARA (UiTM)',
        '40450 Shah Alam, Selangor, Malaysia',
        'No. Tel: +60105651694',
        'E-mel: adibzakwanalqayyum@uitm.edu.my'
      ].join('\n'),
      copyBio: 'Salin Biodata',
      copyAffil: 'Salin Afiliasi',
      copyBoth: 'Salin Kedua-duanya',
      toastBio: 'Biodata rasmi telah disalin',
      toastAffil: 'Butiran afiliasi rasmi telah disalin',
      toastBoth: 'Afiliasi dan biodata rasmi telah disalin'
    },
    en: {
      title: 'Official Profile',
      close: 'Close',
      affiliationHeading: 'AFFILIATION',
      role: 'Lecturer · Department of Malay Studies',
      affiliation: 'Academy of Language Studies, Universiti Teknologi MARA (UiTM), 40450 Shah Alam, Selangor, Malaysia',
      phoneLine: 'Mobile: +60105651694',
      emailLine: 'Email: adibzakwanalqayyum@uitm.edu.my',
      bioHeading: 'BIOGRAPHY',
      bio: 'Adib Zakwan Al-Qayyum bin Shahbuddin is a Lecturer in the Department of Malay Studies, Academy of Language Studies, Universiti Teknologi MARA (UiTM), Shah Alam. He is actively engaged in teaching, scholarly research and academic publication in the field of Malay language and literary studies.',
      affiliationBlock: [
        'Adib Zakwan Al-Qayyum bin Shahbuddin',
        'Lecturer',
        'Department of Malay Studies',
        'Academy of Language Studies',
        'Universiti Teknologi MARA (UiTM)',
        '40450 Shah Alam, Selangor, Malaysia',
        'Mobile: +60105651694',
        'Email: adibzakwanalqayyum@uitm.edu.my'
      ].join('\n'),
      copyBio: 'Copy Biography',
      copyAffil: 'Copy Affiliation',
      copyBoth: 'Copy both',
      toastBio: 'Official biography copied',
      toastAffil: 'Official affiliation copied',
      toastBoth: 'Official affiliation and biography copied'
    }
  };

  function getActiveOfficialProfile() {
    return state.lang === 'en' ? OFFICIAL_PROFILES.en : OFFICIAL_PROFILES.bm;
  }

  function renderOfficialBioModal() {
    const isEN = state.lang === 'en';
    const data = getActiveOfficialProfile();

    if (officialBioTitle) officialBioTitle.textContent = data.title;
    if (officialBioCloseLabel) officialBioCloseLabel.textContent = data.close;
    if (officialAffiliationSectionLabel) officialAffiliationSectionLabel.textContent = data.affiliationHeading;
    if (officialBioRole) officialBioRole.textContent = data.role;
    if (officialBioAffiliation) officialBioAffiliation.textContent = data.affiliation;
    if (officialBioPhone) officialBioPhone.textContent = data.phoneLine;
    if (officialBioEmail) officialBioEmail.textContent = data.emailLine;
    if (officialBioSectionLabel) officialBioSectionLabel.textContent = data.bioHeading;
    if (officialBioText) officialBioText.textContent = data.bio;
    if (copyOfficialBioLabel) copyOfficialBioLabel.textContent = data.copyBio;
    if (copyAffiliationLabel) copyAffiliationLabel.textContent = data.copyAffil;
    if (copyBothBioLabel) copyBothBioLabel.textContent = data.copyBoth;

    if (copyBothBioBtn) {
      copyBothBioBtn.classList.toggle('crystal-purple-active', isEN);
      copyBothBioBtn.classList.toggle('crystal-navy-active', !isEN);
    }
  }

  function openOfficialBioModal() {
    if (!officialBioModal) return;
    renderOfficialBioModal();
    openModalBackdrop(officialBioModal);
  }

  function closeOfficialBioModal() {
    closeModalBackdrop(officialBioModal);
  }

  if (officialBioBtn) {
    officialBioBtn.addEventListener('click', () => {
      runWithButtonPolish(officialBioBtn, openOfficialBioModal, BUTTON_POLISH_MS);
    });
  }
  if (officialBioClose) {
    officialBioClose.addEventListener('click', () => {
      runWithButtonPolish(officialBioClose, closeOfficialBioModal, BUTTON_POLISH_MS);
    });
  }
  if (officialBioModal) {
    officialBioModal.addEventListener('click', (e) => {
      if (e.target === officialBioModal) closeOfficialBioModal();
    });
  }
  if (copyOfficialBioBtn) {
    copyOfficialBioBtn.addEventListener('click', () => {
      runWithButtonPolish(copyOfficialBioBtn, () => {
        const data = getActiveOfficialProfile();
        copyTextToClipboard(data.bio);
        showToast(data.toastBio);
      }, BUTTON_POLISH_MS);
    });
  }
  if (copyAffiliationBtn) {
    copyAffiliationBtn.addEventListener('click', () => {
      runWithButtonPolish(copyAffiliationBtn, () => {
        const data = getActiveOfficialProfile();
        copyTextToClipboard(data.affiliationBlock);
        showToast(data.toastAffil);
      }, BUTTON_POLISH_MS);
    });
  }
  if (copyBothBioBtn) {
    copyBothBioBtn.addEventListener('click', () => {
      runWithButtonPolish(copyBothBioBtn, () => {
        const data = getActiveOfficialProfile();
        copyTextToClipboard(`${data.affiliationBlock}\n\n${data.bio}`);
        showToast(data.toastBoth);
      }, BUTTON_POLISH_MS);
    });
  }

  // =========================================================================
  // M. SELF-CONTAINED OFFLINE QR CODE ENGINE (ISO/IEC 18004, ECC-M, ZERO EXTERNAL APIS)
  // =========================================================================
  const QR_GF_EXP = new Uint8Array(512);
  const QR_GF_LOG = new Uint8Array(256);
  (function initQrGaloisField() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      QR_GF_EXP[i] = x;
      QR_GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      QR_GF_EXP[i] = QR_GF_EXP[i - 255];
    }
  })();

  function qrGfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return QR_GF_EXP[QR_GF_LOG[a] + QR_GF_LOG[b]];
  }

  function qrRsGeneratorPoly(ecCount) {
    let poly = [1];
    for (let i = 0; i < ecCount; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const root = QR_GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= qrGfMul(poly[j], root);
      }
      poly = next;
    }
    return poly;
  }

  function qrRsRemainder(dataBytes, ecCount) {
    const gen = qrRsGeneratorPoly(ecCount);
    const rem = new Uint8Array(ecCount);
    for (let i = 0; i < dataBytes.length; i++) {
      const factor = dataBytes[i] ^ rem[0];
      for (let j = 0; j < ecCount - 1; j++) {
        rem[j] = rem[j + 1];
      }
      rem[ecCount - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecCount; j++) {
          rem[j] ^= qrGfMul(gen[j + 1], factor);
        }
      }
    }
    return rem;
  }

  // ISO/IEC 18004 Version 1..6 ECC Level M table
  const QR_VERSION_M_TABLE = [
    null,
    { size: 21, total: 26, data: 16, ecPerBlock: 10, blocks: 1, align: [] },
    { size: 25, total: 44, data: 28, ecPerBlock: 16, blocks: 1, align: [6, 18] },
    { size: 29, total: 70, data: 44, ecPerBlock: 26, blocks: 1, align: [6, 22] },
    { size: 33, total: 100, data: 64, ecPerBlock: 18, blocks: 2, align: [6, 26] },
    { size: 37, total: 134, data: 86, ecPerBlock: 24, blocks: 2, align: [6, 30] },
    { size: 41, total: 172, data: 108, ecPerBlock: 16, blocks: 4, align: [6, 34] }
  ];

  function encodeUtf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(str));
    }
    const utf8 = unescape(encodeURIComponent(str));
    const bytes = [];
    for (let i = 0; i < utf8.length; i++) {
      bytes.push(utf8.charCodeAt(i) & 0xff);
    }
    return bytes;
  }

  function qrApplyMaskBit(mask, r, c) {
    switch (mask) {
      case 0: return ((r + c) % 2) === 0;
      case 1: return (r % 2) === 0;
      case 2: return (c % 3) === 0;
      case 3: return ((r + c) % 3) === 0;
      case 4: return ((Math.floor(r / 2) + Math.floor(c / 3)) % 2) === 0;
      case 5: return (((r * c) % 2) + ((r * c) % 3)) === 0;
      case 6: return ((((r * c) % 2) + ((r * c) % 3)) % 2) === 0;
      case 7: return ((((r + c) % 2) + ((r * c) % 3)) % 2) === 0;
      default: return false;
    }
  }

  function qrComputeFormatBitsM(mask) {
    const data5 = mask & 7;
    let rem = data5 << 10;
    for (let i = 14; i >= 10; i--) {
      if ((rem >> i) & 1) {
        rem ^= 0x537 << (i - 10);
      }
    }
    return ((data5 << 10) | rem) ^ 0x5412;
  }

  function qrWriteFormatBits(modules, size, formatBits) {
    for (let i = 0; i <= 5; i++) modules[i][8] = (formatBits >> i) & 1;
    modules[7][8] = (formatBits >> 6) & 1;
    modules[8][8] = (formatBits >> 7) & 1;
    modules[8][7] = (formatBits >> 8) & 1;
    for (let i = 9; i < 15; i++) modules[8][14 - i] = (formatBits >> i) & 1;

    for (let i = 0; i < 8; i++) modules[8][size - 1 - i] = (formatBits >> i) & 1;
    for (let i = 8; i < 15; i++) modules[size - 15 + i][8] = (formatBits >> i) & 1;
    modules[size - 8][8] = 1;
  }

  function qrPenaltyScore(modules, size) {
    let penalty = 0;

    for (let r = 0; r < size; r++) {
      let runColor = modules[r][0];
      let runLen = 1;
      for (let c = 1; c < size; c++) {
        if (modules[r][c] === runColor) {
          runLen++;
        } else {
          if (runLen >= 5) penalty += 3 + (runLen - 5);
          runColor = modules[r][c];
          runLen = 1;
        }
      }
      if (runLen >= 5) penalty += 3 + (runLen - 5);
    }

    for (let c = 0; c < size; c++) {
      let runColor = modules[0][c];
      let runLen = 1;
      for (let r = 1; r < size; r++) {
        if (modules[r][c] === runColor) {
          runLen++;
        } else {
          if (runLen >= 5) penalty += 3 + (runLen - 5);
          runColor = modules[r][c];
          runLen = 1;
        }
      }
      if (runLen >= 5) penalty += 3 + (runLen - 5);
    }

    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = modules[r][c];
        if (v === modules[r][c + 1] && v === modules[r + 1][c] && v === modules[r + 1][c + 1]) {
          penalty += 3;
        }
      }
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c <= size - 11; c++) {
        if (
          modules[r][c] === 1 && modules[r][c + 1] === 0 && modules[r][c + 2] === 1 &&
          modules[r][c + 3] === 1 && modules[r][c + 4] === 1 && modules[r][c + 5] === 0 &&
          modules[r][c + 6] === 1 && modules[r][c + 7] === 0 && modules[r][c + 8] === 0 &&
          modules[r][c + 9] === 0 && modules[r][c + 10] === 0
        ) penalty += 40;
        if (
          modules[r][c] === 0 && modules[r][c + 1] === 0 && modules[r][c + 2] === 0 &&
          modules[r][c + 3] === 0 && modules[r][c + 4] === 1 && modules[r][c + 5] === 0 &&
          modules[r][c + 6] === 1 && modules[r][c + 7] === 1 && modules[r][c + 8] === 1 &&
          modules[r][c + 9] === 0 && modules[r][c + 10] === 1
        ) penalty += 40;
      }
    }

    for (let c = 0; c < size; c++) {
      for (let r = 0; r <= size - 11; r++) {
        if (
          modules[r][c] === 1 && modules[r + 1][c] === 0 && modules[r + 2][c] === 1 &&
          modules[r + 3][c] === 1 && modules[r + 4][c] === 1 && modules[r + 5][c] === 0 &&
          modules[r + 6][c] === 1 && modules[r + 7][c] === 0 && modules[r + 8][c] === 0 &&
          modules[r + 9][c] === 0 && modules[r + 10][c] === 0
        ) penalty += 40;
        if (
          modules[r][c] === 0 && modules[r + 1][c] === 0 && modules[r + 2][c] === 0 &&
          modules[r + 3][c] === 0 && modules[r + 4][c] === 1 && modules[r + 5][c] === 0 &&
          modules[r + 6][c] === 1 && modules[r + 7][c] === 1 && modules[r + 8][c] === 1 &&
          modules[r + 9][c] === 0 && modules[r + 10][c] === 1
        ) penalty += 40;
      }
    }

    let dark = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) dark += modules[r][c];
    }
    const pct = (dark * 100) / (size * size);
    const diff = Math.floor(Math.abs(pct - 50) / 5);
    penalty += diff * 10;

    return penalty;
  }

  function generateOfflineQrMatrix(text) {
    const bytes = encodeUtf8Bytes(text);
    const totalBitsNeeded = 4 + 8 + bytes.length * 8;
    let ver = 0;
    for (let v = 1; v <= 6; v++) {
      if (totalBitsNeeded <= QR_VERSION_M_TABLE[v].data * 8) {
        ver = v;
        break;
      }
    }
    if (!ver) return null;

    const spec = QR_VERSION_M_TABLE[ver];
    const size = spec.size;

    const bitBuf = [];
    const pushBits = (val, count) => {
      for (let i = count - 1; i >= 0; i--) bitBuf.push((val >> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(bytes.length, 8);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

    const dataCapacityBits = spec.data * 8;
    const termBits = Math.min(4, dataCapacityBits - bitBuf.length);
    for (let i = 0; i < termBits; i++) bitBuf.push(0);
    while (bitBuf.length % 8 !== 0) bitBuf.push(0);

    const dataCodewords = new Uint8Array(spec.data);
    for (let i = 0; i < bitBuf.length / 8; i++) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bitBuf[i * 8 + j];
      dataCodewords[i] = b;
    }
    const padBytes = [0xec, 0x11];
    for (let i = bitBuf.length / 8, p = 0; i < spec.data; i++, p ^= 1) {
      dataCodewords[i] = padBytes[p];
    }

    const blockDataLen = spec.data / spec.blocks;
    const dataBlocks = [];
    const ecBlocks = [];
    for (let b = 0; b < spec.blocks; b++) {
      const slice = dataCodewords.subarray(b * blockDataLen, (b + 1) * blockDataLen);
      dataBlocks.push(slice);
      ecBlocks.push(qrRsRemainder(slice, spec.ecPerBlock));
    }

    const finalCodewords = [];
    for (let i = 0; i < blockDataLen; i++) {
      for (let b = 0; b < spec.blocks; b++) finalCodewords.push(dataBlocks[b][i]);
    }
    for (let i = 0; i < spec.ecPerBlock; i++) {
      for (let b = 0; b < spec.blocks; b++) finalCodewords.push(ecBlocks[b][i]);
    }

    const base = Array.from({ length: size }, () => new Uint8Array(size));
    const reserved = Array.from({ length: size }, () => new Uint8Array(size));

    const setFn = (r, c, val) => {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      base[r][c] = val ? 1 : 0;
      reserved[r][c] = 1;
    };

    const drawFinder = (top, left) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = top + dr;
          const c = left + dc;
          if (r < 0 || c < 0 || r >= size || c >= size) continue;
          const isOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 && (dr === 0 || dr === 6 || dc === 0 || dc === 6);
          const isCore = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
          setFn(r, c, isOuter || isCore ? 1 : 0);
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    for (let i = 8; i < size - 8; i++) {
      setFn(6, i, i % 2 === 0 ? 1 : 0);
      setFn(i, 6, i % 2 === 0 ? 1 : 0);
    }

    for (let i = 0; i < spec.align.length; i++) {
      for (let j = 0; j < spec.align.length; j++) {
        const cr = spec.align[i];
        const cc = spec.align[j];
        if (reserved[cr][cc]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFn(cr + dr, cc + dc, dist === 2 || dist === 0 ? 1 : 0);
          }
        }
      }
    }

    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        reserved[8][i] = 1;
        reserved[i][8] = 1;
      }
    }
    for (let i = 0; i < 8; i++) {
      reserved[8][size - 1 - i] = 1;
      reserved[size - 1 - i][8] = 1;
    }
    setFn(size - 8, 8, 1);

    const totalDataBits = finalCodewords.length * 8;
    let bitIdx = 0;
    let upward = true;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < size; step++) {
        const r = upward ? (size - 1 - step) : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = col - dx;
          if (!reserved[r][c]) {
            let bit = 0;
            if (bitIdx < totalDataBits) {
              bit = (finalCodewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
              bitIdx++;
            }
            base[r][c] = bit;
          }
        }
      }
      upward = !upward;
    }

    let bestMatrix = null;
    let bestPenalty = Infinity;

    for (let mask = 0; mask < 8; mask++) {
      const candidate = base.map((row) => new Uint8Array(row));
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!reserved[r][c] && qrApplyMaskBit(mask, r, c)) {
            candidate[r][c] ^= 1;
          }
        }
      }
      qrWriteFormatBits(candidate, size, qrComputeFormatBitsM(mask));
      const score = qrPenaltyScore(candidate, size);
      if (score < bestPenalty) {
        bestPenalty = score;
        bestMatrix = candidate;
      }
    }

    return bestMatrix;
  }

  function renderOfflineQrCode(targetUrl) {
    if (!offlineQrBox) return;
    const url = targetUrl || offlineQrBox.getAttribute('data-qr-url') || CARD_SHARE_URL;
    if (state.qrRenderedUrl === url && offlineQrBox.childElementCount > 0) return;

    const matrix = generateOfflineQrMatrix(url);
    if (!matrix) return;

    const size = matrix.length;
    const quiet = 4;
    const dim = size + quiet * 2;
    const pathParts = [];

    for (let r = 0; r < size; r++) {
      let c = 0;
      while (c < size) {
        if (matrix[r][c]) {
          const startC = c;
          while (c < size && matrix[r][c]) c++;
          const runLen = c - startC;
          pathParts.push(`M${startC + quiet},${r + quiet}h${runLen}v1h-${runLen}z`);
        } else {
          c++;
        }
      }
    }

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${dim} ${dim}`);
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.setAttribute('shape-rendering', 'crispEdges');
    svg.setAttribute('aria-hidden', 'true');

    const bg = document.createElementNS(svgNS, 'rect');
    bg.setAttribute('width', String(dim));
    bg.setAttribute('height', String(dim));
    bg.setAttribute('fill', '#FFFFFF');
    svg.appendChild(bg);

    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', pathParts.join(''));
    path.setAttribute('fill', '#0F172A');
    svg.appendChild(path);

    offlineQrBox.textContent = '';
    offlineQrBox.appendChild(svg);
    state.qrRenderedUrl = url;
  }

  // =========================================================================
  // NATIVE WEB SHARE API + OFFLINE QR MODAL
  // =========================================================================
  function getSharePayload() {
    const isEN = state.lang === 'en';
    const shareUrl = (offlineQrBox && offlineQrBox.getAttribute('data-qr-url')) || CARD_SHARE_URL;
    return {
      title: isEN
        ? 'Adib Zakwan Al-Qayyum bin Shahbuddin — UiTM Digital Card'
        : 'Adib Zakwan Al-Qayyum bin Shahbuddin — Kad Nama Digital UiTM',
      text: isEN
        ? 'Lecturer, Academy of Language Studies, Universiti Teknologi MARA (UiTM)'
        : 'Pensyarah, Akademi Pengajian Bahasa, Universiti Teknologi MARA (UiTM)',
      url: shareUrl
    };
  }

  function isMobileOrAirDropCapable() {
    const ua = navigator.userAgent || '';
    const isMobile = /Android|iPhone|iPad|iPod/i.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ||
      (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches);
    const isMacSafari = /Macintosh/i.test(ua) && /Safari/i.test(ua) && !/Chrome|Chromium|Edg|OPR|Firefox/i.test(ua);
    return isMobile || isMacSafari;
  }

  function openShareQrModal() {
    if (!shareQrModal) return;
    const shareUrl = (offlineQrBox && offlineQrBox.getAttribute('data-qr-url')) || CARD_SHARE_URL;
    renderOfflineQrCode(shareUrl);
    if (shareQrUrlText) shareQrUrlText.textContent = shareUrl;
    if (nativeShareActionBtn) {
      const hasNativeShare = typeof navigator.share === 'function';
      nativeShareActionBtn.classList.toggle('hidden', !hasNativeShare);
    }
    openModalBackdrop(shareQrModal);
  }

  function closeShareQrModal() {
    closeModalBackdrop(shareQrModal);
  }

  if (shareCardBtn) {
    shareCardBtn.addEventListener('click', () => {
      const canUseNativeDirectly = typeof navigator.share === 'function' && isMobileOrAirDropCapable();
      if (canUseNativeDirectly) {
        // Call navigator.share directly inside user gesture stack so iOS Safari never blocks AirDrop/Share
        try {
          const sharePromise = navigator.share(getSharePayload());
          if (sharePromise && typeof sharePromise.catch === 'function') {
            sharePromise.catch((err) => {
              if (err && err.name === 'AbortError') return;
              openShareQrModal();
            });
          }
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }

      runWithButtonPolish(shareCardBtn, openShareQrModal, BUTTON_POLISH_MS);
    });
  }

  if (shareQrClose) {
    shareQrClose.addEventListener('click', () => {
      runWithButtonPolish(shareQrClose, closeShareQrModal, BUTTON_POLISH_MS);
    });
  }

  if (shareQrModal) {
    shareQrModal.addEventListener('click', (e) => {
      if (e.target === shareQrModal) closeShareQrModal();
    });
  }

  if (copyShareLinkBtn) {
    copyShareLinkBtn.addEventListener('click', () => {
      runWithButtonPolish(copyShareLinkBtn, () => {
        const shareUrl = (offlineQrBox && offlineQrBox.getAttribute('data-qr-url')) || CARD_SHARE_URL;
        copyTextToClipboard(shareUrl);
        showToast(state.lang === 'en' ? 'Card link copied' : 'Pautan kad telah disalin');
      }, BUTTON_POLISH_MS);
    });
  }

  if (nativeShareActionBtn) {
    nativeShareActionBtn.addEventListener('click', () => {
      const shareUrl = (offlineQrBox && offlineQrBox.getAttribute('data-qr-url')) || CARD_SHARE_URL;
      if (typeof navigator.share === 'function') {
        // Keep navigator.share directly inside click gesture stack for iOS Safari / AirDrop
        try {
          const sharePromise = navigator.share(getSharePayload());
          if (sharePromise && typeof sharePromise.then === 'function') {
            sharePromise
              .then(() => closeShareQrModal())
              .catch((err) => {
                if (err && err.name === 'AbortError') return;
                copyTextToClipboard(shareUrl);
                showToast(state.lang === 'en' ? 'Card link copied' : 'Pautan kad telah disalin');
              });
          }
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      runWithButtonPolish(nativeShareActionBtn, () => {
        copyTextToClipboard(shareUrl);
        showToast(state.lang === 'en' ? 'Card link copied' : 'Pautan kad telah disalin');
      }, BUTTON_POLISH_MS);
    });
  }

  // =========================================================================
  // SAVE-CARD MODAL, DOWNLOAD CARD & SILENT QUICK-COPY
  // =========================================================================
  function openSaveCardModal(imgSrc, isEnglish, customTitle, customHint) {
    if (!saveCardModal || !saveCardModalImg) return;
    saveCardModalImg.src = imgSrc;
    if (saveCardModalTitle) {
      saveCardModalTitle.textContent = customTitle || (isEnglish ? 'Save Business Card' : 'Simpan Kad Nama');
    }
    if (saveCardModalCloseLabel) {
      saveCardModalCloseLabel.textContent = isEnglish ? 'Close' : 'Tutup';
    }
    if (saveCardModalHint) {
      saveCardModalHint.textContent = customHint || (isEnglish
        ? 'Press and hold the card image above to save it to your phone gallery.'
        : 'Tekan lama pada gambar kad di atas untuk menyimpannya ke galeri telefon anda.');
    }
    openModalBackdrop(saveCardModal);
  }

  function closeSaveCardModal() {
    closeModalBackdrop(saveCardModal);
  }

  if (saveCardModalClose) {
    saveCardModalClose.addEventListener('click', () => {
      runWithButtonPolish(saveCardModalClose, closeSaveCardModal, BUTTON_POLISH_MS);
    });
  }
  if (saveCardModal) {
    saveCardModal.addEventListener('click', (e) => {
      if (e.target === saveCardModal) closeSaveCardModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    // Keep #copyrightModal strictly persistent until #copyrightAcknowledgeBtn is clicked
    if (isModalOpen(copyrightModal)) return;

    let closedAnyModal = false;
    if (isModalOpen(saveCardModal)) { closeSaveCardModal(); closedAnyModal = true; }
    if (isModalOpen(contactChoiceModal)) { closeContactChoiceModal(); closedAnyModal = true; }
    if (isModalOpen(chatChoiceModal)) { closeChatChoiceModal(); closedAnyModal = true; }
    if (isModalOpen(emailChoiceModal)) { closeEmailChoiceModal(); closedAnyModal = true; }
    if (isModalOpen(officialBioModal)) { closeOfficialBioModal(); closedAnyModal = true; }
    if (isModalOpen(shareQrModal)) { closeShareQrModal(); closedAnyModal = true; }
    if (!closedAnyModal && state.isScanMode) setScanMode(false);
  });

  async function fetchCardImageBlob(src, imgEl) {
    try {
      const response = await fetch(src, { cache: 'force-cache' });
      if (response.ok) {
        const blob = await response.blob();
        if (blob && blob.size > 0) return blob;
      }
    } catch (_) {}

    if (imgEl && imgEl.naturalWidth && imgEl.naturalHeight) {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = imgEl.naturalWidth;
        canvas.height = imgEl.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(imgEl, 0, 0);
          return await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
        }
      } catch (_) {}
    }
    return null;
  }

  async function executeDownloadCard() {
    if (state.view === 'photo') return;
    const isEnglish = state.lang === 'en';
    const isENCard = state.view === 'en';
    const activeSrc = isENCard ? state.backSrc : state.frontSrc;
    const activeImgEl = isENCard ? backImg : frontImg;
    const downloadName = isENCard
      ? 'Adib_Zakwan_UiTM_Card_EN.png'
      : 'Adib_Zakwan_UiTM_Card_BM.png';

    if (!activeSrc) {
      showToast(
        isEnglish
          ? 'Upload front.png & back.png to GitHub to enable card download'
          : 'Muat naik front.png dan back.png ke GitHub untuk memuat turun kad'
      );
      return;
    }

    const ua = navigator.userAgent || '';
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isInAppBrowser = /FBAN|FBAV|Instagram|Line\/|MicroMessenger|WhatsApp|Telegram|LinkedInApp|Twitter|Snapchat|TikTok|\bwv\b/i.test(ua);

    const blob = await fetchCardImageBlob(activeSrc, activeImgEl);

    if (blob && (isIOS || isInAppBrowser)) {
      try {
        const file = new File([blob], downloadName, { type: blob.type || 'image/png' });
        if (navigator.canShare && navigator.share && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: isENCard
              ? 'Adib Zakwan UiTM Business Card (English)'
              : 'Kad Nama UiTM Adib Zakwan (Bahasa Melayu)'
          });
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }

      openSaveCardModal(activeSrc, isEnglish);
      return;
    }

    if (blob) {
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = downloadName;
      link.rel = 'noopener';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
      showToast(
        isEnglish
          ? (isENCard ? 'English card downloaded' : 'Malay card downloaded')
          : (isENCard ? 'Kad bahasa Inggeris telah dimuat turun' : 'Kad bahasa Melayu telah dimuat turun')
      );
      return;
    }

    openSaveCardModal(activeSrc, isEnglish);
  }

  if (downloadCardBtn) {
    downloadCardBtn.addEventListener('click', () => {
      if (state.view === 'photo') return;
      const ua = navigator.userAgent || '';
      const isIOSOrInApp = /iPad|iPhone|iPod|FBAN|FBAV|Instagram|WhatsApp|Telegram|LinkedInApp|\bwv\b/i.test(ua) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      if (isIOSOrInApp && typeof navigator.share === 'function') {
        executeDownloadCard();
      } else {
        runWithButtonPolish(downloadCardBtn, executeDownloadCard, BUTTON_POLISH_MS);
      }
    });
  }

  function bindQuickCopy(el, copyValue, msgBM, msgEN) {
    if (!el) return;
    let holdTimer = null;
    let suppressClick = false;

    el.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      copyTextToClipboard(copyValue);
      showToast(state.lang === 'en' ? msgEN : msgBM);
    });

    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      suppressClick = false;
      holdTimer = setTimeout(() => {
        suppressClick = true;
        copyTextToClipboard(copyValue);
        showToast(state.lang === 'en' ? msgEN : msgBM);
      }, 520);
    });

    ['pointerup', 'pointercancel', 'pointerleave', 'pointermove'].forEach((evt) => {
      el.addEventListener(evt, () => {
        if (holdTimer) {
          clearTimeout(holdTimer);
          holdTimer = null;
        }
        if (suppressClick) {
          setTimeout(() => { suppressClick = false; }, 350);
        }
      });
    });

    el.addEventListener('click', (e) => {
      if (suppressClick) {
        e.preventDefault();
        suppressClick = false;
      }
    });
  }

  // Bind quick-copy BEFORE click handlers so long-press suppresses navigation/modals cleanly
  bindQuickCopy(callBtn, PHONE_DISPLAY, 'Nombor telefon telah disalin', 'Phone number copied');
  bindQuickCopy(chatBtn, PHONE_DISPLAY, 'Nombor telefon telah disalin', 'Phone number copied');
  bindQuickCopy(emailBtn, OFFICIAL_EMAIL, 'Alamat e-mel telah disalin', 'Email address copied');
  bindQuickCopy(linktreeBtn, 'https://linktr.ee/adibzakwanalqayyum', 'Pautan Linktree telah disalin', 'Linktree link copied');
  bindQuickCopy(cvBtn, 'https://expert.uitm.edu.my/expert/adibzakwanalqayyum/cv-full', 'Pautan CV/Resume telah disalin', 'CV/Resume link copied');

  // External .tactile-btn-long links: 220ms .is-pressing feedback + standalone PWA default-browser redirect
  bindTactileLongExternalLink(cvBtn);
  bindTactileLongExternalLink(linktreeBtn);

  if (callBtn) {
    callBtn.addEventListener('click', (e) => {
      if (e.defaultPrevented) return;
      e.preventDefault();
      runWithButtonPolish(callBtn, openContactChoiceModal, BUTTON_POLISH_MS);
    });
  }
  if (chatBtn) {
    chatBtn.addEventListener('click', (e) => {
      if (e.defaultPrevented) return;
      e.preventDefault();
      runWithButtonPolish(chatBtn, openChatChoiceModal, BUTTON_POLISH_MS);
    });
  }
  if (emailBtn) {
    emailBtn.addEventListener('click', (e) => {
      if (e.defaultPrevented) return;
      e.preventDefault();
      runWithButtonPolish(emailBtn, openEmailChoiceModal, BUTTON_POLISH_MS);
    });
  }

  // =========================================================================
  // GITHUB PAGES IMAGE LOADERS & LOCAL PREVIEW UPLOADERS
  // =========================================================================
  function syncImageRatio(imgEl, kind) {
    if (!imgEl || !imgEl.naturalWidth || !imgEl.naturalHeight) return;
    const r = imgEl.naturalWidth / imgEl.naturalHeight;

    if (kind === 'photo') {
      if (photoImg) {
        if (r >= 1.45 && r <= 1.85) {
          photoImg.classList.add('fit-card');
          if (!state.frontLoaded && !state.backLoaded) {
            state.landscapeRatio = r;
            document.documentElement.style.setProperty('--landscape-ratio', `${imgEl.naturalWidth} / ${imgEl.naturalHeight}`);
          }
        } else {
          photoImg.classList.remove('fit-card');
        }
      }
    } else if (r >= 1.2) {
      state.landscapeRatio = r;
      document.documentElement.style.setProperty('--landscape-ratio', `${imgEl.naturalWidth} / ${imgEl.naturalHeight}`);
    }
    scheduleScaleUpdate(true);
  }

  function loadHostedImage(imgEl, fallbackEl, candidates, side) {
    if (!imgEl || !fallbackEl) return;
    let idx = 0;
    let resolved = false;
    const probeOpenedAt = performance.now();
    const SILHOUETTE_HOLD_MS = 350;

    function revealMissingFallback() {
      if (resolved) return;
      fallbackEl.classList.remove('fallback-pending', 'hidden');
      fallbackEl.classList.add('fallback-visible');
    }

    const stallTimer = setTimeout(() => {
      if (!resolved) revealMissingFallback();
    }, 2200);

    function finishProbe(didLoadImage) {
      resolved = true;
      clearTimeout(stallTimer);
      state.probesFinished += 1;

      if (!didLoadImage) {
        const waitRemaining = Math.max(0, SILHOUETTE_HOLD_MS - (performance.now() - probeOpenedAt));
        setTimeout(revealMissingFallback, waitRemaining);
      }

      if (state.probesFinished >= 2 && !state.frontLoaded && !state.backLoaded && !state.isScanMode) {
        const barDelay = Math.max(0, SILHOUETTE_HOLD_MS - (performance.now() - probeOpenedAt));
        setTimeout(() => {
          if (!state.frontLoaded && !state.backLoaded && !state.isScanMode) {
            setLocalPreviewVisible(true);
            scheduleScaleUpdate(true);
          }
        }, barDelay);
      }
    }

    function tryNext() {
      if (idx >= candidates.length) {
        finishProbe(false);
        return;
      }
      const candidate = candidates[idx++];
      const probe = new Image();
      probe.onload = function () {
        const mount = () => {
          imgEl.src = candidate;
          imgEl.classList.remove('hidden');
          fallbackEl.classList.add('hidden');
          fallbackEl.classList.remove('fallback-pending', 'fallback-visible');
          requestAnimationFrame(() => { imgEl.classList.add('is-ready'); });
          if (side === 'front') {
            state.frontLoaded = true;
            state.frontSrc = candidate;
            syncImageRatio(probe, 'landscape');
            if (faceBM) calibrateSpotUvBand(probe, faceBM);
          } else if (side === 'back') {
            state.backLoaded = true;
            state.backSrc = candidate;
            if (!state.frontLoaded) syncImageRatio(probe, 'landscape');
            if (faceEN) calibrateSpotUvBand(probe, faceEN);
          } else {
            state.photoLoaded = true;
            state.photoSrc = candidate;
            syncImageRatio(probe, 'photo');
          }
          warmOfflineAssetCache(candidate);
          setLocalPreviewVisible(false);
          finishProbe(true);
        };
        if (typeof probe.decode === 'function') {
          probe.decode().then(mount).catch(mount);
        } else {
          mount();
        }
      };
      probe.onerror = tryNext;
      probe.src = candidate;
    }

    tryNext();
  }

  function loadHostedContactPortrait(candidates) {
    let idx = 0;
    function tryNext() {
      if (idx >= candidates.length) return;
      const candidate = candidates[idx++];
      const probe = new Image();
      probe.onload = function () {
        state.contactPhotoLoaded = true;
        state.contactPhotoImg = probe;
        warmOfflineAssetCache(candidate);
      };
      probe.onerror = tryNext;
      probe.src = candidate;
    }
    tryNext();
  }

  function bindLocalUpload(inputEl, imgEl, fallbackEl, side) {
    if (!inputEl) return;
    inputEl.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const objectUrl = URL.createObjectURL(file);

      if (side === 'contact') {
        const probe = new Image();
        probe.onload = () => {
          state.contactPhotoLoaded = true;
          state.contactPhotoImg = probe;
          showToast(state.lang === 'en' ? 'Official contact photo ready' : 'Gambar kenalan rasmi sedia digunakan');
        };
        probe.src = objectUrl;
        return;
      }

      if (!imgEl || !fallbackEl) return;
      imgEl.onload = () => {
        syncImageRatio(imgEl, side === 'photo' ? 'photo' : 'landscape');
        if (side === 'front' && faceBM) calibrateSpotUvBand(imgEl, faceBM);
        if (side === 'back' && faceEN) calibrateSpotUvBand(imgEl, faceEN);
      };
      imgEl.src = objectUrl;
      imgEl.classList.remove('hidden');
      imgEl.classList.add('is-ready');
      fallbackEl.classList.add('hidden');
      fallbackEl.classList.remove('fallback-pending', 'fallback-visible');
      if (side === 'front') {
        state.frontLoaded = true;
        state.frontSrc = objectUrl;
      } else if (side === 'back') {
        state.backLoaded = true;
        state.backSrc = objectUrl;
      } else {
        state.photoLoaded = true;
        state.photoSrc = objectUrl;
      }
    });
  }

  bindLocalUpload(uploadFrontInput, frontImg, frontFallback, 'front');
  bindLocalUpload(uploadBackInput, backImg, backFallback, 'back');
  bindLocalUpload(uploadPhotoInput, photoImg, photoFallback, 'photo');
  bindLocalUpload(uploadContactInput, null, null, 'contact');

  // =========================================================================
  // PAPER GRAIN TEXTURE, SQUARE ICONS, URL PARAMS, PREFERRED LANG & SERVICE WORKER
  // =========================================================================
  function setupPaperGrainTexture() {
    try {
      const size = 96;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const imgData = ctx.createImageData(size, size);
      const data = imgData.data;
      let seed = 20346;

      for (let y = 0; y < size; y++) {
        const rowWeave = (y % 2 === 0) ? 1 : -1;
        for (let x = 0; x < size; x++) {
          seed = (seed * 1664525 + 1013904223) >>> 0;
          const n1 = (seed & 255) / 255;
          seed = (seed * 1664525 + 1013904223) >>> 0;
          const n2 = (seed & 255) / 255;
          const colWeave = (x % 3 === 0) ? 0.15 : -0.08;
          const fiber = (n1 * 0.65 + n2 * 0.35 - 0.5) + (rowWeave * 0.06 + colWeave);

          const i = (y * size + x) * 4;
          if (fiber >= 0) {
            data[i] = 255; data[i + 1] = 252; data[i + 2] = 246;
            data[i + 3] = Math.min(7, Math.round(fiber * 11));
          } else {
            data[i] = 20; data[i + 1] = 30; data[i + 2] = 54;
            data[i + 3] = Math.min(6, Math.round(-fiber * 9));
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);
      document.documentElement.style.setProperty('--paper-grain-image', `url("${canvas.toDataURL('image/png')}")`);
    } catch (_) {}
  }

  function startLayOnTableEntrance() {
    if (prefersReducedMotion()) return;
    phys.entranceActive = true;
    phys.entranceStart = 0;
    phys.glintPending = true;
    phys.glintActive = false;
    startPhysicsLoop();
  }

  function renderSquareEmblemDataUrl(size) {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) return '';

      const s = size / 180;
      ctx.scale(s, s);

      const bgGrad = ctx.createLinearGradient(0, 0, 0, 180);
      bgGrad.addColorStop(0, '#20346A');
      bgGrad.addColorStop(1, '#142146');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 180, 180);

      ctx.fillStyle = '#274082';
      ctx.fillRect(0, 0, 124, 23);
      ctx.fillStyle = '#90257F';
      ctx.fillRect(124, 0, 56, 23);
      ctx.fillStyle = '#D89800';
      ctx.fillRect(0, 23, 180, 4);

      ctx.strokeStyle = 'rgba(253, 190, 18, 0.30)';
      ctx.lineWidth = 2.5;
      if (typeof ctx.roundRect === 'function') {
        ctx.beginPath();
        ctx.roundRect(16, 41, 148, 123, 18);
        ctx.stroke();
      } else {
        ctx.strokeRect(16, 41, 148, 123);
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 60px Georgia, "Times New Roman", serif';
      ctx.fillText('AZ', 90, 113);

      ctx.fillStyle = '#FDBE12';
      ctx.font = '700 19px -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
      ctx.fillText('UiTM', 90, 146);

      return canvas.toDataURL('image/png');
    } catch (_) {
      return '';
    }
  }

  function setupSquareAppIcons() {
    try {
      const iconSpecs = [
        { id: 'appleTouchIcon', href: './icon-180.png', size: 180 },
        { id: 'androidIcon192', href: './icon-192.png', size: 192 },
        { id: 'androidIcon512', href: './icon-512.png', size: 512 }
      ];

      iconSpecs.forEach(({ id, href, size }) => {
        const linkEl = document.getElementById(id);
        if (!linkEl) return;

        const probe = new Image();
        probe.onload = () => {
          warmOfflineAssetCache(href);
        };
        probe.onerror = () => {
          const fallbackDataUrl = renderSquareEmblemDataUrl(size);
          if (fallbackDataUrl) linkEl.href = fallbackDataUrl;
        };
        probe.src = href;
      });
    } catch (_) {}
  }

  function applyInitialUrlParams() {
    try {
      const params = new URLSearchParams(window.location.search || '');
      const langParam = (params.get('lang') || '').toLowerCase();
      const viewParam = (params.get('view') || '').toLowerCase();
      const modeParam = (params.get('mode') || '').toLowerCase();

      // 1. Baca simpanan memori bahasa terakhir pelawat (preferredCardLang)
      let savedLang = '';
      try {
        savedLang = (localStorage.getItem('preferredCardLang') || '').toLowerCase();
      } catch (_) {}

      if (savedLang === 'en') {
        state.lang = 'en';
        state.view = 'en';
      } else {
        state.lang = 'bm';
        state.view = 'bm';
      }

      // Parameter URL (jika ada) mengatasi simpanan localStorage
      if (langParam === 'en' || langParam === 'bi') {
        state.lang = 'en';
        state.view = 'en';
        savePreferredCardLang('en');
      } else if (langParam === 'bm' || langParam === 'ms') {
        state.lang = 'bm';
        state.view = 'bm';
        savePreferredCardLang('bm');
      }

      if (viewParam === 'photo' || viewParam === 'gambar' || viewParam === 'id') {
        state.view = 'photo';
      } else if (viewParam === 'en' || viewParam === 'back') {
        state.lang = 'en';
        state.view = 'en';
        savePreferredCardLang('en');
      } else if (viewParam === 'bm' || viewParam === 'front') {
        state.lang = 'bm';
        state.view = 'bm';
        savePreferredCardLang('bm');
      }

      phys.frontFace = getFaceElement(state.view);
      phys.backFace = getWarmBackFace(phys.frontFace);

      if (modeParam === 'scan' || modeParam === 'imbas' || modeParam === '1') {
        state.isScanMode = true;
        if (cardStage) cardStage.classList.add('scan-mode');
        if (controlsBar) controlsBar.classList.add('scan-mode');
        document.documentElement.classList.toggle('scan-bg', state.isScanMode);
        document.body.classList.toggle('scan-bg', state.isScanMode);
        syncThemeColor();
        if (availabilityBar) availabilityBar.classList.add('hidden');
        if (cardHeader) cardHeader.classList.add('hidden');
        if (copyrightBar) copyrightBar.classList.add('hidden');
        if (actionsNav) actionsNav.classList.add('hidden');
        if (officialBioBar) officialBioBar.classList.add('hidden');
        if (shareCardBtn) shareCardBtn.classList.add('hidden');
        if (exitScanModeBtn) {
          exitScanModeBtn.classList.remove('hidden');
          exitScanModeBtn.setAttribute('aria-pressed', 'true');
        }
        if (scanModeBtn) scanModeBtn.setAttribute('aria-pressed', 'true');
        requestScreenWakeLock();
      }
    } catch (_) {}
  }

  function registerOfflineServiceWorker() {
    try {
      if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
      const host = window.location.hostname || '';
      const isLocal = host === 'localhost' || host === '127.0.0.1';
      if (window.location.protocol !== 'https:' && !isLocal) return;

      let hasReloadedForSw = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (hasReloadedForSw) return;
        hasReloadedForSw = true;
        window.location.reload();
      });

      const startReg = () => {
        navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' })
          .then((reg) => {
            if (reg && typeof reg.update === 'function') reg.update().catch(() => {});
          })
          .catch(() => {});
      };

      if (document.readyState === 'complete') {
        startReg();
      } else {
        window.addEventListener('load', startReg, { once: true, passive: true });
      }
    } catch (_) {}
  }

  window.addEventListener('pageshow', () => {
    drag.active = false;
    drag.pointerId = null;
    clearStuckButtonVisuals();
    resetGimbalBaseline();
    updateCopyrightDates(true);
    updateLabelsAndStyles();
    scheduleScaleUpdate(true);
  }, { passive: true });

  try {
    setupPaperGrainTexture();
    setupSquareAppIcons();
    applyInitialUrlParams();
    updateCopyrightDates(true);
    syncCopyrightAcknowledgeLabel();
    syncFaceTransforms(true);
    startLayOnTableEntrance();
    applyCardTransform();
    updateLabelsAndStyles();
    syncThemeColor();
    scheduleScaleUpdate(true);
    registerOfflineServiceWorker();
  } catch (err) {
    console.error('Card init error:', err);
  }

  window.addEventListener('load', () => scheduleScaleUpdate(true), { passive: true });
  window.addEventListener('resize', () => scheduleScaleUpdate(false), { passive: true });
  window.addEventListener('orientationchange', () => {
    resetGimbalBaseline();
    scheduleScaleUpdate(true);
    setTimeout(() => scheduleScaleUpdate(true), 180);
  }, { passive: true });
  try {
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => scheduleScaleUpdate(false), { passive: true });
    }
  } catch (_) {}

  loadHostedImage(frontImg, frontFallback, ['./front.png', './front.jpg', './front.jpeg'], 'front');
  loadHostedImage(backImg, backFallback, ['./back.png', './back.jpg', './back.jpeg'], 'back');
  loadHostedImage(
    photoImg,
    photoFallback,
    ['./photo.png', './photo.jpg', './photo.jpeg', './gambar.png', './gambar.jpg', './gambar.jpeg', './id.png', './id.jpg'],
    'photo'
  );
  loadHostedContactPortrait([
    './contact.jpg', './contact.png', './contact.jpeg',
    './portrait.jpg', './portrait.png', './portrait.jpeg',
    './avatar.jpg', './avatar.png'
  ]);
})();

/* === DETER DEVTOOLS, VIEW-SOURCE & COPY SHORTCUTS (TRIGGERS COPYRIGHT MODAL) === */
document.addEventListener('keydown', (e) => {
  const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;

  const key = (e.key || '').toUpperCase();
  const isCtrlOrCmd = e.ctrlKey || e.metaKey;

  const isBlockedShortcut =
    key === 'F12' ||
    (isCtrlOrCmd && e.shiftKey && ['I', 'J', 'C', 'K'].includes(key)) ||
    (isCtrlOrCmd && ['U', 'S', 'C', 'A'].includes(key));

  if (isBlockedShortcut) {
    e.preventDefault();
    e.stopImmediatePropagation();
    const modal = document.getElementById('copyrightModal');
    if (modal) {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    }
  }
}, true);

document.addEventListener('copy', (e) => {
  const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;

  e.preventDefault();
  const modal = document.getElementById('copyrightModal');
  if (modal) {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }
}, true);
// === TAMAT BAHAGIAN 2 — TAMPAL BAHAGIAN 3 TERUS DI BAWAH BARIS INI ===

/* === 3. ANIMASI PEMUATAN AWAL SEKALI SAHAJA (STAGGERED ENTRANCE) === */
(function initStaggeredEntranceOnce() {
  if (window.__azStaggeredEntranceRan) return;
  window.__azStaggeredEntranceRan = true;

  function runEntrance() {
    if (!document.body) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rows = document.querySelectorAll('[data-entrance="row"]');
    rows.forEach((row, index) => {
      row.style.setProperty('--stagger-delay', `${220 + index * 45}ms`);
    });

    document.body.classList.add('is-entering');
    setTimeout(() => {
      document.body.classList.remove('is-entering');
    }, 820);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runEntrance, { once: true });
  } else {
    runEntrance();
  }
})();

/* === 4 & 5. MICRO-BLUR DISSOLVE (.i18n-text), FLIP MOD IMBASAN & SLIDE PERUBAHAN MASA === */
function triggerLanguageMicroBlur(rootNode) {
  const scope = rootNode || document;
  const targets = Array.from(scope.querySelectorAll('.i18n-text'));
  if (!targets.length) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  targets.forEach((el) => {
    clearTimeout(el._i18nBlurOutTimer);
    clearTimeout(el._i18nBlurInTimer);

    el.classList.remove('is-i18n-blur-in');
    el.classList.add('is-i18n-blur-out');
    el.style.transition = 'opacity 130ms ease, filter 130ms ease';
    el.style.opacity = '0.22';
    el.style.filter = 'blur(2.5px)';

    el._i18nBlurOutTimer = setTimeout(() => {
      el.classList.remove('is-i18n-blur-out');
      el.classList.add('is-i18n-blur-in');
      el.style.transition = 'opacity 190ms ease, filter 190ms ease';
      el.style.opacity = '1';
      el.style.filter = 'blur(0px)';

      el._i18nBlurInTimer = setTimeout(() => {
        el.classList.remove('is-i18n-blur-in');
        el.style.transition = '';
        el.style.opacity = '';
        el.style.filter = '';
      }, 200);
    }, 130);
  });
}
window.triggerLanguageMicroBlur = triggerLanguageMicroBlur;

function toggleScanModeWithFLIP(enable, applyCoreFn) {
  const stage = document.getElementById('cardStage');
  const inner = document.getElementById('cardInner');
  const controls = document.getElementById('controlsBar');
  const scanBtn = document.getElementById('scanModeBtn');
  const exitBtn = document.getElementById('exitScanModeBtn');
  const reduced = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const firstRect = (!reduced && stage) ? stage.getBoundingClientRect() : null;

  // Kemas kini keadaan DOM & luruskan kad kepada rotateX(0deg) rotateY(0deg)
  if (typeof applyCoreFn === 'function') {
    applyCoreFn(enable);
  } else {
    document.body.classList.toggle('scan-bg', Boolean(enable));
    document.documentElement.classList.toggle('scan-bg', Boolean(enable));
  }

  if (inner) {
    inner.style.transform = 'translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  }

  // Kemas kini label butang Mod Imbasan <-> Keluar Mod Imbasan pada .i18n-text sahaja
  const isEnglish =
    document.body.dataset.lang === 'en' ||
    (document.documentElement.lang || '').toLowerCase().startsWith('en');

  const scanLabelEl = scanBtn && scanBtn.querySelector('.i18n-text:not(.is-ghost)');
  if (scanLabelEl && !scanLabelEl.hasAttribute('data-scan')) {
    scanLabelEl.textContent = enable
      ? (isEnglish ? 'Exit Scan Mode' : 'Keluar Mod Imbasan')
      : (isEnglish ? 'Scan Mode' : 'Mod Imbasan');
  }
  const exitLabelEl = exitBtn && exitBtn.querySelector('.i18n-text:not(.is-ghost)');
  if (exitLabelEl && !exitLabelEl.hasAttribute('data-scan')) {
    exitLabelEl.textContent = isEnglish ? 'Exit Scan Mode' : 'Keluar Mod Imbasan';
  }
  if (controls) {
    triggerLanguageMicroBlur(controls);
  }

  if (reduced || !stage || !firstRect || firstRect.width <= 0 || firstRect.height <= 0) return;

  const lastRect = stage.getBoundingClientRect();
  if (lastRect.width <= 0 || lastRect.height <= 0) return;

  const dx = (firstRect.left + firstRect.width * 0.5) - (lastRect.left + lastRect.width * 0.5);
  const dy = (firstRect.top + firstRect.height * 0.5) - (lastRect.top + lastRect.height * 0.5);
  const sx = Math.max(0.4, Math.min(2.2, firstRect.width / lastRect.width));
  const sy = Math.max(0.4, Math.min(2.2, firstRect.height / lastRect.height));

  stage.style.transition = 'none';
  stage.style.transformOrigin = 'center center';
  stage.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
  void stage.offsetWidth;

  requestAnimationFrame(() => {
    stage.style.transition = 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)';
    stage.style.transform = 'translate3d(0px, 0px, 0px) scale(1, 1)';

    clearTimeout(stage._flipCleanupTimer);
    stage._flipCleanupTimer = setTimeout(() => {
      stage.style.transition = '';
      stage.style.transform = '';
      stage.style.transformOrigin = '';
    }, 440);
  });
}
window.toggleScanModeWithFLIP = toggleScanModeWithFLIP;

function animateTimeChange(el, nextValue, isHtml = false) {
  if (!el) return;
  if (el._lastTimeValue === nextValue) return;

  const isFirstPaint = el._lastTimeValue === undefined;
  el._lastTimeValue = nextValue;

  const reduced = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (isFirstPaint || reduced) {
    if (isHtml) el.innerHTML = nextValue;
    else el.textContent = nextValue;
    return;
  }

  clearTimeout(el._timeOutTimer);
  clearTimeout(el._timeInTimer);
  el.classList.remove('is-time-slide-in');
  el.classList.add('is-time-slide-out');

  el._timeOutTimer = setTimeout(() => {
    if (isHtml) el.innerHTML = nextValue;
    else el.textContent = nextValue;

    el.classList.remove('is-time-slide-out');
    void el.offsetWidth;
    el.classList.add('is-time-slide-in');

    el._timeInTimer = setTimeout(() => {
      el.classList.remove('is-time-slide-in');
    }, 260);
  }, 220);
}

/* === 2, 6, 7 & 8. ENJIN JADUAL LANGSUNG MY GMT+8 + AUTO-LOKASI SOLAT JAKIM/ALADHAN + 10 FASA SOLAT + 7 TAHAP PUASA + CUTI UMUM === */
function startLiveMytSchedule(variableHolidaysList) {
  const pill = document.getElementById('availabilityPill');
  const dot = document.getElementById('availabilityDot');
  if (!pill) return;

  pill.removeAttribute('title');

  // Cuti Tetap Tahunan (Persekutuan & Negeri Selangor — automatik setiap tahun)
  const FIXED_MM_DD = new Set([
    '01-01', // Tahun Baru
    '05-01', // Hari Pekerja
    '08-31', // Hari Kebangsaan
    '09-16', // Hari Malaysia
    '12-11', // Hari Keputeraan Sultan Selangor
    '12-25'  // Hari Krismas
  ]);

  const VARIABLE_YYYY_MM_DD = new Set(variableHolidaysList || []);

  const bmDays = {
    Sun: 'Ahad', Mon: 'Isnin', Tue: 'Selasa', Wed: 'Rabu',
    Thu: 'Khamis', Fri: 'Jumaat', Sat: 'Sabtu'
  };
  const enDays = {
    Sun: 'Sunday', Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday',
    Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday'
  };
  const weekdayOrder = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const bmMonths = [
    'Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun',
    'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'
  ];
  const enMonths = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const hijriBmMonths = [
    'Muharam', 'Safar', 'Rabiulawal', 'Rabiulakhir',
    'Jamadilawal', 'Jamadilakhir', 'Rejab', 'Syaaban',
    'Ramadan', 'Syawal', 'Zulkaedah', 'Zulhijjah'
  ];
  const hijriEnMonths = [
    'Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani',
    'Jumada al-Ula', 'Jumada al-Akhirah', 'Rajab', 'Shaban',
    'Ramadan', 'Shawwal', 'Dhu al-Qadah', 'Dhu al-Hijjah'
  ];

  // Peta Zon Rasmi e-Solat JAKIM Seluruh Malaysia (Koordinat & Kata Kunci)
  const JAKIM_ZONES = [
    { zone: 'SGR01', name: 'Shah Alam', lat: 3.0738, lon: 101.5183, keys: ['shah alam', 'petaling', 'subang', 'gombak', 'hulu langat', 'kajang', 'bangi', 'puchong', 'rawang', 'sepang', 'cyberjaya', 'hulu selangor', 'selayang', 'ampang', 'cheras'] },
    { zone: 'SGR02', name: 'Kuala Selangor', lat: 3.3500, lon: 101.2500, keys: ['kuala selangor', 'sabak bernam', 'sekinchan', 'tanjung karang'] },
    { zone: 'SGR03', name: 'Banting', lat: 2.8136, lon: 101.5019, keys: ['banting', 'klang', 'port klang', 'pelabuhan klang', 'kuala langat', 'telok panglima garang', 'jenjarom', 'morib'] },
    { zone: 'WLY01', name: 'Kuala Lumpur', lat: 3.1390, lon: 101.6869, keys: ['kuala lumpur', 'putrajaya', 'wilayah persekutuan'] },
    { zone: 'WLY02', name: 'Labuan', lat: 5.2831, lon: 115.2308, keys: ['labuan'] },
    { zone: 'JHR01', name: 'Pulau Aur', lat: 2.4480, lon: 104.5220, keys: ['pulau aur', 'pulau pemanggil'] },
    { zone: 'JHR02', name: 'Johor Bahru', lat: 1.4927, lon: 103.7414, keys: ['johor bahru', 'kota tinggi', 'mersing', 'kulai', 'pasir gudang', 'skudai', 'iskandar puteri'] },
    { zone: 'JHR03', name: 'Kluang', lat: 2.0301, lon: 103.3185, keys: ['kluang', 'pontian'] },
    { zone: 'JHR04', name: 'Batu Pahat', lat: 1.8548, lon: 102.9325, keys: ['batu pahat', 'muar', 'segamat', 'tangkak', 'yong peng'] },
    { zone: 'KDH01', name: 'Alor Setar', lat: 6.1248, lon: 100.3678, keys: ['alor setar', 'kota setar', 'kubang pasu', 'pokok sena', 'jitra'] },
    { zone: 'KDH02', name: 'Sungai Petani', lat: 5.6470, lon: 100.4877, keys: ['sungai petani', 'kuala muda', 'yan', 'pendang'] },
    { zone: 'KDH03', name: 'Padang Terap', lat: 6.2620, lon: 100.6160, keys: ['padang terap', 'sik'] },
    { zone: 'KDH04', name: 'Baling', lat: 5.6760, lon: 100.9170, keys: ['baling'] },
    { zone: 'KDH05', name: 'Kulim', lat: 5.3650, lon: 100.5618, keys: ['kulim', 'bandar baharu'] },
    { zone: 'KDH06', name: 'Langkawi', lat: 6.3500, lon: 99.8000, keys: ['langkawi'] },
    { zone: 'KTN01', name: 'Kota Bharu', lat: 6.1254, lon: 102.2381, keys: ['kota bharu', 'bachok', 'pasir puteh', 'tumpat', 'pasir mas', 'tanah merah', 'machang', 'kuala krai'] },
    { zone: 'KTN03', name: 'Gua Musang', lat: 4.8843, lon: 101.9644, keys: ['gua musang', 'jeli'] },
    { zone: 'MLK01', name: 'Melaka', lat: 2.1896, lon: 102.2501, keys: ['melaka', 'malacca', 'ayer keroh', 'alor gajah', 'jasin'] },
    { zone: 'NGS01', name: 'Tampin', lat: 2.4701, lon: 102.2302, keys: ['tampin', 'jempol', 'bahau'] },
    { zone: 'NGS02', name: 'Seremban', lat: 2.7297, lon: 101.9381, keys: ['seremban', 'nilai', 'port dickson', 'rembau', 'kuala pilah', 'jelebu', 'negeri sembilan'] },
    { zone: 'PHG01', name: 'Pulau Tioman', lat: 2.7902, lon: 104.1698, keys: ['tioman'] },
    { zone: 'PHG02', name: 'Kuantan', lat: 3.8077, lon: 103.3260, keys: ['kuantan', 'pekan', 'rompin', 'muadzam'] },
    { zone: 'PHG03', name: 'Temerloh', lat: 3.4506, lon: 102.4176, keys: ['temerloh', 'jerantut', 'maran', 'bera', 'chenor'] },
    { zone: 'PHG04', name: 'Bentong', lat: 3.5223, lon: 101.9086, keys: ['bentong', 'lipis', 'raub'] },
    { zone: 'PHG05', name: 'Genting Highlands', lat: 3.4236, lon: 101.7932, keys: ['genting', 'janda baik', 'bukit tinggi'] },
    { zone: 'PHG06', name: 'Cameron Highlands', lat: 4.4721, lon: 101.3801, keys: ['cameron highlands', 'tanah rata', 'brinchang', 'fraser'] },
    { zone: 'PLS01', name: 'Kangar', lat: 6.4414, lon: 100.1986, keys: ['kangar', 'perlis', 'arau', 'padang besar'] },
    { zone: 'PNG01', name: 'Pulau Pinang', lat: 5.4141, lon: 100.3288, keys: ['penang', 'pulau pinang', 'george town', 'butterworth', 'bukit mertajam', 'bayan lepas', 'seberang perai'] },
    { zone: 'PRK01', name: 'Tapah', lat: 4.1976, lon: 101.2630, keys: ['tapah', 'slim river', 'tanjung malim'] },
    { zone: 'PRK02', name: 'Ipoh', lat: 4.5975, lon: 101.0901, keys: ['ipoh', 'kuala kangsar', 'sungai siput', 'batu gajah', 'kampar', 'perak'] },
    { zone: 'PRK03', name: 'Gerik', lat: 5.4250, lon: 101.1320, keys: ['gerik', 'lenggong', 'pengkalan hulu'] },
    { zone: 'PRK05', name: 'Teluk Intan', lat: 4.0224, lon: 101.0213, keys: ['teluk intan', 'lumut', 'sitiawan', 'manjung', 'seri iskandar', 'bagan datuk'] },
    { zone: 'PRK06', name: 'Taiping', lat: 4.8500, lon: 100.7333, keys: ['taiping', 'parit buntar', 'bagan serai', 'kamunting'] },
    { zone: 'SBH01', name: 'Sandakan', lat: 5.8402, lon: 118.1179, keys: ['sandakan'] },
    { zone: 'SBH05', name: 'Kudat', lat: 6.8831, lon: 116.8466, keys: ['kudat', 'kota marudu'] },
    { zone: 'SBH07', name: 'Kota Kinabalu', lat: 5.9804, lon: 116.0735, keys: ['kota kinabalu', 'penampang', 'papar', 'tuaran', 'sabah'] },
    { zone: 'SBH08', name: 'Keningau', lat: 5.3378, lon: 116.1602, keys: ['keningau', 'tenom', 'tambunan'] },
    { zone: 'SBH09', name: 'Beaufort', lat: 5.3473, lon: 115.7455, keys: ['beaufort', 'sipitang', 'kuala penyu'] },
    { zone: 'SBH04', name: 'Tawau', lat: 4.2446, lon: 117.8912, keys: ['tawau', 'semporna', 'lahad datu'] },
    { zone: 'SWK01', name: 'Limbang', lat: 4.7500, lon: 115.0000, keys: ['limbang', 'lawas'] },
    { zone: 'SWK02', name: 'Miri', lat: 4.3995, lon: 113.9914, keys: ['miri', 'bintulu', 'niah'] },
    { zone: 'SWK04', name: 'Sibu', lat: 2.2873, lon: 111.8305, keys: ['sibu', 'kapit', 'mukah'] },
    { zone: 'SWK06', name: 'Sri Aman', lat: 1.2376, lon: 111.4621, keys: ['sri aman', 'betong', 'sarikei'] },
    { zone: 'SWK08', name: 'Kuching', lat: 1.5533, lon: 110.3592, keys: ['kuching', 'samarahan', 'bau', 'lundu', 'sarawak'] },
    { zone: 'TRG01', name: 'Kuala Terengganu', lat: 5.3296, lon: 103.1370, keys: ['kuala terengganu', 'marang', 'kuala nerus', 'terengganu'] },
    { zone: 'TRG02', name: 'Besut', lat: 5.8330, lon: 102.5500, keys: ['besut', 'setiu'] },
    { zone: 'TRG03', name: 'Hulu Terengganu', lat: 5.0700, lon: 103.0100, keys: ['hulu terengganu', 'kuala berang'] },
    { zone: 'TRG04', name: 'Kemaman', lat: 4.2330, lon: 103.4220, keys: ['kemaman', 'dungun', 'chukai'] }
  ];

  // Jadual lalai simpanan tempatan Shah Alam (SGR01) jika luar talian / tiada akses API
  const FALLBACK_SHAH_ALAM_PRAYER = {
    subuh: 5 * 60 + 56,    // 05:56
    syuruk: 7 * 60 + 12,   // 07:12
    zohor: 13 * 60 + 16,   // 13:16
    asar: 16 * 60 + 36,    // 16:36
    maghrib: 19 * 60 + 19, // 19:19
    isyak: 20 * 60 + 31    // 20:31
  };

  // Keadaan lokasi solat segar (sentiasa bermula dengan lalai kad SGR01 · Shah Alam, MY GMT+8)
  const prayerCtx = {
    isMalaysia: true,
    zone: 'SGR01',
    city: 'Shah Alam',
    timezone: 'Asia/Kuala_Lumpur',
    lat: 3.0738,
    lon: 101.5183,
    times: Object.assign({}, FALLBACK_SHAH_ALAM_PRAYER),
    source: 'default',
    lastFetchedDateKey: ''
  };

  function toRadians(deg) {
    return (deg * Math.PI) / 180;
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function isCoordInMalaysia(lat, lon) {
    const inPeninsula = lat >= 1.15 && lat <= 6.85 && lon >= 99.55 && lon <= 104.65;
    const inEastMalaysia = lat >= 0.85 && lat <= 7.55 && lon >= 109.50 && lon <= 119.35;
    return inPeninsula || inEastMalaysia;
  }

  function mapMalaysiaZone(lat, lon, cityHint, regionHint) {
    const textHint = `${cityHint || ''} ${regionHint || ''}`.toLowerCase().trim();
    if (textHint) {
      for (let i = 0; i < JAKIM_ZONES.length; i++) {
        const z = JAKIM_ZONES[i];
        if (z.keys.some((k) => textHint.includes(k))) {
          return { zone: z.zone, city: z.name };
        }
      }
    }

    if (typeof lat === 'number' && typeof lon === 'number' && !Number.isNaN(lat) && !Number.isNaN(lon)) {
      let best = JAKIM_ZONES[0];
      let bestDist = Infinity;
      for (let i = 0; i < JAKIM_ZONES.length; i++) {
        const d = haversineKm(lat, lon, JAKIM_ZONES[i].lat, JAKIM_ZONES[i].lon);
        if (d < bestDist) {
          bestDist = d;
          best = JAKIM_ZONES[i];
        }
      }
      return { zone: best.zone, city: best.name };
    }

    return { zone: 'SGR01', city: 'Shah Alam' };
  }

  function parseHmToMins(str) {
    if (!str) return null;
    const m = String(str).match(/(\d{1,2}):(\d{2})/);
    if (!m) return null;
    return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
  }

  function resetPrayerToCardDefault() {
    prayerCtx.isMalaysia = true;
    prayerCtx.zone = 'SGR01';
    prayerCtx.city = 'Shah Alam';
    prayerCtx.timezone = 'Asia/Kuala_Lumpur';
    prayerCtx.lat = 3.0738;
    prayerCtx.lon = 101.5183;
    prayerCtx.times = Object.assign({}, FALLBACK_SHAH_ALAM_PRAYER);
    prayerCtx.source = 'default';
    fetchJakimPrayerTimes('SGR01', 'Shah Alam');
  }

  async function fetchJakimPrayerTimes(zone, cityName) {
    prayerCtx.isMalaysia = true;
    prayerCtx.zone = zone || 'SGR01';
    prayerCtx.city = cityName || 'Shah Alam';
    prayerCtx.timezone = 'Asia/Kuala_Lumpur';

    if (navigator.onLine === false) return;

    try {
      const url = `https://www.e-solat.gov.my/index.php?r=esolatApi/takwimsolat&period=today&zone=${encodeURIComponent(prayerCtx.zone)}`;
      const res = await fetch(url, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        const pt = data && Array.isArray(data.prayerTime) ? data.prayerTime[0] : null;
        if (pt) {
          const parsed = {
            subuh: parseHmToMins(pt.fajr),
            syuruk: parseHmToMins(pt.syuruk),
            zohor: parseHmToMins(pt.dhuhr),
            asar: parseHmToMins(pt.asr),
            maghrib: parseHmToMins(pt.maghrib),
            isyak: parseHmToMins(pt.isha)
          };
          if (parsed.subuh !== null && parsed.maghrib !== null && parsed.isyak !== null) {
            prayerCtx.times = parsed;
            prayerCtx.source = 'jakim';
            return;
          }
        }
      }
    } catch (_) {}

    // Sandaran API Aladhan (Kaedah JAKIM = 17) sekiranya CORS e-Solat disekat pelayar
    try {
      const zObj = JAKIM_ZONES.find((z) => z.zone === prayerCtx.zone) || JAKIM_ZONES[0];
      const fallbackUrl = `https://api.aladhan.com/v1/timings?latitude=${zObj.lat}&longitude=${zObj.lon}&method=17`;
      const res2 = await fetch(fallbackUrl, { cache: 'no-store' });
      if (res2.ok) {
        const json2 = await res2.json();
        const t = json2 && json2.data && json2.data.timings;
        if (t) {
          const parsed2 = {
            subuh: parseHmToMins(t.Fajr),
            syuruk: parseHmToMins(t.Sunrise),
            zohor: parseHmToMins(t.Dhuhr),
            asar: parseHmToMins(t.Asr),
            maghrib: parseHmToMins(t.Maghrib),
            isyak: parseHmToMins(t.Isha)
          };
          if (parsed2.subuh !== null && parsed2.maghrib !== null && parsed2.isyak !== null) {
            prayerCtx.times = parsed2;
            prayerCtx.source = 'aladhan-my';
          }
        }
      }
    } catch (_) {}
  }

  async function fetchOverseasPrayerTimes(lat, lon, cityLabel, tzHint) {
    prayerCtx.isMalaysia = false;
    prayerCtx.lat = lat;
    prayerCtx.lon = lon;
    prayerCtx.city = cityLabel || 'Local';
    prayerCtx.zone = '';
    if (tzHint) prayerCtx.timezone = tzHint;

    if (navigator.onLine === false) {
      resetPrayerToCardDefault();
      return;
    }

    try {
      const url = `https://api.aladhan.com/v1/timings?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&method=3`;
      const res = await fetch(url, { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        const t = json && json.data && json.data.timings;
        const metaTz = json && json.data && json.data.meta && json.data.meta.timezone;
        if (metaTz) prayerCtx.timezone = metaTz;
        if (t) {
          const parsed = {
            subuh: parseHmToMins(t.Fajr),
            syuruk: parseHmToMins(t.Sunrise),
            zohor: parseHmToMins(t.Dhuhr),
            asar: parseHmToMins(t.Asr),
            maghrib: parseHmToMins(t.Maghrib),
            isyak: parseHmToMins(t.Isha)
          };
          if (parsed.subuh !== null && parsed.maghrib !== null && parsed.isyak !== null) {
            prayerCtx.times = parsed;
            prayerCtx.source = 'aladhan-intl';
            return;
          }
        }
      }
    } catch (_) {
      resetPrayerToCardDefault();
    }
  }

  function applyCoordinatesFresh(lat, lon, cityHint, regionHint, countryCodeHint, tzHint) {
    const cc = (countryCodeHint || '').toUpperCase();
    const inMY = cc === 'MY' || (!cc && isCoordInMalaysia(lat, lon));

    if (inMY) {
      const mapped = mapMalaysiaZone(lat, lon, cityHint, regionHint);
      fetchJakimPrayerTimes(mapped.zone, mapped.city);
    } else {
      const browserTz = tzHint || (Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kuala_Lumpur');
      const label = cityHint || browserTz.split('/').pop().replace(/_/g, ' ');
      fetchOverseasPrayerTimes(lat, lon, label, browserTz);
    }
  }

  async function detectViaSilentIp() {
    if (navigator.onLine === false) {
      resetPrayerToCardDefault();
      return;
    }
    try {
      const res = await fetch('https://ipwho.is/', { cache: 'no-store' });
      if (!res.ok) throw new Error('IP lookup failed');
      const ip = await res.json();
      if (!ip || ip.success === false) throw new Error('IP unsuccessful');

      const lat = typeof ip.latitude === 'number' ? ip.latitude : parseFloat(ip.latitude);
      const lon = typeof ip.longitude === 'number' ? ip.longitude : parseFloat(ip.longitude);
      const tz = (ip.timezone && ip.timezone.id) ? ip.timezone.id : '';

      if (Number.isNaN(lat) || Number.isNaN(lon)) {
        resetPrayerToCardDefault();
        return;
      }

      applyCoordinatesFresh(lat, lon, ip.city, ip.region, ip.country_code, tz);
    } catch (_) {
      resetPrayerToCardDefault();
    }
  }

  function requestLiveGpsCoords(onDone) {
    if (!navigator.geolocation || typeof navigator.geolocation.getCurrentPosition !== 'function') {
      resetPrayerToCardDefault();
      if (typeof onDone === 'function') onDone();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos && pos.coords ? pos.coords.latitude : NaN;
        const lon = pos && pos.coords ? pos.coords.longitude : NaN;
        if (!Number.isNaN(lat) && !Number.isNaN(lon)) {
          applyCoordinatesFresh(lat, lon, '', '', '', '');
        } else {
          resetPrayerToCardDefault();
        }
        if (typeof onDone === 'function') onDone();
      },
      () => {
        // Jika pengguna menolak GPS atau ralat, kekal tenang pada Shah Alam (SGR01, MY GMT+8)
        resetPrayerToCardDefault();
        if (typeof onDone === 'function') onDone();
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 0 }
    );
  }

  async function initFreshLocationOnLoad() {
    if (navigator.onLine === false) {
      resetPrayerToCardDefault();
      return;
    }

    try {
      if (navigator.permissions && typeof navigator.permissions.query === 'function') {
        const perm = await navigator.permissions.query({ name: 'geolocation' });
        if (perm && perm.state === 'granted') {
          requestLiveGpsCoords();
          return;
        }
        if (perm && perm.state === 'denied') {
          resetPrayerToCardDefault();
          return;
        }
      }
    } catch (_) {}

    // Jika kebenaran GPS belum diberikan, panggil https://ipwho.is/ secara senyap tanpa pop-up
    detectViaSilentIp();
  }

  const refreshGpsBtn = document.getElementById('refreshGpsBtn');
  if (refreshGpsBtn) {
    refreshGpsBtn.addEventListener('click', () => {
      refreshGpsBtn.classList.add('is-locating');
      requestLiveGpsCoords(() => {
        refreshGpsBtn.classList.remove('is-locating');
      });
    });
  }

  initFreshLocationOnLoad();

  // Formatter Masa MY GMT+8 (untuk Waktu Pejabat) & Zon Tempatan Pelawat (untuk Waktu Solat & Hijrah)
  const mytClockFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kuala_Lumpur',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  const formatterCache = new Map();
  function getTzClockFormatter(tz) {
    const key = tz || 'Asia/Kuala_Lumpur';
    if (formatterCache.has(key)) return formatterCache.get(key);
    try {
      const fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: key,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      formatterCache.set(key, fmt);
      return fmt;
    } catch (_) {
      return mytClockFormatter;
    }
  }

  const hijriFormatterCache = new Map();
  function getTzHijriFormatter(tz) {
    const key = tz || 'Asia/Kuala_Lumpur';
    if (hijriFormatterCache.has(key)) return hijriFormatterCache.get(key);
    try {
      const fmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
        timeZone: key,
        day: 'numeric',
        month: 'numeric',
        year: 'numeric'
      });
      hijriFormatterCache.set(key, fmt);
      return fmt;
    } catch (_) {
      const fallback = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
        timeZone: 'Asia/Kuala_Lumpur',
        day: 'numeric',
        month: 'numeric',
        year: 'numeric'
      });
      hijriFormatterCache.set(key, fallback);
      return fallback;
    }
  }

  function getPartsMap(formatter, dateObj) {
    const map = {};
    formatter.formatToParts(dateObj).forEach((p) => { map[p.type] = p.value; });
    return map;
  }

  function getHijriDateObj(nowDate, tz, advanceByOneDay) {
    const targetDate = advanceByOneDay ? new Date(nowDate.getTime() + 86400000) : nowDate;
    const hMap = getPartsMap(getTzHijriFormatter(tz), targetDate);
    return {
      day: Math.max(1, Math.min(30, parseInt(hMap.day || '1', 10))),
      month: Math.max(1, Math.min(12, parseInt(hMap.month || '1', 10))),
      year: (hMap.year || '').replace(/\D/g, '')
    };
  }

  // 6. Automasi 10 Fasa Waktu Solat & Solat Sunat (Takwim Selangor / JAKIM — BM & EN)
  function computePrayerPhase(localMins, weekdayShort, hijri, times, isEnglish) {
    const subuh = times.subuh;
    const syuruk = times.syuruk;
    const zohor = times.zohor;
    const asar = times.asar;
    const maghrib = times.maghrib;
    const isyak = times.isyak;

    const imsak = subuh - 10;
    const nightDuration = (subuh + 1440 - maghrib) % 1440 || 600;
    const lastThirdStart = subuh - Math.round(nightDuration / 3);
    const syurukEnd = syuruk + 25;
    const istiwaStart = zohor - 3;

    const isFriday = weekdayShort === 'Fri';
    const isEidDay = (hijri.month === 10 && hijri.day === 1) || (hijri.month === 12 && hijri.day === 10);
    const isRamadan = hijri.month === 9;

    const isLastThird = lastThirdStart >= 0
      ? (localMins >= lastThirdStart && localMins < imsak)
      : (localMins >= (lastThirdStart + 1440) || localMins < imsak);

    // 1) 1/3 Malam Akhir
    if (isLastThird) {
      return isEnglish
        ? 'Last Third of Night: Qiyamullail (Tahajjud, Tawbah, Hajah, Tasbih, Witr) & Suhoor'
        : 'Qiyamullail (Tahajjud, Taubat, Hajat, Tasbih, Witir) & Sahur';
    }
    // 2) Imsak (Subuh - 10 minit hingga Subuh)
    if (localMins >= imsak && localMins < subuh) {
      return isEnglish ? 'Imsak · Qiyamullail' : 'Waktu Imsak · Qiyamullail';
    }
    // 3) Subuh hingga Syuruk
    if (localMins >= subuh && localMins < syuruk) {
      return isEnglish
        ? 'Fajr (Sunnah Fajr) · Voluntary Prayers Prohibited After Fajr'
        : 'Waktu Subuh (Sunat Fajar) · Haram Solat Sunat Mutlak Selepas Subuh';
    }
    // 4) Syuruk hingga Syuruk + 25 minit
    if (localMins >= syuruk && localMins < syurukEnd) {
      return isEnglish
        ? 'Sunrise (Shuruq) · Voluntary Prayers Prohibited (Selangor Calendar)'
        : 'Waktu Syuruk · Haram Solat Sunat Mutlak (Takwim Selangor)';
    }
    // 5) Syuruk + 25 minit hingga Zohor - 3 minit
    if (localMins >= syurukEnd && localMins < istiwaStart) {
      const base = isEnglish ? 'Ishraq & Duha' : 'Waktu Isyraq & Dhuha';
      if (isEidDay) {
        return isEnglish ? `${base} · Eid Prayer` : `${base} · Solat Sunat Hari Raya`;
      }
      return base;
    }
    // 6) Zohor - 3 minit hingga Zohor
    if (localMins >= istiwaStart && localMins < zohor) {
      if (isFriday) {
        return isEnglish ? 'Ishraq & Duha' : 'Waktu Isyraq & Dhuha';
      }
      return isEnglish
        ? "Istiwa' Zenith (Voluntary Prayers Prohibited except Friday)"
        : "Waktu Istiwa' (Haram Solat Sunat kecuali Hari Jumaat)";
    }
    // 7) Zohor hingga Asar
    if (localMins >= zohor && localMins < asar) {
      if (isFriday) {
        return isEnglish
          ? "Jumu'ah Friday Prayer (Pre & Post-Jumu'ah Sunnah)"
          : 'Waktu Solat Jumaat (Sunat Sebelum & Selepas Jumaat)';
      }
      return isEnglish
        ? "Dhuhr (Qabliyah & Ba'diyah Rawatib)"
        : "Waktu Zohor (Rawatib Qabliyah & Ba'diyah)";
    }
    // 8) Asar hingga Maghrib
    if (localMins >= asar && localMins < maghrib) {
      return isEnglish
        ? 'Asr (Qabliyah Rawatib) · Voluntary Prayers Prohibited After Asr'
        : 'Waktu Asar (Rawatib Qabliyah) · Haram Solat Sunat Mutlak Selepas Asar';
    }
    // 9) Maghrib hingga Isyak
    if (localMins >= maghrib && localMins < isyak) {
      return isEnglish
        ? "Maghrib (Iftar, Ba'diyah Rawatib & Awwabin) · New Hijri Date"
        : "Waktu Maghrib (Iftar, Rawatib Ba'diyah & Sunat Awwabin) · Tarikh Hijrah Baharu";
    }
    // 10) Isyak hingga 1/3 Malam Akhir
    const ishaBase = isEnglish
      ? "Isha (Ba'diyah Rawatib & Witr)"
      : "Waktu Isyak (Rawatib Ba'diyah & Witir)";
    if (isRamadan) {
      return isEnglish ? `${ishaBase} · Tarawih Prayer` : `${ishaBase} · Solat Sunat Tarawih`;
    }
    return ishaBase;
  }

  // 7. Logik Status Puasa Lengkap (7 Tahap Keutamaan Rasmi BM & EN)
  function computeFastingStatus(hijri, effectiveWeekday, isEnglish) {
    const m = hijri.month;
    const d = hijri.day;

    // Keutamaan 1: Haram Puasa / Forbidden to Fast
    if (m === 10 && d === 1) {
      return {
        forbidden: true,
        text: isEnglish ? 'Forbidden to Fast (Eid al-Fitr)' : 'Haram Puasa (Hari Raya Aidilfitri)'
      };
    }
    if (m === 12 && d === 10) {
      return {
        forbidden: true,
        text: isEnglish ? 'Forbidden to Fast (Eid al-Adha)' : 'Haram Puasa (Hari Raya Aidiladha)'
      };
    }
    if (m === 12 && d >= 11 && d <= 13) {
      return {
        forbidden: true,
        text: isEnglish ? 'Forbidden to Fast (Days of Tashriq)' : 'Haram Puasa (Hari Tasyrik)'
      };
    }
    if (m === 8 && d === 30) {
      return {
        forbidden: true,
        text: isEnglish ? 'Forbidden to Fast (Day of Doubt)' : 'Haram Puasa (Hari Syak)'
      };
    }

    // Keutamaan 2: Puasa Wajib / Obligatory Fast (1–30 Ramadan)
    if (m === 9) {
      return {
        forbidden: false,
        text: isEnglish ? 'Obligatory Fast (Month of Ramadan)' : 'Puasa Wajib (Bulan Ramadan)'
      };
    }

    // Keutamaan 3: Puasa Sunat Tahunan / Annual Sunnah Fast
    if (m === 12 && d === 9) {
      return {
        forbidden: false,
        text: isEnglish ? 'Annual Sunnah Fast: Day of Arafah' : 'Puasa Sunat Tahunan: Hari Arafah'
      };
    }
    if (m === 1 && d === 9) {
      return {
        forbidden: false,
        text: isEnglish ? "Annual Sunnah Fast: Tasu'a (9 Muharram)" : "Puasa Sunat Tahunan: Tasu'a (9 Muharam)"
      };
    }
    if (m === 1 && d === 10) {
      return {
        forbidden: false,
        text: isEnglish ? 'Annual Sunnah Fast: Ashura (10 Muharram)' : "Puasa Sunat Tahunan: 'Asyura (10 Muharam)"
      };
    }
    if (m === 10 && d >= 2 && d <= 7) {
      return {
        forbidden: false,
        text: isEnglish ? 'Annual Sunnah Fast: Six Days of Shawwal' : 'Puasa Sunat Tahunan: Puasa Enam Syawal'
      };
    }
    if (m === 8 && d === 15) {
      return {
        forbidden: false,
        text: isEnglish ? 'Annual Sunnah Fast: Mid-Shaban' : 'Puasa Sunat Tahunan: Nisfu Syaaban'
      };
    }
    if (m === 12 && d >= 1 && d <= 8) {
      return {
        forbidden: false,
        text: isEnglish ? 'Annual Sunnah Fast: 1–8 Dhu al-Hijjah' : 'Puasa Sunat Tahunan: Awal Zulhijjah'
      };
    }

    // Keutamaan 4: Puasa Sunat Bulanan (Ayyamul Bidh 13, 14, 15) & Mingguan (Isnin & Khamis)
    const isAyyamulBidh = d === 13 || d === 14 || d === 15;
    const isMon = effectiveWeekday === 'Mon';
    const isThu = effectiveWeekday === 'Thu';
    if (isAyyamulBidh && (isMon || isThu)) {
      const dayLbl = isEnglish ? (isMon ? 'Monday' : 'Thursday') : (isMon ? 'Isnin' : 'Khamis');
      return {
        forbidden: false,
        text: isEnglish
          ? `Sunnah Fast: Ayyamul Bidh & ${dayLbl}`
          : `Puasa Sunat Ayyamul Bidh & ${dayLbl}`
      };
    }
    if (isAyyamulBidh) {
      return {
        forbidden: false,
        text: isEnglish
          ? 'Monthly Sunnah Fast: Ayyamul Bidh'
          : 'Puasa Sunat Bulanan: Ayyamul Bidh'
      };
    }
    if (isMon || isThu) {
      const dayLbl = isEnglish ? (isMon ? 'Monday' : 'Thursday') : (isMon ? 'Isnin' : 'Khamis');
      return {
        forbidden: false,
        text: isEnglish
          ? `Weekly Sunnah Fast: ${dayLbl}`
          : `Puasa Sunat Mingguan: Hari ${dayLbl}`
      };
    }

    // Keutamaan 5: Makruh Puasa (Jumaat sahaja atau Sabtu sahaja)
    if (effectiveWeekday === 'Fri') {
      return {
        forbidden: false,
        text: isEnglish ? 'Makruh to Fast (Friday Alone)' : 'Makruh Puasa (Hari Jumaat Sahaja)'
      };
    }
    if (effectiveWeekday === 'Sat') {
      return {
        forbidden: false,
        text: isEnglish ? 'Makruh to Fast (Saturday Alone)' : 'Makruh Puasa (Hari Sabtu Sahaja)'
      };
    }

    // Keutamaan 6: Bulan Mulia (Rejab, Syaaban, Zulkaedah, Zulhijjah, Muharam)
    const sacredMonths = {
      1: { bm: 'Bulan Muharam', en: 'Month of Muharram' },
      7: { bm: 'Bulan Rejab', en: 'Month of Rajab' },
      8: { bm: 'Bulan Syaaban', en: 'Month of Shaban' },
      11: { bm: 'Bulan Zulkaedah', en: 'Month of Dhu al-Qadah' },
      12: { bm: 'Bulan Zulhijjah', en: 'Month of Dhu al-Hijjah' }
    };
    if (sacredMonths[m]) {
      return {
        forbidden: false,
        text: isEnglish ? sacredMonths[m].en : sacredMonths[m].bm
      };
    }

    // Keutamaan 7: Hari Biasa
    return {
      forbidden: false,
      text: isEnglish ? 'General Sunnah Fast' : 'Puasa Sunat Umum'
    };
  }

  // Enjin Jam Berdigit Lancar 60–120fps (.clock-digit-roll 150ms pada digit berubah, .00 tanpa animasi)
  function ensureClockStructure(targetEl) {
    if (targetEl._clockNodes) return targetEl._clockNodes;
    targetEl.textContent = '';

    const prefixSpan = document.createElement('span');
    prefixSpan.className = 'i18n-text';

    const sepPrefix = document.createTextNode(' · ');
    const digitSpans = [];
    for (let i = 0; i < 6; i++) {
      const sp = document.createElement('span');
      sp.className = 'clock-digit';
      sp.textContent = '0';
      digitSpans.push(sp);
    }

    const colon1 = document.createTextNode(':');
    const colon2 = document.createTextNode(':');
    const dotMs = document.createTextNode('.');
    const msSpan = document.createElement('span');
    msSpan.className = 'clock-ms';
    msSpan.textContent = '00';
    const tzSpan = document.createTextNode(' MY GMT+8');

    targetEl.appendChild(prefixSpan);
    targetEl.appendChild(sepPrefix);
    targetEl.appendChild(digitSpans[0]);
    targetEl.appendChild(digitSpans[1]);
    targetEl.appendChild(colon1);
    targetEl.appendChild(digitSpans[2]);
    targetEl.appendChild(digitSpans[3]);
    targetEl.appendChild(colon2);
    targetEl.appendChild(digitSpans[4]);
    targetEl.appendChild(digitSpans[5]);
    targetEl.appendChild(dotMs);
    targetEl.appendChild(msSpan);
    targetEl.appendChild(tzSpan);

    const nodes = { prefixSpan, digitSpans, msSpan, lastDigits: '' };
    targetEl._clockNodes = nodes;
    return nodes;
  }

  function renderSmoothClockInto(targetEl, prefixText, hmsSixDigits, msTwoDigits) {
    const nodes = ensureClockStructure(targetEl);
    if (nodes.prefixSpan.textContent !== prefixText) {
      nodes.prefixSpan.textContent = prefixText;
    }

    if (nodes.lastDigits !== hmsSixDigits) {
      const prev = nodes.lastDigits;
      nodes.lastDigits = hmsSixDigits;
      const reduced = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

      for (let i = 0; i < 6; i++) {
        const ch = hmsSixDigits.charAt(i) || '0';
        const sp = nodes.digitSpans[i];
        if (sp.textContent !== ch) {
          sp.textContent = ch;
          if (prev && !reduced) {
            sp.classList.remove('clock-digit-roll');
            void sp.offsetWidth;
            sp.classList.add('clock-digit-roll');
            clearTimeout(sp._rollTimer);
            sp._rollTimer = setTimeout(() => {
              sp.classList.remove('clock-digit-roll');
            }, 155);
          }
        }
      }
    }

    if (nodes.msSpan.textContent !== msTwoDigits) {
      nodes.msSpan.textContent = msTwoDigits;
    }
  }

  let lastSecEpoch = -1;
  let cachedMytMap = {};
  let cachedLocalMap = {};
  let lastDisclaimerKey = '';

  function updateClockAndStatus() {
    const now = new Date();
    const secEpoch = Math.floor(now.getTime() / 1000);
    if (secEpoch !== lastSecEpoch) {
      lastSecEpoch = secEpoch;
      cachedMytMap = getPartsMap(mytClockFormatter, now);
      cachedLocalMap = prayerCtx.isMalaysia
        ? cachedMytMap
        : getPartsMap(getTzClockFormatter(prayerCtx.timezone), now);
    }

    const map = cachedMytMap;
    const weekday = map.weekday || '';
    const yyyyMmDd = `${map.year}-${map.month}-${map.day}`;
    const mmDd = `${map.month}-${map.day}`;
    const hour = parseInt(map.hour || '0', 10);
    const minute = parseInt(map.minute || '0', 10);
    const totalMins = hour * 60 + minute;
    const msTwoDigits = String(Math.floor(now.getMilliseconds() / 10)).padStart(2, '0');
    const hmsSixDigits = `${map.hour || '00'}${map.minute || '00'}${map.second || '00'}`;

    // Muat semula jadual waktu solat harian secara automatik apabila melintasi tengah malam
    const localDateKey = `${cachedLocalMap.year}-${cachedLocalMap.month}-${cachedLocalMap.day}`;
    if (prayerCtx.lastFetchedDateKey && prayerCtx.lastFetchedDateKey !== localDateKey) {
      prayerCtx.lastFetchedDateKey = localDateKey;
      if (prayerCtx.isMalaysia) {
        fetchJakimPrayerTimes(prayerCtx.zone, prayerCtx.city);
      } else {
        fetchOverseasPrayerTimes(prayerCtx.lat, prayerCtx.lon, prayerCtx.city, prayerCtx.timezone);
      }
    } else if (!prayerCtx.lastFetchedDateKey) {
      prayerCtx.lastFetchedDateKey = localDateKey;
    }

    const isWeekend = weekday === 'Sat' || weekday === 'Sun';
    const isPublicHoliday = !isWeekend && (FIXED_MM_DD.has(mmDd) || VARIABLE_YYYY_MM_DD.has(yyyyMmDd));
    const isWorkingDay = !isWeekend && !isPublicHoliday;

    let officeState = 'after'; // 'office' | 'lunch' | 'after'
    let isBlinking = false;
    let hasRedGlow = false;

    if (isWorkingDay) {
      if (totalMins >= 8 * 60 && totalMins < 13 * 60) {
        officeState = 'office';
        isBlinking = totalMins >= 12 * 60 + 30; // 12:30–12:59 bullet hijau berkelip
      } else if (totalMins >= 13 * 60 && totalMins < 14 * 60) {
        officeState = 'lunch';
        isBlinking = totalMins >= 13 * 60 + 30; // 13:30–13:59 bullet kuning berkelip
      } else if (totalMins >= 14 * 60 && totalMins < 17 * 60) {
        officeState = 'office';
        isBlinking = totalMins >= 16 * 60 + 30; // 16:30–16:59 bullet hijau berkelip
      } else {
        officeState = 'after';
        isBlinking = totalMins >= 7 * 60 + 30 && totalMins < 8 * 60; // 07:30–07:59 bullet merah berkelip
        hasRedGlow =
          (totalMins >= 6 * 60 && totalMins < 8 * 60) ||
          (totalMins >= 17 * 60 && totalMins < 19 * 60);
      }
    }

    const isEnglish =
      (document.documentElement.lang || '').toLowerCase().startsWith('en') ||
      document.body.dataset.lang === 'en' ||
      Boolean(document.querySelector('[data-lang="en"].active, [aria-pressed="true"][data-lang="en"]'));

    // 1. Kemas kini teks & digit bergolek pada pill status utama (Waktu Pejabat MY GMT+8)
    let prefixText = '';
    if (isWeekend) {
      prefixText = isEnglish ? 'Weekend' : 'Hujung Minggu';
    } else if (isPublicHoliday) {
      prefixText = isEnglish ? 'Public Holiday' : 'Cuti Umum';
    } else if (officeState === 'office') {
      prefixText = isEnglish ? 'Office Hours' : 'Waktu Pejabat';
    } else if (officeState === 'lunch') {
      prefixText = isEnglish ? 'Lunch Break' : 'Waktu Rehat';
    } else {
      prefixText = isEnglish ? 'After Hours' : 'Luar Waktu Pejabat';
    }

    const textTargets = pill.querySelectorAll('.btn-layer:not(.is-ghost), #availabilityText');
    if (textTargets.length > 0) {
      textTargets.forEach((el) => renderSmoothClockInto(el, prefixText, hmsSixDigits, msTwoDigits));
    } else {
      const span = Array.from(pill.querySelectorAll('span')).find(
        (s) => s.id !== 'availabilityDot' && !s.classList.contains('is-ghost')
      );
      if (span) renderSmoothClockInto(span, prefixText, hmsSixDigits, msTwoDigits);
    }

    // 2. Kira Masa Tempatan Pelawat & Pertukaran Tarikh Hijrah pada Waktu Maghrib
    const localHour = parseInt(cachedLocalMap.hour || '0', 10);
    const localMin = parseInt(cachedLocalMap.minute || '0', 10);
    const localMins = localHour * 60 + localMin;
    const localWeekday = cachedLocalMap.weekday || weekday;
    const isAfterMaghrib = localMins >= prayerCtx.times.maghrib;

    const hijri = getHijriDateObj(now, prayerCtx.timezone, isAfterMaghrib);
    const hijriMonthName = isEnglish
      ? (hijriEnMonths[hijri.month - 1] || '')
      : (hijriBmMonths[hijri.month - 1] || '');
    const hijriStr = `${hijri.day} ${hijriMonthName} ${hijri.year}H`;

    // Tarikh Masihi bertukar tepat 00:00:00.00
    const dayName = isEnglish ? (enDays[weekday] || weekday) : (bmDays[weekday] || weekday);
    const dayNum = parseInt(map.day || '1', 10);
    const monthIdx = Math.max(0, Math.min(11, parseInt(map.month || '1', 10) - 1));
    const gregorianStr = isEnglish
      ? `${dayName}, ${dayNum} ${enMonths[monthIdx]} ${map.year}`
      : `${dayName}, ${dayNum} ${bmMonths[monthIdx]} ${map.year}`;

    const dualDateEl = document.getElementById('dualCalendarDate');
    if (dualDateEl) {
      animateTimeChange(dualDateEl, `${gregorianStr} · ${hijriStr}`, false);
    }
    const gregorianOnlyEl = document.getElementById('gregorianDate');
    if (gregorianOnlyEl) {
      animateTimeChange(gregorianOnlyEl, gregorianStr, false);
    }
    const hijriOnlyEl = document.getElementById('hijriDate');
    if (hijriOnlyEl) {
      animateTimeChange(hijriOnlyEl, hijriStr, false);
    }

    // 3. Paparan Lokasi Solat Semasa (cth: SGR01 · Shah Alam atau Bandar Luar Negara)
    const locEl =
      document.getElementById('prayerLocationText') ||
      document.getElementById('prayerLocation') ||
      document.getElementById('locationLabel');
    if (locEl) {
      const locText = prayerCtx.isMalaysia
        ? `${prayerCtx.zone} · ${prayerCtx.city}`
        : `${prayerCtx.city}`;
      animateTimeChange(locEl, locText, false);
    }

    // 4. Kemas kini 10 Fasa Waktu Solat & Solat Sunat
    const prayerPhaseEl =
      document.getElementById('prayerPhaseText') ||
      document.getElementById('prayerStatusText') ||
      document.getElementById('prayerStatus');
    if (prayerPhaseEl) {
      const phaseStr = computePrayerPhase(localMins, localWeekday, hijri, prayerCtx.times, isEnglish);
      animateTimeChange(prayerPhaseEl, phaseStr, false);
    }

    // 5. Kemas kini 7 Tahap Status Puasa (hari Islam berganjak selepas Maghrib)
    const fastingEl =
      document.getElementById('fastingStatusText') ||
      document.getElementById('fastingStatus') ||
      document.getElementById('puasaStatus');
    if (fastingEl) {
      const wdIdx = weekdayOrder.indexOf(localWeekday);
      const effectiveWeekday = (isAfterMaghrib && wdIdx >= 0)
        ? weekdayOrder[(wdIdx + 1) % 7]
        : localWeekday;
      const fastObj = computeFastingStatus(hijri, effectiveWeekday, isEnglish);
      fastingEl.classList.toggle('is-fasting-forbidden', Boolean(fastObj.forbidden));
      animateTimeChange(fastingEl, fastObj.text, false);
    }

    // 6. Kemas kini teks Penafian Rasmi (BM & British English)
    const disclaimerEl = document.getElementById('officeHoursDisclaimer');
    if (disclaimerEl) {
      const langKey = isEnglish ? 'en' : 'bm';
      if (lastDisclaimerKey !== langKey) {
        lastDisclaimerKey = langKey;
        disclaimerEl.innerHTML = isEnglish
          ? '<span class="disclaimer-label i18n-text">Official Disclaimer:</span> <span class="i18n-text">Office hours, recess, and after-hours indicators are for general guidance only and remain subject to flexible academic working arrangements, excluding annual leave, medical leave, or ad-hoc public holidays.</span>'
          : '<span class="disclaimer-label i18n-text">Penafian Rasmi:</span> <span class="i18n-text">Petunjuk waktu pejabat, waktu rehat, dan luar waktu pejabat hanya sebagai rujukan am semata-mata dan tertakluk pada jadual waktu kerja anjal akademik, serta tidak termasuk cuti rehat, cuti sakit, atau cuti peristiwa yang diisytiharkan.</span>';
      }
    }

    // 7. Selaraskan notis hak cipta Mod Imbasan
    const scanCopy = document.getElementById('scanCopyrightNotice');
    const mainCopy =
      document.querySelector('#copyrightNotice [data-lang]:not(.is-ghost)') ||
      document.getElementById('copyrightNotice');
    if (scanCopy && mainCopy) {
      const nextScanCopy = (mainCopy.textContent || '').trim();
      if (scanCopy.textContent !== nextScanCopy) {
        scanCopy.textContent = nextScanCopy;
      }
    }

    // 8. Selaraskan warna bullet, glow bar 4 warna stabil, dan label 'Penafian Rasmi:'
    [pill, dot, ...document.querySelectorAll('.disclaimer-label')].filter(Boolean).forEach((el) => {
      el.classList.toggle('is-office-hours', officeState === 'office');
      el.classList.toggle('is-lunch-break', officeState === 'lunch');
      el.classList.toggle('is-after-hours', officeState === 'after');
      el.classList.toggle('is-blinking', isBlinking);
      el.classList.toggle('has-red-glow', hasRedGlow);
    });
  }

  let clockRafId = null;
  function tickSmoothClock() {
    updateClockAndStatus();
    clockRafId = requestAnimationFrame(tickSmoothClock);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (clockRafId) cancelAnimationFrame(clockRafId);
      clockRafId = null;
    } else if (!clockRafId) {
      clockRafId = requestAnimationFrame(tickSmoothClock);
    }
  });

  clockRafId = requestAnimationFrame(tickSmoothClock);
}

/* ============================================================================
   EDIT CUTI UMUM (PERSEKUTUAN & SELANGOR) DI SINI SETIAP TAHUN ('YYYY-MM-DD')
   ============================================================================ */
startLiveMytSchedule([
  // 2027
  '2027-01-21',                             // Thaipusam
  '2027-02-06', '2027-02-07', '2027-02-08', // Tahun Baru Cina & Cuti Ganti
  '2027-02-24',                             // Nuzul Al-Quran
  '2027-03-10', '2027-03-11',               // Hari Raya Aidilfitri
  '2027-05-17',                             // Hari Raya Aidiladha
  '2027-05-20',                             // Hari Wesak
  '2027-06-06', '2027-06-07',               // Awal Muharram & Hari Keputeraan YDP Agong
  '2027-08-15',                             // Maulidur Rasul
  '2027-10-28'                              // Deepavali
]);
