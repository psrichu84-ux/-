/**
 * ============================================================================
 * แอปพลิเคชันเว็บไซต์ "ลอก้อ" + ระบบจัดการแอดมินแบบไม่ต้องพึ่งโค้ด
 * ============================================================================
 */

(function () {
  "use strict";

  const ICONS = {
    book: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 7.5C5 6.4 5.9 5.5 7 5.5H13.5C15 5.5 16 6.7 16 8.2V25.5C16 24.4 14.9 23.5 13.5 23.5H7C5.9 23.5 5 22.6 5 21.5V7.5Z"/>
      <path d="M27 7.5C27 6.4 26.1 5.5 25 5.5H18.5C17 5.5 16 6.7 16 8.2V25.5C16 24.4 17.1 23.5 18.5 23.5H25C26.1 23.5 27 22.6 27 21.5V7.5Z"/>
      <path d="M8.5 10.5H12.5M8.5 14H12.5M19.5 10.5H23.5M19.5 14H23.5"/>
    </svg>`,
    temple: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M16 4L13.5 9.5H18.5L16 4Z"/>
      <path d="M9.5 13.5L16 9.5L22.5 13.5"/>
      <path d="M6.5 17.5L16 12.5L25.5 17.5"/>
      <path d="M9 17.5V26M13.5 17.5V26M18.5 17.5V26M23 17.5V26"/>
      <path d="M6 26H26"/>
    </svg>`,
    lotus: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M16 6C13.8 10.5 13 15 16 20.5C19 15 18.2 10.5 16 6Z"/>
      <path d="M16 20.5C11.5 18 8.5 14 8.5 9.5C11.5 11.5 14 15 16 20.5Z"/>
      <path d="M16 20.5C20.5 18 23.5 14 23.5 9.5C20.5 11.5 18 15 16 20.5Z"/>
      <path d="M16 21.5C10.5 21.5 6.5 19.5 4.5 15.5C6.5 20.8 10.5 24 16 24C21.5 24 25.5 20.8 27.5 15.5C25.5 19.5 21.5 21.5 16 21.5Z"/>
      <path d="M10 26.5H22"/>
    </svg>`,
    play: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="16" cy="16" r="10.5"/>
      <path d="M13.5 11.8L21 16L13.5 20.2V11.8Z" fill="currentColor" stroke="none"/>
    </svg>`,
    wave: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
      <path d="M6 14V18M10 10V22M14 6.5V25.5M18 11.5V20.5M22 8.5V23.5M26 13.5V18.5"/>
    </svg>`,
    doc: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9 5.5H19.5L24 10V26.5H9V5.5Z"/>
      <path d="M19 5.5V10.5H24"/>
      <path d="M12.5 14.5H20.5M12.5 18.5H20.5M12.5 22.5H17"/>
    </svg>`,
    music: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 22V8.5L24 6V19.5"/>
      <circle cx="9.5" cy="22.5" r="3"/>
      <circle cx="21.5" cy="20" r="3"/>
    </svg>`,
    spark: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M16 4.5L18.8 13.2L27.5 16L18.8 18.8L16 27.5L13.2 18.8L4.5 16L13.2 13.2L16 4.5Z"/>
    </svg>`,
  };

  let state = {
    siteConfig: JSON.parse(JSON.stringify(window.SITE_CONFIG || {})),
    menus: JSON.parse(JSON.stringify(window.MENU_ITEMS || [])),
  };

  let activeMenuId = null;
  let studioSelectedMenuId = null;
  let activeStudioTab = "hero";
  let saveToastTimer = null;

  // DOM References
  const siteHeader = document.getElementById("siteHeader");
  const navItemsEl = document.getElementById("navItems");
  const mobileNavDrawer = document.getElementById("mobileNavDrawer");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navHomeBtn = document.getElementById("navHomeBtn");
  const menuCardsGrid = document.getElementById("menuCardsGrid");

  const adminTriggerBtn = document.getElementById("adminTriggerBtn");
  const adminTriggerLabel = document.getElementById("adminTriggerLabel");

  // Menu Content Popup
  const glassModalBackdrop = document.getElementById("glassModalBackdrop");
  const modalIconBadge = document.getElementById("modalIconBadge");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalQuickSwitch = document.getElementById("modalQuickSwitch");
  const modalPrevBtn = document.getElementById("modalPrevBtn");
  const modalNextBtn = document.getElementById("modalNextBtn");
  const modalEditShortcutBtn = document.getElementById("modalEditShortcutBtn");

  // Search Popup
  const searchTrigger = document.getElementById("searchTrigger");
  const searchModalBackdrop = document.getElementById("searchModalBackdrop");
  const searchInput = document.getElementById("searchInput");
  const searchCloseBtn = document.getElementById("searchCloseBtn");
  const searchResultsList = document.getElementById("searchResultsList");

  // Admin Login Popup
  const adminLoginBackdrop = document.getElementById("adminLoginBackdrop");
  const adminLoginForm = document.getElementById("adminLoginForm");
  const loginUsername = document.getElementById("loginUsername");
  const loginPassword = document.getElementById("loginPassword");
  const loginErrorMsg = document.getElementById("loginErrorMsg");
  const loginCloseBtn = document.getElementById("loginCloseBtn");

  // Admin Studio Popup
  const adminStudioBackdrop = document.getElementById("adminStudioBackdrop");
  const studioCloseBtn = document.getElementById("studioCloseBtn");
  const adminLogoutBtn = document.getElementById("adminLogoutBtn");
  const studioSaveToast = document.getElementById("studioSaveToast");
  const paneHero = document.getElementById("paneHero");
  const paneMenus = document.getElementById("paneMenus");
  const paneCode = document.getElementById("paneCode");
  const paneAccount = document.getElementById("paneAccount");

  // Image Lightbox
  const imageLightboxBackdrop = document.getElementById("imageLightboxBackdrop");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");

  // --------------------------------------------------------------------------
  // Normalization & Persistence
  // --------------------------------------------------------------------------
  function normalizeMenu(m, index) {
    return {
      id: m.id || `slot-${index + 1}`,
      navLabel: m.navLabel !== undefined ? m.navLabel : "รอใส่ข้อมูล",
      cardTitle: m.cardTitle !== undefined ? m.cardTitle : "รอใส่ข้อมูล",
      cardSubtitle: m.cardSubtitle || "",
      icon: m.icon || "book",
      popupTag: m.popupTag || "",
      leadText: m.leadText || "",
      blocks: Array.isArray(m.blocks) ? m.blocks : [],
      images: Array.isArray(m.images) ? m.images : [],
      videos: Array.isArray(m.videos) ? m.videos : [],
      audios: Array.isArray(m.audios) ? m.audios : [],
    };
  }

  async function persistState(showToast = true) {
    const res = await window.LokoStorage.saveSiteState(state);
    renderSite();
    if (activeMenuId && glassModalBackdrop.classList.contains("is-open")) {
      const current = state.menus.find((m) => m.id === activeMenuId);
      if (current) populateModal(current);
    }
    if (showToast) {
      flashSaveToast(res.ok ? "บันทึกแล้ว" : "บันทึกไม่สำเร็จ (พื้นที่เต็ม)");
    }
  }

  function flashSaveToast(text) {
    studioSaveToast.textContent = text;
    studioSaveToast.hidden = false;
    clearTimeout(saveToastTimer);
    saveToastTimer = setTimeout(() => {
      studioSaveToast.hidden = true;
    }, 2000);
  }

  // --------------------------------------------------------------------------
  // Render Main Website
  // --------------------------------------------------------------------------
  function applySiteConfig() {
    const cfg = state.siteConfig || {};
    const brandName = (cfg.brandName || "ลอก้อ").trim();
    const heroTitle = (cfg.heroTitle || "ลอก้อ").trim();
    const heroSubtitle = (cfg.heroSubtitle || "").trim();
    const heroQuote = (cfg.heroQuote || "").trim();
    const footerText = (cfg.footerText || "").trim();

    document.title = heroTitle || brandName;
    document.getElementById("brandName").textContent = brandName;
    document.getElementById("heroTitle").textContent = heroTitle;
    document.getElementById("homeLabelText").textContent = (cfg.homeLabel || "หน้าหลัก").trim();
    document.getElementById("heroBgImage").src = cfg.heroImage || "assets/hero-drum.jpg";

    const subEl = document.getElementById("heroSubtitle");
    subEl.textContent = heroSubtitle;
    subEl.hidden = !heroSubtitle;

    const quoteWrap = document.getElementById("heroQuote");
    document.getElementById("heroQuoteText").textContent = heroQuote;
    quoteWrap.hidden = !heroQuote;

    document.getElementById("heroBottomFlourish").hidden = !heroSubtitle && !heroQuote;

    const footerEl = document.getElementById("siteFooter");
    document.getElementById("footerText").textContent = footerText;
    footerEl.hidden = !footerText;
  }

  function hasAnyUserContent(menu) {
    const hasLead = Boolean((menu.leadText || "").trim());
    const hasBlocks = (menu.blocks || []).some((b) => (b.heading || "").trim() || (b.body || "").trim());
    const hasImages = (menu.images || []).some((img) => (img.url || "").trim());
    const hasVideos = (menu.videos || []).some((vid) => (vid.url || "").trim());
    const hasAudios = (menu.audios || []).some((aud) => (aud.url || "").trim());
    return hasLead || hasBlocks || hasImages || hasVideos || hasAudios;
  }

  function renderNavigation() {
    navItemsEl.innerHTML = "";
    mobileNavDrawer.innerHTML = "";

    state.menus.forEach((menu, index) => {
      const label = (menu.navLabel || "").trim() || `ช่อง ${index + 1}`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-pill" + (activeMenuId === menu.id ? " is-selected" : "");
      btn.textContent = label;
      btn.addEventListener("click", () => openMenuModal(menu.id));
      navItemsEl.appendChild(btn);

      const mBtn = document.createElement("button");
      mBtn.type = "button";
      mBtn.className = "nav-pill" + (activeMenuId === menu.id ? " is-selected" : "");
      mBtn.textContent = label;
      mBtn.addEventListener("click", () => {
        mobileNavDrawer.classList.remove("open");
        openMenuModal(menu.id);
      });
      mobileNavDrawer.appendChild(mBtn);
    });

    navHomeBtn.classList.toggle("active", !activeMenuId);
  }

  function renderCards() {
    menuCardsGrid.innerHTML = "";
    const cols = Math.min(Math.max(state.menus.length, 1), 6);
    menuCardsGrid.style.gridTemplateColumns = window.innerWidth > 1120 ? `repeat(${cols}, minmax(0, 1fr))` : "";

    state.menus.forEach((menu) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "menu-card" + (hasAnyUserContent(menu) ? " has-content" : "");
      card.setAttribute("role", "listitem");
      card.addEventListener("click", () => openMenuModal(menu.id));

      const title = (menu.cardTitle || "").trim() || "รอใส่ข้อมูล";
      const sub = (menu.cardSubtitle || "").trim();

      card.innerHTML = `
        <span class="card-corner tl" aria-hidden="true"></span>
        <span class="card-corner tr" aria-hidden="true"></span>
        <span class="card-corner bl" aria-hidden="true"></span>
        <span class="card-corner br" aria-hidden="true"></span>
        <span class="menu-card-dot" title="มีข้อมูลแล้ว"></span>
        <div class="menu-card-icon" aria-hidden="true">${ICONS[menu.icon] || ICONS.book}</div>
        <h3 class="menu-card-title">${escapeHtml(title)}</h3>
        ${sub ? `<p class="menu-card-sub">${escapeHtml(sub)}</p>` : ""}
      `;
      menuCardsGrid.appendChild(card);
    });
  }

  function updateAdminBadge() {
    const loggedIn = window.LokoStorage.isAdminLoggedIn();
    adminTriggerBtn.classList.toggle("is-admin-active", loggedIn);
    adminTriggerLabel.textContent = loggedIn ? "จัดการเว็บ (แอดมิน)" : "แอดมิน";
  }

  function renderSite() {
    applySiteConfig();
    renderNavigation();
    renderCards();
    updateAdminBadge();
  }

  // --------------------------------------------------------------------------
  // Menu Content Popup (Liquid Glass)
  // --------------------------------------------------------------------------
  function openMenuModal(menuId) {
    const menu = state.menus.find((m) => m.id === menuId);
    if (!menu) return;

    activeMenuId = menuId;
    renderNavigation();
    populateModal(menu);

    glassModalBackdrop.classList.add("is-open");
    glassModalBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeMenuModal() {
    activeMenuId = null;
    glassModalBackdrop.classList.remove("is-open");
    glassModalBackdrop.setAttribute("aria-hidden", "true");
    syncBodyScrollLock();
    renderNavigation();
  }

  function populateModal(menu) {
    modalIconBadge.innerHTML = ICONS[menu.icon] || ICONS.book;

    const tag = (menu.popupTag || "").trim();
    modalTag.textContent = tag;
    modalTag.hidden = !tag;

    modalTitle.textContent = (menu.cardTitle || "").trim() || "รอใส่ข้อมูล";
    modalEditShortcutBtn.hidden = !window.LokoStorage.isAdminLoggedIn();

    renderModalQuickSwitch();
    modalBody.innerHTML = "";

    const hasContent = hasAnyUserContent(menu);
    if (!hasContent) {
      const emptyBox = document.createElement("div");
      emptyBox.className = "glass-empty-center";
      emptyBox.innerHTML = `
        <strong>รอใส่ข้อมูล</strong>
        <span>ช่องนี้ยังว่างอยู่ สามารถเข้าสู่ระบบแอดมินเพื่อเพิ่มข้อความ รูปภาพ หรือวิดีโอได้</span>
      `;
      if (window.LokoStorage.isAdminLoggedIn()) {
        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "glass-primary-btn";
        editBtn.textContent = "+ เพิ่มข้อมูล / รูป / วิดีโอในช่องนี้";
        editBtn.addEventListener("click", () => {
          closeMenuModal();
          openAdminStudio("menus", menu.id);
        });
        emptyBox.appendChild(editBtn);
      }
      modalBody.appendChild(emptyBox);
      return;
    }

    // 1. Lead text
    if ((menu.leadText || "").trim()) {
      const lead = document.createElement("p");
      lead.className = "modal-lead";
      lead.textContent = menu.leadText.trim();
      modalBody.appendChild(lead);
    }

    // 2. Text blocks
    (menu.blocks || []).forEach((block) => {
      if (!(block.heading || "").trim() && !(block.body || "").trim()) return;
      const card = document.createElement("div");
      card.className = "glass-content-block";
      if ((block.heading || "").trim()) {
        const h3 = document.createElement("h3");
        h3.textContent = block.heading.trim();
        card.appendChild(h3);
      }
      if ((block.body || "").trim()) {
        const p = document.createElement("p");
        p.className = "glass-block-text";
        p.textContent = block.body;
        card.appendChild(p);
      }
      modalBody.appendChild(card);
    });

    // 3. Images Gallery
    const validImages = (menu.images || []).filter((img) => (img.url || "").trim());
    if (validImages.length > 0) {
      const imgBlock = document.createElement("div");
      imgBlock.className = "glass-content-block";
      imgBlock.innerHTML = `<h3>รูปภาพประกอบ</h3>`;
      const gallery = document.createElement("div");
      gallery.className = "glass-gallery-grid";

      validImages.forEach((img) => {
        const fig = document.createElement("figure");
        fig.className = "glass-gallery-card";
        fig.innerHTML = `
          <img src="${escapeAttr(img.url)}" alt="${escapeAttr(img.caption || menu.cardTitle || "รูปภาพ")}" loading="lazy" />
          ${img.caption ? `<figcaption>${escapeHtml(img.caption)}</figcaption>` : ""}
        `;
        fig.addEventListener("click", () => openLightbox(img.url, img.caption || ""));
        gallery.appendChild(fig);
      });

      imgBlock.appendChild(gallery);
      modalBody.appendChild(imgBlock);
    }

    // 4. Videos
    const validVideos = (menu.videos || []).filter((v) => (v.url || "").trim());
    if (validVideos.length > 0) {
      const vidStack = document.createElement("div");
      vidStack.className = "glass-media-stack";

      validVideos.forEach((vid) => {
        const box = document.createElement("div");
        box.className = "glass-media-box";
        const embed = toYouTubeEmbed(vid.url);
        if (embed) {
          const iframe = document.createElement("iframe");
          iframe.className = "glass-video-frame";
          iframe.src = embed;
          iframe.allowFullscreen = true;
          iframe.title = vid.title || "วิดีโอ";
          box.appendChild(iframe);
        } else {
          const video = document.createElement("video");
          video.className = "glass-video-frame";
          video.controls = true;
          video.src = vid.url;
          box.appendChild(video);
        }
        if ((vid.title || "").trim()) {
          const cap = document.createElement("p");
          cap.className = "glass-media-caption";
          cap.textContent = vid.title.trim();
          box.appendChild(cap);
        }
        vidStack.appendChild(box);
      });

      modalBody.appendChild(vidStack);
    }

    // 5. Audios
    const validAudios = (menu.audios || []).filter((a) => (a.url || "").trim());
    if (validAudios.length > 0) {
      const audStack = document.createElement("div");
      audStack.className = "glass-media-stack";

      validAudios.forEach((aud) => {
        const box = document.createElement("div");
        box.className = "glass-media-box";
        if ((aud.title || "").trim()) {
          const title = document.createElement("p");
          title.className = "glass-media-caption";
          title.style.marginTop = "0";
          title.style.marginBottom = "8px";
          title.textContent = aud.title.trim();
          box.appendChild(title);
        }
        const audio = document.createElement("audio");
        audio.className = "glass-audio-player";
        audio.controls = true;
        audio.src = aud.url;
        box.appendChild(audio);
        audStack.appendChild(box);
      });

      modalBody.appendChild(audStack);
    }
  }

  function renderModalQuickSwitch() {
    modalQuickSwitch.innerHTML = "";
    state.menus.forEach((m, idx) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "quick-dot-pill" + (m.id === activeMenuId ? " active" : "");
      pill.textContent = (m.navLabel || "").trim() || `ช่อง ${idx + 1}`;
      pill.addEventListener("click", () => openMenuModal(m.id));
      modalQuickSwitch.appendChild(pill);
    });
  }

  function stepModal(delta) {
    if (!activeMenuId || state.menus.length === 0) return;
    const idx = state.menus.findIndex((m) => m.id === activeMenuId);
    if (idx === -1) return;
    const nextIdx = (idx + delta + state.menus.length) % state.menus.length;
    openMenuModal(state.menus[nextIdx].id);
  }

  // --------------------------------------------------------------------------
  // Admin Login & No-Code Admin Studio
  // --------------------------------------------------------------------------
  function handleAdminButtonClick() {
    if (window.LokoStorage.isAdminLoggedIn()) {
      openAdminStudio(activeStudioTab, studioSelectedMenuId);
    } else {
      openAdminLogin();
    }
  }

  function openAdminLogin() {
    loginErrorMsg.hidden = true;
    loginPassword.value = "";
    adminLoginBackdrop.classList.add("is-open");
    adminLoginBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    setTimeout(() => loginUsername.focus(), 60);
  }

  function closeAdminLogin() {
    adminLoginBackdrop.classList.remove("is-open");
    adminLoginBackdrop.setAttribute("aria-hidden", "true");
    syncBodyScrollLock();
  }

  function openAdminStudio(tab = "hero", menuId = null) {
    if (!window.LokoStorage.isAdminLoggedIn()) {
      openAdminLogin();
      return;
    }
    activeStudioTab = tab || "hero";
    studioSelectedMenuId = menuId || (state.menus[0] && state.menus[0].id) || null;

    switchStudioTab(activeStudioTab);
    renderStudioHeroPane();
    renderStudioMenusPane();
    renderStudioCodePane();
    renderStudioAccountPane();

    adminStudioBackdrop.classList.add("is-open");
    adminStudioBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeAdminStudio() {
    adminStudioBackdrop.classList.remove("is-open");
    adminStudioBackdrop.setAttribute("aria-hidden", "true");
    syncBodyScrollLock();
  }

  function switchStudioTab(tabName) {
    activeStudioTab = tabName;
    document.querySelectorAll(".studio-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".studio-pane").forEach((pane) => {
      pane.classList.toggle("active", pane.dataset.pane === tabName);
    });
    if (tabName === "code") renderStudioCodePane();
  }

  // --- แท็บ 1: หัวเว็บ & พื้นหลัง ---
  function renderStudioHeroPane() {
    const cfg = state.siteConfig;
    paneHero.innerHTML = `
      <div class="studio-section-card">
        <div class="studio-section-head">
          <h3>ข้อความส่วนหัวเว็บไซต์</h3>
        </div>
        <div class="studio-grid-2">
          <div class="edit-field-group">
            <label class="edit-label">ชื่อแบรนด์มุมซ้ายบน</label>
            <input type="text" class="glass-input" id="cfgBrandName" value="${escapeAttr(cfg.brandName || "")}" placeholder="ลอก้อ" />
          </div>
          <div class="edit-field-group">
            <label class="edit-label">หัวข้อใหญ่ตรงกลาง (Hero)</label>
            <input type="text" class="glass-input" id="cfgHeroTitle" value="${escapeAttr(cfg.heroTitle || "")}" placeholder="ลอก้อ" />
          </div>
          <div class="edit-field-group">
            <label class="edit-label">คำบรรยายใต้หัวข้อ (เว้นว่างได้)</label>
            <input type="text" class="glass-input" id="cfgHeroSubtitle" value="${escapeAttr(cfg.heroSubtitle || "")}" placeholder="ปล่อยว่างหากต้องการแสดงเฉพาะ ลอก้อ" />
          </div>
          <div class="edit-field-group">
            <label class="edit-label">คำคม / คำโปรย (เว้นว่างได้)</label>
            <input type="text" class="glass-input" id="cfgHeroQuote" value="${escapeAttr(cfg.heroQuote || "")}" placeholder="ปล่อยว่างได้" />
          </div>
          <div class="edit-field-group">
            <label class="edit-label">ชื่อปุ่มหน้าหลักบนแถบเมนู</label>
            <input type="text" class="glass-input" id="cfgHomeLabel" value="${escapeAttr(cfg.homeLabel || "หน้าหลัก")}" />
          </div>
          <div class="edit-field-group">
            <label class="edit-label">ข้อความท้ายเว็บ (เว้นว่างได้)</label>
            <input type="text" class="glass-input" id="cfgFooterText" value="${escapeAttr(cfg.footerText || "")}" placeholder="ปล่อยว่างหากไม่ต้องการแสดง Footer" />
          </div>
        </div>
      </div>

      <div class="studio-section-card">
        <div class="studio-section-head">
          <h3>ภาพพื้นหลังส่วนหัวเว็บ</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <label class="upload-pill-label">
              + อัปโหลดรูปพื้นหลังใหม่
              <input type="file" id="heroBgUploadInput" accept="image/*" />
            </label>
            <button type="button" class="glass-secondary-btn" id="resetHeroBgBtn">ใช้รูปกลองเริ่มต้น</button>
          </div>
        </div>
        <div class="edit-field-group">
          <label class="edit-label">หรือวางลิงก์รูปภาพ / Path ไฟล์</label>
          <input type="text" class="glass-input" id="cfgHeroImage" value="${escapeAttr(cfg.heroImage || "")}" placeholder="assets/hero-drum.jpg" />
        </div>
        <img class="studio-thumb" id="heroBgPreviewThumb" src="${escapeAttr(cfg.heroImage || "assets/hero-drum.jpg")}" alt="ตัวอย่างภาพพื้นหลัง" />
      </div>
    `;

    const bindInput = (id, key) => {
      paneHero.querySelector(`#${id}`).addEventListener("input", (e) => {
        state.siteConfig[key] = e.target.value;
        if (key === "heroImage") {
          paneHero.querySelector("#heroBgPreviewThumb").src = e.target.value || "assets/hero-drum.jpg";
        }
        persistState();
      });
    };

    bindInput("cfgBrandName", "brandName");
    bindInput("cfgHeroTitle", "heroTitle");
    bindInput("cfgHeroSubtitle", "heroSubtitle");
    bindInput("cfgHeroQuote", "heroQuote");
    bindInput("cfgHomeLabel", "homeLabel");
    bindInput("cfgFooterText", "footerText");
    bindInput("cfgHeroImage", "heroImage");

    paneHero.querySelector("#heroBgUploadInput").addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const dataUrl = await window.LokoStorage.readFileAsDataUrl(file);
      state.siteConfig.heroImage = dataUrl;
      paneHero.querySelector("#cfgHeroImage").value = dataUrl;
      paneHero.querySelector("#heroBgPreviewThumb").src = dataUrl;
      await persistState();
    });

    paneHero.querySelector("#resetHeroBgBtn").addEventListener("click", () => {
      state.siteConfig.heroImage = "assets/hero-drum.jpg";
      paneHero.querySelector("#cfgHeroImage").value = "assets/hero-drum.jpg";
      paneHero.querySelector("#heroBgPreviewThumb").src = "assets/hero-drum.jpg";
      persistState();
    });
  }

  // --- แท็บ 2: จัดการช่องเมนู ข้อความ รูปภาพ วิดีโอ เสียง ---
  function renderStudioMenusPane() {
    if (!studioSelectedMenuId || !state.menus.some((m) => m.id === studioSelectedMenuId)) {
      studioSelectedMenuId = state.menus[0] ? state.menus[0].id : null;
    }

    const selected = state.menus.find((m) => m.id === studioSelectedMenuId);
    const selectedIndex = state.menus.findIndex((m) => m.id === studioSelectedMenuId);

    paneMenus.innerHTML = `
      <div class="studio-split">
        <aside class="studio-sidebar">
          <div class="studio-section-head">
            <h3>ช่องเมนู (${state.menus.length})</h3>
          </div>
          <div id="studioSlotList" style="display:flex;flex-direction:column;gap:6px;"></div>
          <button type="button" class="glass-primary-btn" id="addNewSlotBtn" style="margin-top:6px;">+ เพิ่มช่องเมนูใหม่</button>
        </aside>

        <div class="studio-editor-panel" id="studioSlotEditor"></div>
      </div>
    `;

    const listEl = paneMenus.querySelector("#studioSlotList");
    state.menus.forEach((m, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "studio-slot-btn" + (m.id === studioSelectedMenuId ? " active" : "");
      const label = (m.cardTitle || m.navLabel || "").trim() || "รอใส่ข้อมูล";
      btn.innerHTML = `
        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${idx + 1}. ${escapeHtml(label)}</span>
        <span style="font-size:0.72rem;opacity:0.75;">${hasAnyUserContent(m) ? "มีข้อมูล" : "ว่าง"}</span>
      `;
      btn.addEventListener("click", () => {
        studioSelectedMenuId = m.id;
        renderStudioMenusPane();
      });
      listEl.appendChild(btn);
    });

    paneMenus.querySelector("#addNewSlotBtn").addEventListener("click", () => {
      const newMenu = normalizeMenu(
        {
          id: `slot-${Date.now()}`,
          navLabel: "รอใส่ข้อมูล",
          cardTitle: "รอใส่ข้อมูล",
          cardSubtitle: "",
          icon: "spark",
        },
        state.menus.length
      );
      state.menus.push(newMenu);
      studioSelectedMenuId = newMenu.id;
      persistState();
      renderStudioMenusPane();
    });

    const editorEl = paneMenus.querySelector("#studioSlotEditor");
    if (!selected) {
      editorEl.innerHTML = `<div class="studio-section-card"><p style="margin:0;">ยังไม่มีช่องเมนู กด "+ เพิ่มช่องเมนูใหม่" ด้านซ้าย</p></div>`;
      return;
    }

    editorEl.innerHTML = `
      <!-- ข้อมูลทั่วไปของช่องเมนู -->
      <div class="studio-section-card">
        <div class="studio-section-head">
          <h3>ตั้งค่าช่องเมนูที่ ${selectedIndex + 1}</h3>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="glass-secondary-btn" id="moveSlotUpBtn" ${selectedIndex === 0 ? "disabled" : ""}>↑ เลื่อนขึ้น</button>
            <button type="button" class="glass-secondary-btn" id="moveSlotDownBtn" ${selectedIndex === state.menus.length - 1 ? "disabled" : ""}>↓ เลื่อนลง</button>
            <button type="button" class="studio-danger-btn" id="deleteSlotBtn" ${state.menus.length <= 1 ? "disabled" : ""}>ลบช่องนี้</button>
          </div>
        </div>

        <div class="studio-grid-2">
          <div class="edit-field-group">
            <label class="edit-label">ชื่อเมนูบนแถบด้านบน</label>
            <input type="text" class="glass-input" id="slotNavLabel" value="${escapeAttr(selected.navLabel || "")}" placeholder="รอใส่ข้อมูล" />
          </div>
          <div class="edit-field-group">
            <label class="edit-label">ชื่อหัวข้อบนการ์ดและป๊อปอัพ</label>
            <input type="text" class="glass-input" id="slotCardTitle" value="${escapeAttr(selected.cardTitle || "")}" placeholder="รอใส่ข้อมูล" />
          </div>
          <div class="edit-field-group">
            <label class="edit-label">คำอธิบายสั้นใต้การ์ด (เว้นว่างได้)</label>
            <input type="text" class="glass-input" id="slotCardSub" value="${escapeAttr(selected.cardSubtitle || "")}" placeholder="ปล่อยว่างได้" />
          </div>
          <div class="edit-field-group">
            <label class="edit-label">ป้ายหมวดหมู่ในป๊อปอัพ (เว้นว่างได้)</label>
            <input type="text" class="glass-input" id="slotPopupTag" value="${escapeAttr(selected.popupTag || "")}" placeholder="เช่น หมวดหมู่ที่ 01" />
          </div>
        </div>

        <div class="edit-field-group">
          <label class="edit-label">คำเกริ่นนำในป๊อปอัพ (เว้นว่างได้)</label>
          <input type="text" class="glass-input" id="slotLeadText" value="${escapeAttr(selected.leadText || "")}" placeholder="ข้อความสั้น ๆ ด้านบนของป๊อปอัพ" />
        </div>

        <div class="edit-field-group">
          <label class="edit-label">เลือกไอคอนประจำช่อง</label>
          <div class="icon-picker-grid" id="iconPickerGrid"></div>
        </div>
      </div>

      <!-- บล็อกข้อความ -->
      <div class="studio-section-card">
        <div class="studio-section-head">
          <h3>ข้อความ / บทความ (${selected.blocks.length})</h3>
          <button type="button" class="glass-secondary-btn" id="addTextBlockBtn">+ เพิ่มบล็อกข้อความ</button>
        </div>
        <div id="textBlocksList" style="display:flex;flex-direction:column;gap:10px;"></div>
      </div>

      <!-- รูปภาพ -->
      <div class="studio-section-card">
        <div class="studio-section-head">
          <h3>รูปภาพ (${selected.images.length})</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <label class="upload-pill-label">
              + อัปโหลดรูปจากเครื่อง
              <input type="file" id="uploadImagesInput" accept="image/*" multiple />
            </label>
            <button type="button" class="glass-secondary-btn" id="addImageUrlBtn">+ เพิ่มด้วยลิงก์รูป</button>
          </div>
        </div>
        <div id="imagesList" style="display:flex;flex-direction:column;gap:10px;"></div>
      </div>

      <!-- วิดีโอ -->
      <div class="studio-section-card">
        <div class="studio-section-head">
          <h3>วิดีโอ (${selected.videos.length})</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <label class="upload-pill-label">
              + อัปโหลดไฟล์วิดีโอ
              <input type="file" id="uploadVideoInput" accept="video/*" />
            </label>
            <button type="button" class="glass-secondary-btn" id="addVideoUrlBtn">+ เพิ่มลิงก์ YouTube / .mp4</button>
          </div>
        </div>
        <div id="videosList" style="display:flex;flex-direction:column;gap:10px;"></div>
      </div>

      <!-- เสียง -->
      <div class="studio-section-card">
        <div class="studio-section-head">
          <h3>ไฟล์เสียง (${selected.audios.length})</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <label class="upload-pill-label">
              + อัปโหลดไฟล์เสียง
              <input type="file" id="uploadAudioInput" accept="audio/*" />
            </label>
            <button type="button" class="glass-secondary-btn" id="addAudioUrlBtn">+ เพิ่มลิงก์เสียง</button>
          </div>
        </div>
        <div id="audiosList" style="display:flex;flex-direction:column;gap:10px;"></div>
      </div>
    `;

    // Bind general slot fields
    const bindSlotField = (id, key) => {
      editorEl.querySelector(`#${id}`).addEventListener("input", (e) => {
        selected[key] = e.target.value;
        persistState();
        // Refresh sidebar label without losing input focus
        const btn = listEl.children[selectedIndex];
        if (btn) {
          const lbl = (selected.cardTitle || selected.navLabel || "").trim() || "รอใส่ข้อมูล";
          btn.children[0].textContent = `${selectedIndex + 1}. ${lbl}`;
          btn.children[1].textContent = hasAnyUserContent(selected) ? "มีข้อมูล" : "ว่าง";
        }
      });
    };

    bindSlotField("slotNavLabel", "navLabel");
    bindSlotField("slotCardTitle", "cardTitle");
    bindSlotField("slotCardSub", "cardSubtitle");
    bindSlotField("slotPopupTag", "popupTag");
    bindSlotField("slotLeadText", "leadText");

    // Icon picker
    const iconPickerGrid = editorEl.querySelector("#iconPickerGrid");
    Object.keys(ICONS).forEach((iconKey) => {
      const iBtn = document.createElement("button");
      iBtn.type = "button";
      iBtn.className = "icon-choice-btn" + (selected.icon === iconKey ? " active" : "");
      iBtn.innerHTML = ICONS[iconKey];
      iBtn.title = iconKey;
      iBtn.addEventListener("click", () => {
        selected.icon = iconKey;
        persistState();
        renderStudioMenusPane();
      });
      iconPickerGrid.appendChild(iBtn);
    });

    // Reorder / Delete slot
    editorEl.querySelector("#moveSlotUpBtn").addEventListener("click", () => {
      if (selectedIndex <= 0) return;
      const [item] = state.menus.splice(selectedIndex, 1);
      state.menus.splice(selectedIndex - 1, 0, item);
      persistState();
      renderStudioMenusPane();
    });

    editorEl.querySelector("#moveSlotDownBtn").addEventListener("click", () => {
      if (selectedIndex >= state.menus.length - 1) return;
      const [item] = state.menus.splice(selectedIndex, 1);
      state.menus.splice(selectedIndex + 1, 0, item);
      persistState();
      renderStudioMenusPane();
    });

    editorEl.querySelector("#deleteSlotBtn").addEventListener("click", () => {
      if (state.menus.length <= 1) return;
      state.menus.splice(selectedIndex, 1);
      studioSelectedMenuId = state.menus[0].id;
      persistState();
      renderStudioMenusPane();
    });

    // Text blocks list
    const textBlocksList = editorEl.querySelector("#textBlocksList");
    selected.blocks.forEach((blk, bIdx) => {
      const row = document.createElement("div");
      row.className = "studio-item-row";
      row.innerHTML = `
        <div class="studio-section-head">
          <span class="edit-label">บล็อกข้อความที่ ${bIdx + 1}</span>
          <button type="button" class="studio-danger-btn">ลบบล็อก</button>
        </div>
        <input type="text" class="glass-input blk-heading" placeholder="หัวข้อย่อย" value="${escapeAttr(blk.heading || "")}" />
        <textarea class="glass-textarea blk-body" placeholder="พิมพ์เนื้อหาที่ต้องการ...">${escapeHtml(blk.body || "")}</textarea>
      `;
      row.querySelector(".blk-heading").addEventListener("input", (e) => {
        blk.heading = e.target.value;
        persistState();
      });
      row.querySelector(".blk-body").addEventListener("input", (e) => {
        blk.body = e.target.value;
        persistState();
      });
      row.querySelector(".studio-danger-btn").addEventListener("click", () => {
        selected.blocks.splice(bIdx, 1);
        persistState();
        renderStudioMenusPane();
      });
      textBlocksList.appendChild(row);
    });

    editorEl.querySelector("#addTextBlockBtn").addEventListener("click", () => {
      selected.blocks.push({ heading: "", body: "" });
      persistState();
      renderStudioMenusPane();
    });

    // Images list & upload
    const imagesList = editorEl.querySelector("#imagesList");
    selected.images.forEach((img, iIdx) => {
      const row = document.createElement("div");
      row.className = "studio-item-row";
      row.innerHTML = `
        <div class="studio-section-head">
          <span class="edit-label">รูปภาพที่ ${iIdx + 1}</span>
          <button type="button" class="studio-danger-btn">ลบรูปนี้</button>
        </div>
        ${img.url ? `<img class="studio-thumb" src="${escapeAttr(img.url)}" alt="" />` : ""}
        <input type="text" class="glass-input img-url" placeholder="ลิงก์รูปภาพ หรือ Data URL" value="${escapeAttr(img.url || "")}" />
        <input type="text" class="glass-input img-cap" placeholder="คำอธิบายใต้ภาพ (ไม่บังคับ)" value="${escapeAttr(img.caption || "")}" />
      `;
      row.querySelector(".img-url").addEventListener("input", (e) => {
        img.url = e.target.value;
        persistState();
      });
      row.querySelector(".img-cap").addEventListener("input", (e) => {
        img.caption = e.target.value;
        persistState();
      });
      row.querySelector(".studio-danger-btn").addEventListener("click", () => {
        selected.images.splice(iIdx, 1);
        persistState();
        renderStudioMenusPane();
      });
      imagesList.appendChild(row);
    });

    editorEl.querySelector("#uploadImagesInput").addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      for (const file of files) {
        const dataUrl = await window.LokoStorage.readFileAsDataUrl(file);
        selected.images.push({ url: dataUrl, caption: file.name.replace(/\.[^.]+$/, "") });
      }
      await persistState();
      renderStudioMenusPane();
    });

    editorEl.querySelector("#addImageUrlBtn").addEventListener("click", () => {
      selected.images.push({ url: "", caption: "" });
      persistState();
      renderStudioMenusPane();
    });

    // Videos list & upload
    const videosList = editorEl.querySelector("#videosList");
    selected.videos.forEach((vid, vIdx) => {
      const row = document.createElement("div");
      row.className = "studio-item-row";
      row.innerHTML = `
        <div class="studio-section-head">
          <span class="edit-label">วิดีโอที่ ${vIdx + 1}</span>
          <button type="button" class="studio-danger-btn">ลบวิดีโอ</button>
        </div>
        <input type="text" class="glass-input vid-url" placeholder="วางลิงก์ YouTube, .mp4 หรืออัปโหลดไฟล์" value="${escapeAttr(vid.url || "")}" />
        <input type="text" class="glass-input vid-title" placeholder="ชื่อ/คำอธิบายวิดีโอ (ไม่บังคับ)" value="${escapeAttr(vid.title || "")}" />
      `;
      row.querySelector(".vid-url").addEventListener("input", (e) => {
        vid.url = e.target.value;
        persistState();
      });
      row.querySelector(".vid-title").addEventListener("input", (e) => {
        vid.title = e.target.value;
        persistState();
      });
      row.querySelector(".studio-danger-btn").addEventListener("click", () => {
        selected.videos.splice(vIdx, 1);
        persistState();
        renderStudioMenusPane();
      });
      videosList.appendChild(row);
    });

    editorEl.querySelector("#uploadVideoInput").addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const dataUrl = await window.LokoStorage.readFileAsDataUrl(file);
      selected.videos.push({ url: dataUrl, title: file.name.replace(/\.[^.]+$/, "") });
      await persistState();
      renderStudioMenusPane();
    });

    editorEl.querySelector("#addVideoUrlBtn").addEventListener("click", () => {
      selected.videos.push({ url: "", title: "" });
      persistState();
      renderStudioMenusPane();
    });

    // Audios list & upload
    const audiosList = editorEl.querySelector("#audiosList");
    selected.audios.forEach((aud, aIdx) => {
      const row = document.createElement("div");
      row.className = "studio-item-row";
      row.innerHTML = `
        <div class="studio-section-head">
          <span class="edit-label">ไฟล์เสียงที่ ${aIdx + 1}</span>
          <button type="button" class="studio-danger-btn">ลบเสียง</button>
        </div>
        <input type="text" class="glass-input aud-url" placeholder="วางลิงก์ .mp3/.wav หรืออัปโหลดไฟล์" value="${escapeAttr(aud.url || "")}" />
        <input type="text" class="glass-input aud-title" placeholder="ชื่อเสียง (ไม่บังคับ)" value="${escapeAttr(aud.title || "")}" />
      `;
      row.querySelector(".aud-url").addEventListener("input", (e) => {
        aud.url = e.target.value;
        persistState();
      });
      row.querySelector(".aud-title").addEventListener("input", (e) => {
        aud.title = e.target.value;
        persistState();
      });
      row.querySelector(".studio-danger-btn").addEventListener("click", () => {
        selected.audios.splice(aIdx, 1);
        persistState();
        renderStudioMenusPane();
      });
      audiosList.appendChild(row);
    });

    editorEl.querySelector("#uploadAudioInput").addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const dataUrl = await window.LokoStorage.readFileAsDataUrl(file);
      selected.audios.push({ url: dataUrl, title: file.name.replace(/\.[^.]+$/, "") });
      await persistState();
      renderStudioMenusPane();
    });

    editorEl.querySelector("#addAudioUrlBtn").addEventListener("click", () => {
      selected.audios.push({ url: "", title: "" });
      persistState();
      renderStudioMenusPane();
    });
  }

  // --- แท็บ 3: เพิ่มเป็นโค้ดในตัว / ส่งออกไฟล์ ---
  function renderStudioCodePane() {
    const generatedCode = window.LokoStorage.generateContentDataJs(state);

    paneCode.innerHTML = `
      <div class="studio-section-card">
        <div class="studio-section-head">
          <h3>แปลงข้อมูลทั้งหมดเป็นโค้ดในตัว (js/content-data.js)</h3>
        </div>
        <p class="modal-lead" style="font-size:0.88rem;">
          ทุกข้อความ รูปภาพ และวิดีโอที่คุณเพิ่มไว้จะถูกแปลงเป็นโค้ดด้านล่างโดยอัตโนมัติ
          กดปุ่ม <strong>"บันทึกเป็นไฟล์ content-data.js"</strong> แล้วเลือกวางทับไฟล์ <code>js/content-data.js</code> ในโฟลเดอร์งาน เพื่อฝังข้อมูลลงในโค้ดถาวร
        </p>

        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button type="button" class="glass-primary-btn" id="saveContentJsBtn">บันทึกเป็นไฟล์ content-data.js</button>
          <button type="button" class="glass-secondary-btn" id="copyCodeBtn">คัดลอกโค้ดทั้งหมด</button>
          <button type="button" class="glass-secondary-btn" id="exportJsonBtn">สำรองข้อมูล (.json)</button>
          <label class="upload-pill-label">
            นำเข้าข้อมูล (.json)
            <input type="file" id="importJsonInput" accept=".json,application/json" />
          </label>
          <button type="button" class="studio-danger-btn" id="resetAllEmptyBtn">ล้างข้อมูลทั้งหมดเป็นค่าว่าง</button>
        </div>

        <textarea class="code-preview-box" id="codePreviewBox" readonly>${escapeHtml(generatedCode)}</textarea>
      </div>
    `;

    paneCode.querySelector("#saveContentJsBtn").addEventListener("click", async () => {
      const code = window.LokoStorage.generateContentDataJs(state);
      const res = await window.LokoStorage.saveCodeFile("content-data.js", code);
      if (res.saved) flashSaveToast("ส่งออก content-data.js แล้ว");
    });

    paneCode.querySelector("#copyCodeBtn").addEventListener("click", async () => {
      const code = window.LokoStorage.generateContentDataJs(state);
      try {
        await navigator.clipboard.writeText(code);
        flashSaveToast("คัดลอกโค้ดแล้ว");
      } catch {
        const box = paneCode.querySelector("#codePreviewBox");
        box.select();
        document.execCommand("copy");
        flashSaveToast("คัดลอกโค้ดแล้ว");
      }
    });

    paneCode.querySelector("#exportJsonBtn").addEventListener("click", async () => {
      await window.LokoStorage.saveCodeFile(
        "loko-backup.json",
        JSON.stringify(state, null, 2),
        "application/json;charset=utf-8"
      );
      flashSaveToast("สำรองไฟล์ .json แล้ว");
    });

    paneCode.querySelector("#importJsonInput").addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (parsed && parsed.siteConfig && Array.isArray(parsed.menus)) {
          state = {
            siteConfig: parsed.siteConfig,
            menus: parsed.menus.map(normalizeMenu),
          };
          await persistState();
          renderStudioHeroPane();
          renderStudioMenusPane();
          renderStudioCodePane();
          flashSaveToast("นำเข้าข้อมูลเรียบร้อย");
        }
      } catch {
        flashSaveToast("ไฟล์ .json ไม่ถูกต้อง");
      }
    });

    paneCode.querySelector("#resetAllEmptyBtn").addEventListener("click", async () => {
      await window.LokoStorage.clearSiteState();
      state = {
        siteConfig: JSON.parse(JSON.stringify(window.SITE_CONFIG || {})),
        menus: JSON.parse(JSON.stringify(window.MENU_ITEMS || [])).map(normalizeMenu),
      };
      studioSelectedMenuId = state.menus[0] ? state.menus[0].id : null;
      renderSite();
      renderStudioHeroPane();
      renderStudioMenusPane();
      renderStudioCodePane();
      flashSaveToast("ล้างเป็นค่าว่างเริ่มต้นแล้ว");
    });
  }

  // --- แท็บ 4: บัญชีแอดมิน ---
  function renderStudioAccountPane() {
    const creds = window.LokoStorage.getAdminCredentials();
    paneAccount.innerHTML = `
      <form class="studio-section-card" id="adminAccountForm">
        <div class="studio-section-head">
          <h3>เปลี่ยนชื่อผู้ใช้และรหัสผ่านแอดมิน</h3>
        </div>
        <div class="studio-grid-2">
          <div class="edit-field-group">
            <label class="edit-label">ชื่อผู้ใช้ใหม่</label>
            <input type="text" class="glass-input" id="newAdminUser" value="${escapeAttr(creds.username)}" required />
          </div>
          <div class="edit-field-group">
            <label class="edit-label">รหัสผ่านใหม่</label>
            <input type="password" class="glass-input" id="newAdminPass" value="${escapeAttr(creds.password)}" required />
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="submit" class="glass-primary-btn">บันทึกบัญชีแอดมิน</button>
          <button type="button" class="studio-danger-btn" id="paneLogoutBtn">ออกจากระบบแอดมิน</button>
        </div>
      </form>
    `;

    paneAccount.querySelector("#adminAccountForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const u = paneAccount.querySelector("#newAdminUser").value;
      const p = paneAccount.querySelector("#newAdminPass").value;
      if (window.LokoStorage.saveAdminCredentials(u, p)) {
        flashSaveToast("อัปเดตบัญชีแอดมินแล้ว");
      }
    });

    paneAccount.querySelector("#paneLogoutBtn").addEventListener("click", logoutAdmin);
  }

  function logoutAdmin() {
    window.LokoStorage.setAdminLoggedIn(false);
    closeAdminStudio();
    renderSite();
    if (activeMenuId && glassModalBackdrop.classList.contains("is-open")) {
      const m = state.menus.find((item) => item.id === activeMenuId);
      if (m) populateModal(m);
    }
  }

  // --------------------------------------------------------------------------
  // Search & Image Lightbox
  // --------------------------------------------------------------------------
  function openSearchModal() {
    searchModalBackdrop.classList.add("is-open");
    searchModalBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    renderSearchResults("");
    setTimeout(() => searchInput.focus(), 60);
  }

  function closeSearchModal() {
    searchModalBackdrop.classList.remove("is-open");
    searchModalBackdrop.setAttribute("aria-hidden", "true");
    syncBodyScrollLock();
    searchInput.value = "";
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matched = state.menus.filter((m) => {
      if (!q) return true;
      const haystack = [
        m.navLabel,
        m.cardTitle,
        m.cardSubtitle,
        m.leadText,
        ...(m.blocks || []).map((b) => `${b.heading} ${b.body}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    searchResultsList.innerHTML = "";
    if (matched.length === 0) {
      searchResultsList.innerHTML = `<p style="margin:8px 6px;color:rgba(255,248,232,0.68);font-size:0.9rem;">ไม่พบข้อมูลที่ตรงกับ "${escapeHtml(query)}"</p>`;
      return;
    }

    matched.forEach((m) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "search-result-item";
      const title = (m.cardTitle || "").trim() || "รอใส่ข้อมูล";
      const sub = (m.cardSubtitle || "").trim() || (hasAnyUserContent(m) ? "มีข้อมูลในช่องนี้" : "ยังไม่มีข้อมูล");
      item.innerHTML = `
        <div>
          <strong>${escapeHtml(title)}</strong>
          <span>${escapeHtml(sub)}</span>
        </div>
        <span>เปิดดู →</span>
      `;
      item.addEventListener("click", () => {
        closeSearchModal();
        openMenuModal(m.id);
      });
      searchResultsList.appendChild(item);
    });
  }

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxCaption.textContent = caption;
    lightboxCaption.hidden = !caption;
    imageLightboxBackdrop.classList.add("is-open");
    imageLightboxBackdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeLightbox() {
    imageLightboxBackdrop.classList.remove("is-open");
    imageLightboxBackdrop.setAttribute("aria-hidden", "true");
    syncBodyScrollLock();
  }

  function syncBodyScrollLock() {
    const anyOpen =
      glassModalBackdrop.classList.contains("is-open") ||
      searchModalBackdrop.classList.contains("is-open") ||
      adminLoginBackdrop.classList.contains("is-open") ||
      adminStudioBackdrop.classList.contains("is-open") ||
      imageLightboxBackdrop.classList.contains("is-open");
    document.body.classList.toggle("modal-open", anyOpen);
  }

  // --------------------------------------------------------------------------
  // Helpers
  // --------------------------------------------------------------------------
  function toYouTubeEmbed(url) {
    const match = String(url || "").match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
    return match ? `https://www.youtube.com/embed/${match[1]}` : null;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  // --------------------------------------------------------------------------
  // Events & Initialization
  // --------------------------------------------------------------------------
  window.addEventListener("scroll", () => {
    siteHeader.classList.toggle("scrolled", window.scrollY > 24);
  });

  window.addEventListener("resize", () => {
    renderCards();
  });

  navHomeBtn.addEventListener("click", () => {
    closeMenuModal();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  mobileMenuBtn.addEventListener("click", () => {
    mobileNavDrawer.classList.toggle("open");
  });

  adminTriggerBtn.addEventListener("click", handleAdminButtonClick);

  modalEditShortcutBtn.addEventListener("click", () => {
    const targetId = activeMenuId;
    closeMenuModal();
    openAdminStudio("menus", targetId);
  });

  modalCloseBtn.addEventListener("click", closeMenuModal);
  glassModalBackdrop.addEventListener("click", (e) => {
    if (e.target === glassModalBackdrop) closeMenuModal();
  });

  modalPrevBtn.addEventListener("click", () => stepModal(-1));
  modalNextBtn.addEventListener("click", () => stepModal(1));

  searchTrigger.addEventListener("click", openSearchModal);
  searchCloseBtn.addEventListener("click", closeSearchModal);
  searchModalBackdrop.addEventListener("click", (e) => {
    if (e.target === searchModalBackdrop) closeSearchModal();
  });
  searchInput.addEventListener("input", (e) => renderSearchResults(e.target.value));

  loginCloseBtn.addEventListener("click", closeAdminLogin);
  adminLoginBackdrop.addEventListener("click", (e) => {
    if (e.target === adminLoginBackdrop) closeAdminLogin();
  });

  adminLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const creds = window.LokoStorage.getAdminCredentials();
    if (loginUsername.value.trim() === creds.username && loginPassword.value === creds.password) {
      loginErrorMsg.hidden = true;
      window.LokoStorage.setAdminLoggedIn(true);
      closeAdminLogin();
      renderSite();
      openAdminStudio("hero");
    } else {
      loginErrorMsg.hidden = false;
    }
  });

  studioCloseBtn.addEventListener("click", closeAdminStudio);
  adminLogoutBtn.addEventListener("click", logoutAdmin);
  adminStudioBackdrop.addEventListener("click", (e) => {
    if (e.target === adminStudioBackdrop) closeAdminStudio();
  });

  document.querySelectorAll(".studio-tab").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => switchStudioTab(tabBtn.dataset.tab));
  });

  lightboxCloseBtn.addEventListener("click", closeLightbox);
  imageLightboxBackdrop.addEventListener("click", (e) => {
    if (e.target === imageLightboxBackdrop) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (imageLightboxBackdrop.classList.contains("is-open")) closeLightbox();
      else if (adminStudioBackdrop.classList.contains("is-open")) closeAdminStudio();
      else if (adminLoginBackdrop.classList.contains("is-open")) closeAdminLogin();
      else if (searchModalBackdrop.classList.contains("is-open")) closeSearchModal();
      else if (glassModalBackdrop.classList.contains("is-open")) closeMenuModal();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearchModal();
    } else if (glassModalBackdrop.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") stepModal(-1);
      if (e.key === "ArrowRight") stepModal(1);
    }
  });

  async function init() {
    const loaded = await window.LokoStorage.loadSiteState();
    state = {
      siteConfig: loaded.siteConfig || {},
      menus: (loaded.menus || []).map(normalizeMenu),
    };
    renderSite();
  }

  init();
})();
