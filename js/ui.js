import { PRODUCTS, STORE_INFO, I18N, WEEKLY_UPDATES } from './data.js';
import { createBoardController } from './board.js';
import { createWishController } from './wishes.js';

/**
 * Manages the Kettle-inspired floating HUD, multi-language i18n (zh / en / ja),
 * minimalist landing cover portals, 3-scene switcher (Dining / Office / 3D Gallery & Wish Tree),
 * product info drawer, Weekly Updates gallery & lightbox, Fan Board, and Christmas Wish Tree drawer.
 */
export function createUIController({
  onSelectProduct,
  onResetView,
  onMoodChange,
  onSceneChange,
  onSetWallArt,
  onFocusWishTree,
  onWishesUpdated,
  onVinylToggle,
  onVinylNext,
}) {
  const introVeil = document.getElementById('intro-veil');
  const floatingMenuFab = document.getElementById('floating-menu-fab');
  const stageHeroSection = document.getElementById('stage-hero');
  const heroCaption = document.getElementById('hero-caption');
  const btnOpenWishTree = document.getElementById('btn-open-wish-tree');
  const btnLandingScroll = document.getElementById('btn-landing-scroll');
  const vinylHud = document.getElementById('vinyl-hud');
  const btnVinylToggle = document.getElementById('btn-vinyl-toggle');
  const btnVinylNext = document.getElementById('btn-vinyl-next');
  const vinylTrackText = document.getElementById('vinyl-track-text');
  const menuVinylToggle = document.getElementById('menu-vinyl-toggle');
  const menuVinylNext = document.getElementById('menu-vinyl-next');
  const menuLinkLanding = document.getElementById('menu-link-landing');
  const menuLinkOracle = document.getElementById('menu-link-oracle');
  const menuLinkGuide = document.getElementById('menu-link-guide');
  const menuLinkWeekly = document.getElementById('menu-link-weekly');
  const menuLinkBoard = document.getElementById('menu-link-board');
  const oracleSection = document.getElementById('daily-oracle');
  const guideSection = document.getElementById('nordic-guide');
  const catalogSection = document.getElementById('store-catalog');
  const catalogGrid = document.getElementById('catalog-grid');
  const weeklySection = document.getElementById('weekly-updates');
  const weeklyGrid = document.getElementById('weekly-grid');
  const boardSection = document.getElementById('community-board');
  const btnFrameAvatar = document.getElementById('btn-frame-avatar');
  const btnScrollTop = document.getElementById('btn-scroll-top');

  // Weekly lightbox elements
  const weeklyLightbox = document.getElementById('weekly-lightbox');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const btnCloseLightbox = document.getElementById('btn-close-lightbox');
  const btnLightboxPrev = document.getElementById('btn-lightbox-prev');
  const btnLightboxNext = document.getElementById('btn-lightbox-next');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxWeek = document.getElementById('lightbox-week');
  const lightboxTag = document.getElementById('lightbox-tag');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const btnLightboxHang = document.getElementById('btn-lightbox-hang');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const btnActionPill = document.getElementById('btn-action-pill');
  const actionPillLabel = document.getElementById('action-pill-label');
  const actionPillIcon = document.getElementById('action-pill-icon');
  const hintText = document.getElementById('hint-text');

  // Language & Scene controls
  const langBtns = Array.from(document.querySelectorAll('[data-lang]'));
  const sceneBtns = Array.from(document.querySelectorAll('[data-scene]'));

  // Warmth lighting slider
  const warmthSlider = document.getElementById('warmth-slider');
  const meterFill = document.getElementById('meter-fill');
  const meterBulb = document.getElementById('meter-bulb');
  const meterLabel = document.getElementById('meter-label');

  // Hover tooltip
  const hoverTooltip = document.getElementById('hover-tooltip');
  const tooltipBadge = document.getElementById('tooltip-badge');
  const tooltipName = document.getElementById('tooltip-name');
  const tooltipPrice = document.getElementById('tooltip-price');

  // Product detail drawer
  const productDrawer = document.getElementById('product-drawer');
  const btnCloseDrawer = document.getElementById('btn-close-drawer');
  const btnBackRoom = document.getElementById('btn-back-room');
  const variantSwitcher = document.getElementById('variant-switcher');
  const galleryMainImg = document.getElementById('gallery-main-img');
  const galleryCaption = document.getElementById('gallery-caption');
  const galleryThumbs = document.getElementById('gallery-thumbs');
  const drawerBadge = document.getElementById('drawer-badge');
  const drawerStock = document.getElementById('drawer-stock');
  const drawerVariantLabel = document.getElementById('drawer-variant-label');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerSubtitle = document.getElementById('drawer-subtitle');
  const drawerPrice = document.getElementById('drawer-price');
  const drawerOriginalPrice = document.getElementById('drawer-original-price');
  const drawerSaveTag = document.getElementById('drawer-save-tag');
  const drawerDesc = document.getElementById('drawer-desc');
  const drawerSpecs = document.getElementById('drawer-specs');
  const drawerFeatures = document.getElementById('drawer-features');
  const drawerShipping = document.getElementById('drawer-shipping');
  const drawerHygiene = document.getElementById('drawer-hygiene');
  const btnBuyNow = document.getElementById('btn-buy-now');

  // Menu slide-over drawer
  const btnCloseMenu = document.getElementById('btn-close-menu');
  const menuDrawer = document.getElementById('menu-drawer');
  const menuBackdrop = document.getElementById('menu-backdrop');
  const menuProductLinks = document.getElementById('menu-product-links');
  const moodPresetBtns = Array.from(document.querySelectorAll('[data-mood]'));

  let currentLang = 'zh';
  let currentScene = 'dining';
  let activeProductId = null;
  let activePhotoIdx = 0;
  let currentMoodVal = 28;
  let activeLightboxIdx = -1;
  let vinylState = { isPlaying: false, track: null };

  function updateVinylUI(state) {
    if (state) vinylState = state;
    const dict = t();
    if (vinylHud) vinylHud.classList.toggle('is-playing', Boolean(vinylState.isPlaying));
    if (vinylTrackText) {
      if (vinylState.isPlaying && vinylState.track) {
        const title = vinylState.track.titles[currentLang] || vinylState.track.titles.zh;
        vinylTrackText.textContent = `♪ ${title}`;
      } else {
        vinylTrackText.textContent = dict.vinylIdle;
      }
    }
    if (menuVinylToggle) {
      menuVinylToggle.textContent = vinylState.isPlaying
        ? dict.vinylPauseMenu
        : dict.vinylPlayMenu;
      menuVinylToggle.classList.toggle('is-active', Boolean(vinylState.isPlaying));
    }
    if (menuVinylNext) {
      menuVinylNext.textContent = dict.vinylNextMenu;
    }
  }

  // Automatically pick a weekly spotlight based on current calendar week (rotates every week!)
  const nowDate = new Date();
  const weekNumber = Math.floor(nowDate.getTime() / (7 * 24 * 60 * 60 * 1000));
  const featuredWeeklyIdx = weekNumber % WEEKLY_UPDATES.length;

  btnBuyNow.href = STORE_INFO.storeUrl;

  function t() {
    return I18N[currentLang] || I18N.zh;
  }

  function getProductLoc(product) {
    return product.i18n[currentLang] || product.i18n.zh;
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function scrollToPageTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function scrollToStageTop() {
    if (stageHeroSection) {
      stageHeroSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function scrollToExploreTab(tabId) {
    if (typeof window.__activateExploreTab === 'function') {
      window.__activateExploreTab(tabId, true);
    } else {
      const fallback = document.getElementById('explore-hub') || weeklySection;
      if (fallback) fallback.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function scrollToWeekly() {
    scrollToExploreTab('weekly');
  }

  function scrollToBoard() {
    if (boardSection) boardSection.scrollIntoView({ behavior: 'smooth' });
  }

  let customLightboxItem = null;

  function openCustomPhotoLightbox(item) {
    activeLightboxIdx = -2; // sentinel for fan photo preview
    customLightboxItem = item;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxWeek.textContent = item.weekCode;
    lightboxTag.textContent = item.tag;
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = item.caption;
    btnLightboxHang.textContent = t().weeklyHangBtn;
    btnLightboxPrev.style.display = 'none';
    btnLightboxNext.style.display = 'none';
    weeklyLightbox.classList.add('is-open');
    weeklyLightbox.setAttribute('aria-hidden', 'false');
  }

  const boardController = createBoardController({
    onPreviewPhoto: openCustomPhotoLightbox,
  });

  const wishController = createWishController({
    onWishesUpdated,
  });

  function getWeeklyLoc(item) {
    return item.i18n[currentLang] || item.i18n.zh;
  }

  function hangArtworkOn3DWall(src, label) {
    closeLightbox();
    if (currentScene !== 'dining') {
      applySceneUI('dining');
    }
    scrollToStageTop();
    if (onSetWallArt) onSetWallArt(src, label);
  }

  function openLightbox(idx) {
    if (idx < 0 || idx >= WEEKLY_UPDATES.length) return;
    customLightboxItem = null;
    activeLightboxIdx = idx;
    btnLightboxPrev.style.display = 'flex';
    btnLightboxNext.style.display = 'flex';
    renderLightboxContent();
    weeklyLightbox.classList.add('is-open');
    weeklyLightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    activeLightboxIdx = -1;
    customLightboxItem = null;
    weeklyLightbox.classList.remove('is-open');
    weeklyLightbox.setAttribute('aria-hidden', 'true');
  }

  function renderLightboxContent() {
    if (activeLightboxIdx < 0) return;
    const item = WEEKLY_UPDATES[activeLightboxIdx];
    const loc = getWeeklyLoc(item);
    const dict = t();
    lightboxImg.src = item.src;
    lightboxImg.alt = loc.title;
    lightboxWeek.textContent = item.weekCode;
    lightboxTag.textContent = loc.tag;
    lightboxTitle.textContent = loc.title;
    lightboxCaption.textContent = loc.caption;
    btnLightboxHang.textContent = dict.weeklyHangBtn;
  }

  function rebuildWeeklyGallery() {
    if (!weeklyGrid) return;
    weeklyGrid.innerHTML = '';
    const dict = t();

    WEEKLY_UPDATES.forEach((item, idx) => {
      const loc = getWeeklyLoc(item);
      const isFeatured = idx === featuredWeeklyIdx;

      const card = document.createElement('article');
      card.className = `weekly-card${isFeatured ? ' is-featured' : ''}`;
      const pickBadge = isFeatured
        ? `<span class="weekly-pick-pill">★ ${dict.weeklyThisWeek}</span>`
        : '';

      card.innerHTML = `
        <button type="button" class="weekly-thumb-btn" aria-label="${loc.title}">
          <img src="${item.src}" alt="${loc.title}" loading="lazy" />
          <div class="weekly-badges">
            <span class="weekly-code-pill">${item.weekCode}</span>
            ${pickBadge}
          </div>
        </button>
        <div class="weekly-card-body">
          <div class="weekly-card-tag">${loc.tag}</div>
          <h3 class="weekly-card-title">${loc.title}</h3>
          <p class="weekly-card-caption">${loc.caption}</p>
          <div class="weekly-card-footer">
            <button type="button" class="weekly-hang-btn">${dict.weeklyHangBtn}</button>
            <button type="button" class="weekly-zoom-btn">${dict.weeklyViewBig}</button>
          </div>
        </div>
      `;

      card.querySelector('.weekly-thumb-btn').addEventListener('click', () => openLightbox(idx));
      card.querySelector('.weekly-zoom-btn').addEventListener('click', () => openLightbox(idx));
      card.querySelector('.weekly-hang-btn').addEventListener('click', () => {
        hangArtworkOn3DWall(item.src, `${item.weekCode} · MARC & POMPOMPURIN`);
      });

      weeklyGrid.appendChild(card);
    });
  }

  function rebuildDynamicProductControls() {
    variantSwitcher.innerHTML = '';
    menuProductLinks.innerHTML = '';
    if (catalogGrid) catalogGrid.innerHTML = '';

    const dict = t();

    PRODUCTS.forEach((p) => {
      const loc = getProductLoc(p);

      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'variant-tab';
      tab.dataset.productId = p.id;
      if (p.id === activeProductId) tab.classList.add('is-active');
      tab.innerHTML = `<span class="variant-dot" style="background:${p.accentColor}"></span><span>${loc.shortName}</span>`;
      tab.addEventListener('click', () => onSelectProduct(p.id));
      variantSwitcher.appendChild(tab);

      const mBtn = document.createElement('button');
      mBtn.type = 'button';
      mBtn.className = 'menu-gold-btn';
      mBtn.innerHTML = `<span class="menu-gold-name">${loc.shortName} · ${p.englishName}</span><span class="menu-gold-price">NT$${p.price.toLocaleString()}</span>`;
      mBtn.addEventListener('click', () => {
        closeMenu();
        scrollToStageTop();
        onSelectProduct(p.id);
      });
      menuProductLinks.appendChild(mBtn);

      // Editorial catalog showcase card below the 3D stage
      if (catalogGrid) {
        const card = document.createElement('article');
        card.className = 'catalog-card';
        const origHtml = p.originalPrice
          ? `<span class="catalog-card-orig">NT$${p.originalPrice.toLocaleString()}</span>`
          : '';
        card.innerHTML = `
          <div class="catalog-card-img-wrap">
            <img src="${p.images[0]}" alt="${loc.title}" loading="lazy" />
            <span class="catalog-card-badge">${loc.badgeText}</span>
          </div>
          <div class="catalog-card-body">
            <div class="catalog-card-en">${p.englishName}</div>
            <h3 class="catalog-card-title">${loc.title}</h3>
            <div class="catalog-card-price-row">
              <div>
                <span class="catalog-card-price">NT$${p.price.toLocaleString()}</span>${origHtml}
              </div>
              <span class="catalog-card-cta">${dict.catalogView3d}</span>
            </div>
          </div>
        `;
        card.addEventListener('click', () => {
          scrollToStageTop();
          onSelectProduct(p.id);
        });
        catalogGrid.appendChild(card);
      }
    });
  }

  function updateMoodLabelOnly() {
    const dict = t();
    if (currentMoodVal < 38) meterLabel.textContent = dict.moodMorning;
    else if (currentMoodVal < 72) meterLabel.textContent = dict.moodAfternoon;
    else meterLabel.textContent = dict.moodEvening;
  }

  function updateSceneCopy() {
    const dict = t();
    if (currentScene === 'gallery') {
      setText('hero-heading', dict.heroHeadingGallery);
    } else if (currentScene === 'office') {
      setText('hero-heading', dict.heroHeadingOffice);
    } else {
      setText('hero-heading', dict.heroHeadingDining);
    }

    if (btnOpenWishTree) {
      btnOpenWishTree.classList.toggle('is-visible', currentScene === 'gallery');
    }

    if (activeProductId) {
      const prod = PRODUCTS.find((p) => p.id === activeProductId);
      if (prod) hintText.textContent = dict.hintViewing(getProductLoc(prod).shortName);
    } else if (currentScene === 'gallery') {
      hintText.textContent = dict.hintDefaultGallery;
    } else {
      hintText.textContent =
        currentScene === 'office' ? dict.hintDefaultOffice : dict.hintDefaultDining;
    }
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : lang;
    const dict = t();

    document.title = dict.pageTitle;
    setText('intro-sub', dict.introSub);
    setText('brand-subtitle', dict.brandSubtitle);
    setText('landing-kicker', dict.landingKicker);
    setText('landing-title', dict.landingTitle);
    setText('landing-sub', dict.landingSub);
    setText('landing-btn-home', dict.landingBtnHome);
    setText('landing-btn-home-sub', dict.landingBtnHomeSub);
    setText('landing-btn-gallery', dict.landingBtnGallery);
    setText('landing-btn-gallery-sub', dict.landingBtnGallerySub);
    setText('landing-btn-board', dict.landingBtnBoard);
    setText('nav-dining', dict.sceneDining);
    setText('nav-office', dict.sceneOffice);
    setText('nav-gallery', dict.sceneGallery);
    setText('nav-weekly', dict.navWeekly);
    setText('nav-board', dict.navBoard);
    setText('header-line-text', dict.navLine);
    setText('header-shop-text', dict.navShop);

    setText('label-scene-dining', dict.sceneDining);
    setText('label-scene-office', dict.sceneOffice);
    setText('label-scene-gallery', dict.sceneGallery);
    setText('label-gallery-wish', dict.galleryWishBtn);
    setText('menu-scene-dining', dict.sceneDining);
    setText('menu-scene-office', dict.sceneOffice);
    setText('menu-scene-gallery', dict.sceneGallery);
    setText('menu-link-landing', dict.menuLandingLink);
    setText('menu-link-weekly', dict.navWeekly);
    setText('menu-link-board', dict.navBoard);
    updateVinylUI();

    setText('hero-kicker', dict.heroKicker);
    tooltipBadge.textContent = dict.tooltipBadge;

    setText('line-banner-tag', dict.lineTag);
    setText('line-banner-title', dict.lineBannerTitle);
    setText('line-banner-sub', dict.lineBannerSub);
    setText('line-banner-btn', dict.lineBannerBtn);
    setText('policy-title', dict.policyTitle);
    drawerShipping.textContent = dict.shippingNote;
    drawerHygiene.textContent = dict.hygieneNote;
    btnBackRoom.textContent = dict.btnBack;
    btnBuyNow.textContent = dict.btnBuyNow;

    // Menu drawer labels
    setText('menu-products-label', dict.menuProductsLabel);
    setText('menu-scene-label', dict.menuSceneLabel);
    setText('menu-mood-label', dict.menuMoodLabel);
    setText('menu-lang-label', dict.menuLangLabel);
    setText('mood-btn-morning', dict.moodPresetMorning);
    setText('mood-btn-afternoon', dict.moodPresetAfternoon);
    setText('mood-btn-evening', dict.moodPresetEvening);
    setText('menu-line-label', dict.menuLineLabel);
    setText('menu-line-title', dict.menuLineTitle);
    setText('menu-line-desc', dict.menuLineDesc);
    setText('menu-line-cta', dict.menuLineCta);
    setText('menu-notice-label', dict.menuNoticeLabel);
    setText('menu-notice-title', dict.menuNoticeTitle);
    setText('menu-notice-body1', dict.menuNoticeBody1);
    setText('menu-notice-body2', dict.menuNoticeBody2);
    setText('menu-store-link', dict.menuStoreLink);

    // Editorial Showcase, Weekly Updates & Kettle Golden SITE MAP Footer copy
    setText('catalog-kicker', dict.catalogKicker);
    setText('catalog-title', dict.catalogTitle);
    setText('catalog-lead', dict.catalogLead);
    setText('weekly-host-badge', dict.weeklyHostBadge);
    setText('weekly-host-name', dict.weeklyHostName);
    setText('weekly-host-desc', dict.weeklyHostDesc);
    setText('weekly-avatar-btn', dict.weeklyAvatarBtn);
    setText('weekly-kicker', dict.weeklyKicker);
    setText('weekly-title', dict.weeklyTitle);
    setText('footer-sitemap-label', dict.footerSitemap);
    setText('fl-home', dict.footerHome);
    setText('fl-dining', dict.footerDining);
    setText('fl-office', dict.footerOffice);
    setText('fl-gallery', dict.footerGallery);
    setText('fl-weekly', dict.footerWeekly);
    setText('fl-board', dict.footerBoard);
    setText('fl-chiikawa', `CHIIKAWA · ${getProductLoc(PRODUCTS[0]).shortName}`);
    setText('fl-usagi', `USAGI · ${getProductLoc(PRODUCTS[1]).shortName}`);
    setText('fl-hachiware', `HACHIWARE · ${getProductLoc(PRODUCTS[2]).shortName}`);
    setText('fl-bundle', `FULL SET × 3 · ${getProductLoc(PRODUCTS[3]).shortName}`);
    setText('fl-shop', dict.footerShop);
    setText('fl-line', dict.footerLine);
    setText('fl-mood-morning', dict.footerMoodMorning);
    setText('fl-mood-afternoon', dict.footerMoodAfternoon);
    setText('fl-mood-evening', dict.footerMoodEvening);
    setText('fl-policy-1', dict.footerPolicy1);
    setText('fl-policy-2', dict.footerPolicy2);
    setText('fl-policy-3', dict.footerPolicy3);
    setText('footer-copyright', dict.footerCopyright);

    // Sync active language button highlights
    langBtns.forEach((b) => {
      b.classList.toggle('is-active', b.dataset.lang === lang);
    });

    rebuildDynamicProductControls();
    rebuildWeeklyGallery();
    boardController.setLanguage(lang);
    wishController.setLanguage(lang);
    updateMoodLabelOnly();
    updateSceneCopy();
    if (activeLightboxIdx >= 0) renderLightboxContent();

    actionPillLabel.textContent = activeProductId
      ? dict.actionBackRoom
      : dict.actionAllProducts;

    // Re-render open drawer in the new language while keeping current photo selected
    if (activeProductId) {
      const prod = PRODUCTS.find((p) => p.id === activeProductId);
      if (prod) renderDrawerContent(prod, activePhotoIdx);
    }
  }

  function applySceneUI(sceneId) {
    currentScene = sceneId;
    sceneBtns.forEach((b) => {
      b.classList.toggle('is-active', b.dataset.scene === sceneId);
    });
    setNavActive(sceneId);
    updateSceneCopy();
  }

  // Event wiring: Language switcher
  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Event wiring: Scene switcher (Dining Table <-> Office Desk)
  sceneBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetScene = btn.dataset.scene;
      if (targetScene === currentScene) return;
      applySceneUI(targetScene);
      closeMenu();
      onSceneChange(targetScene);
    });
  });

  // Top Pill Nav click handlers (Direct entry to Dining Home / Office Desk / 3D Gallery & Wish Tree / Weekly / Board)
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const target = link.dataset.nav;
      if (target === 'dining' || target === 'office' || target === 'gallery') {
        applySceneUI(target);
        onSceneChange(target);
        scrollToStageTop();
      } else if (target === 'weekly') {
        scrollToWeekly();
      } else if (target === 'board') {
        scrollToBoard();
      }
    });
  });

  // Minimalist Landing Scroll & Vinyl / Menu Quick Links
  if (btnLandingScroll) {
    btnLandingScroll.addEventListener('click', scrollToStageTop);
  }
  if (btnOpenWishTree) {
    btnOpenWishTree.addEventListener('click', () => {
      if (onFocusWishTree) onFocusWishTree();
      openWishDrawer();
    });
  }
  if (btnVinylToggle) {
    btnVinylToggle.addEventListener('click', () => {
      if (onVinylToggle) onVinylToggle();
    });
  }
  if (btnVinylNext) {
    btnVinylNext.addEventListener('click', () => {
      if (onVinylNext) onVinylNext();
    });
  }
  if (menuVinylToggle) {
    menuVinylToggle.addEventListener('click', () => {
      if (onVinylToggle) onVinylToggle();
    });
  }
  if (menuVinylNext) {
    menuVinylNext.addEventListener('click', () => {
      if (onVinylNext) onVinylNext();
    });
  }
  if (menuLinkLanding) {
    menuLinkLanding.addEventListener('click', () => {
      closeMenu();
      scrollToPageTop();
    });
  }
  if (menuLinkOracle) {
    menuLinkOracle.addEventListener('click', () => {
      closeMenu();
      scrollToExploreTab('oracle');
    });
  }
  if (menuLinkGuide) {
    menuLinkGuide.addEventListener('click', () => {
      closeMenu();
      scrollToExploreTab('guide');
    });
  }
  if (menuLinkWeekly) {
    menuLinkWeekly.addEventListener('click', () => {
      closeMenu();
      scrollToWeekly();
    });
  }
  if (menuLinkBoard) {
    menuLinkBoard.addEventListener('click', () => {
      closeMenu();
      scrollToBoard();
    });
  }

  // Scene buttons inside Menu drawer also scroll smoothly into 3D stage
  document.querySelectorAll('.menu-scene-btn').forEach((btn) => {
    btn.addEventListener('click', scrollToStageTop);
  });

  if (btnFrameAvatar) {
    btnFrameAvatar.addEventListener('click', () => {
      hangArtworkOn3DWall(STORE_INFO.avatarImage, 'MARC & POMPOMPURIN · HOME GALLERY');
    });
  }

  // Lightbox navigation & actions
  btnCloseLightbox.addEventListener('click', closeLightbox);
  lightboxBackdrop.addEventListener('click', closeLightbox);
  btnLightboxPrev.addEventListener('click', () => {
    if (activeLightboxIdx < 0) return;
    openLightbox((activeLightboxIdx - 1 + WEEKLY_UPDATES.length) % WEEKLY_UPDATES.length);
  });
  btnLightboxNext.addEventListener('click', () => {
    if (activeLightboxIdx < 0) return;
    openLightbox((activeLightboxIdx + 1) % WEEKLY_UPDATES.length);
  });
  btnLightboxHang.addEventListener('click', () => {
    if (customLightboxItem) {
      hangArtworkOn3DWall(customLightboxItem.src, `${customLightboxItem.tag} · FAN GALLERY`);
      return;
    }
    if (activeLightboxIdx < 0) return;
    const item = WEEKLY_UPDATES[activeLightboxIdx];
    hangArtworkOn3DWall(item.src, `${item.weekCode} · MARC & POMPOMPURIN`);
  });

  btnCloseDrawer.addEventListener('click', () => onResetView());
  btnBackRoom.addEventListener('click', () => onResetView());

  btnActionPill.addEventListener('click', () => {
    if (activeProductId) {
      onResetView();
    } else {
      const hub = document.getElementById('explore-hub');
      if (hub) hub.scrollIntoView({ behavior: 'smooth' });
      else if (catalogSection) catalogSection.scrollIntoView({ behavior: 'smooth' });
    }
  });

  if (floatingMenuFab) {
    floatingMenuFab.addEventListener('click', () => {
      if (menuDrawer.classList.contains('is-open')) closeMenu();
      else openMenu();
    });
  }

  // Footer interactive SITE MAP buttons & Back-to-Top white circle
  if (btnScrollTop) {
    btnScrollTop.addEventListener('click', scrollToPageTop);
  }

  document.querySelectorAll('[data-footer-action="home"]').forEach((el) => {
    el.addEventListener('click', () => {
      scrollToPageTop();
      onResetView();
    });
  });

  document.querySelectorAll('[data-footer-action="oracle"]').forEach((el) => {
    el.addEventListener('click', () => scrollToExploreTab('oracle'));
  });

  document.querySelectorAll('[data-footer-action="guide"]').forEach((el) => {
    el.addEventListener('click', () => scrollToExploreTab('guide'));
  });

  document.querySelectorAll('[data-footer-action="weekly"]').forEach((el) => {
    el.addEventListener('click', scrollToWeekly);
  });

  document.querySelectorAll('[data-footer-action="board"]').forEach((el) => {
    el.addEventListener('click', scrollToBoard);
  });

  document.querySelectorAll('[data-footer-scene]').forEach((el) => {
    el.addEventListener('click', () => {
      const targetScene = el.dataset.footerScene;
      scrollToStageTop();
      if (targetScene !== currentScene) {
        applySceneUI(targetScene);
        onSceneChange(targetScene);
      }
    });
  });

  document.querySelectorAll('[data-footer-product]').forEach((el) => {
    el.addEventListener('click', () => {
      scrollToStageTop();
      onSelectProduct(el.dataset.footerProduct);
    });
  });

  document.querySelectorAll('[data-footer-mood]').forEach((el) => {
    el.addEventListener('click', () => {
      scrollToStageTop();
      applyMoodUI(el.dataset.footerMood);
    });
  });

  // Menu drawer handlers
  function openMenu() {
    menuDrawer.classList.add('is-open');
    menuBackdrop.classList.add('is-open');
    menuDrawer.setAttribute('aria-hidden', 'false');
    if (floatingMenuFab) floatingMenuFab.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    menuDrawer.classList.remove('is-open');
    menuBackdrop.classList.remove('is-open');
    menuDrawer.setAttribute('aria-hidden', 'true');
    if (floatingMenuFab) floatingMenuFab.setAttribute('aria-expanded', 'false');
  }

  btnCloseMenu.addEventListener('click', closeMenu);
  menuBackdrop.addEventListener('click', closeMenu);

  // Warmth/Lighting Mood Meter
  function applyMoodUI(val) {
    currentMoodVal = Math.max(0, Math.min(100, Number(val)));
    warmthSlider.value = String(currentMoodVal);
    meterFill.style.height = `${Math.max(10, currentMoodVal)}%`;
    updateMoodLabelOnly();
    onMoodChange(currentMoodVal / 100);
  }

  warmthSlider.addEventListener('input', (e) => applyMoodUI(e.target.value));

  meterBulb.addEventListener('click', () => {
    if (currentMoodVal < 38) applyMoodUI(55);
    else if (currentMoodVal < 72) applyMoodUI(92);
    else applyMoodUI(20);
  });

  moodPresetBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyMoodUI(btn.dataset.mood));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (activeLightboxIdx >= 0 || customLightboxItem) closeLightbox();
      else if (wishController.isOpen()) wishController.close();
      else if (menuDrawer.classList.contains('is-open')) closeMenu();
      else if (activeProductId) onResetView();
    } else if (activeLightboxIdx >= 0 && e.key === 'ArrowLeft') {
      openLightbox((activeLightboxIdx - 1 + WEEKLY_UPDATES.length) % WEEKLY_UPDATES.length);
    } else if (activeLightboxIdx >= 0 && e.key === 'ArrowRight') {
      openLightbox((activeLightboxIdx + 1) % WEEKLY_UPDATES.length);
    }
  });

  function setNavActive(id) {
    navLinks.forEach((l) => {
      l.classList.toggle('is-active', l.dataset.nav === id);
    });
  }

  function renderDrawerContent(product, photoIdx = 0) {
    const dict = t();
    const loc = getProductLoc(product);

    Array.from(variantSwitcher.children).forEach((tab) => {
      tab.classList.toggle('is-active', tab.dataset.productId === product.id);
    });

    drawerBadge.textContent = loc.badgeText;
    drawerStock.textContent = loc.stockLabel;
    drawerVariantLabel.textContent = loc.variantLabel;
    drawerTitle.textContent = loc.title;
    drawerSubtitle.textContent = loc.subtitle;
    drawerPrice.textContent = `NT$${product.price.toLocaleString()}`;
    btnBuyNow.href = product.storeUrl || STORE_INFO.storeUrl;

    if (product.originalPrice) {
      const saved = (product.originalPrice - product.price).toLocaleString();
      drawerOriginalPrice.textContent = `NT$${product.originalPrice.toLocaleString()}`;
      drawerOriginalPrice.style.display = 'inline';
      drawerSaveTag.textContent =
        currentLang === 'ja' ? `NT$${saved} お得` : `${dict.savePrefix}${saved}`;
      drawerSaveTag.style.display = 'inline';
    } else {
      drawerOriginalPrice.style.display = 'none';
      drawerSaveTag.style.display = 'none';
    }

    drawerDesc.textContent = loc.description;

    drawerSpecs.innerHTML = loc.specs
      .map(
        (s) =>
          `<div class="spec-card"><div class="spec-label">${s.label}</div><div class="spec-value">${s.value}</div></div>`
      )
      .join('');

    drawerFeatures.innerHTML = loc.features.map((f) => `<li>${f}</li>`).join('');

    const setPhoto = (idx) => {
      const safeIdx = idx < product.images.length ? idx : 0;
      activePhotoIdx = safeIdx;
      const src = product.images[safeIdx];
      const cap = loc.captions[safeIdx] || '';
      galleryMainImg.src = src;
      galleryMainImg.alt = cap;
      galleryCaption.textContent = cap;
      Array.from(galleryThumbs.children).forEach((el, i) => {
        el.classList.toggle('is-active', i === safeIdx);
      });
    };

    galleryThumbs.innerHTML = '';
    product.images.forEach((src, idx) => {
      const cap = loc.captions[idx] || '';
      const tBtn = document.createElement('button');
      tBtn.type = 'button';
      tBtn.className = 'gallery-thumb';
      tBtn.title = cap;
      tBtn.innerHTML = `<img src="${src}" alt="${cap}" loading="lazy" />`;
      tBtn.addEventListener('click', () => setPhoto(idx));
      galleryThumbs.appendChild(tBtn);
    });
    setPhoto(photoIdx);
  }

  function openProductDrawer(product) {
    activeProductId = product.id;
    setNavActive(product.id);
    heroCaption.classList.add('is-faded');

    renderDrawerContent(product, 0);

    productDrawer.classList.add('is-open');
    productDrawer.setAttribute('aria-hidden', 'false');
    actionPillLabel.textContent = t().actionBackRoom;
    actionPillIcon.textContent = '↺';
    updateSceneCopy();
  }

  function closeProductDrawer() {
    activeProductId = null;
    setNavActive(currentScene);
    heroCaption.classList.remove('is-faded');
    productDrawer.classList.remove('is-open');
    productDrawer.setAttribute('aria-hidden', 'true');
    actionPillLabel.textContent = t().actionAllProducts;
    actionPillIcon.textContent = '↓';
    updateSceneCopy();
  }

  function showHoverTooltip(product, clientX, clientY) {
    const loc = getProductLoc(product);
    tooltipName.textContent = loc.shortName;
    tooltipPrice.textContent = `NT$${product.price.toLocaleString()}`;
    hoverTooltip.style.left = `${clientX}px`;
    hoverTooltip.style.top = `${clientY}px`;
    hoverTooltip.classList.add('is-visible');
  }

  function hideHoverTooltip() {
    hoverTooltip.classList.remove('is-visible');
  }

  function hideIntro() {
    introVeil.classList.add('is-hidden');
  }

  // Initialize default language, scene & warm morning mood
  applyLanguage('zh');
  applySceneUI('dining');
  applyMoodUI(28);

  function showCustomTooltip(label, priceOrHint, clientX, clientY) {
    tooltipName.textContent = label;
    tooltipPrice.textContent = priceOrHint;
    hoverTooltip.style.left = `${clientX}px`;
    hoverTooltip.style.top = `${clientY}px`;
    hoverTooltip.classList.add('is-visible');
  }

  function openGalleryArtwork(artworkIdx) {
    if (artworkIdx === -1) {
      openCustomPhotoLightbox({
        src: STORE_INFO.avatarImage,
        weekCode: 'PERSONAL',
        tag: 'Marc & Pompompurin',
        title: t().weeklyHostName,
        caption: t().weeklyHostDesc,
      });
    } else {
      openLightbox(artworkIdx);
    }
  }

  function openWishDrawer() {
    closeProductDrawer();
    heroCaption.classList.add('is-faded');
    wishController.open();
  }

  function closeWishDrawer() {
    wishController.close();
    if (!activeProductId) heroCaption.classList.remove('is-faded');
  }

  return {
    openProductDrawer,
    closeProductDrawer,
    showHoverTooltip,
    showCustomTooltip,
    hideHoverTooltip,
    openGalleryArtwork,
    openWishDrawer,
    closeWishDrawer,
    applySceneUI,
    applyMoodUI,
    scrollToStageTop,
    updateVinylUI,
    getStrings: () => t(),
    hideIntro,
  };
}
