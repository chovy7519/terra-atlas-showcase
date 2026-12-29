(() => {
  const DATA = window.TERRA_PORTFOLIO;
  if (!DATA) return;

  const I18N = {
    zh: {
      navCinema: '视觉故事板',
      navGallery: '镜头画廊',
      navArch: '技术管线',
      heroKicker: 'TERRA ATLAS // 3D 移动城邦视觉作品集',
      heroTitle: '泰拉巨构 · 影像视觉作品集',
      heroDesc:
        '围绕「可停泊 / 可迁徙移动城邦」构建的 3D 大战略沙盘与离线程序化世界管线。以高清实拍关键帧、分幕交互式故事板与轻量动态预览呈现《孤星 · 特里蒙》与《切尔诺伯格逼近龙门》两部原生 2K60 长片及 G0–Phase 5 工程实证。',
      modeStoryboard: '高清分幕帧',
      modeReel: '动态高光预览',
      modeCover: '主视觉封面',
      autoplayStart: '自动巡览',
      autoplayStop: '暂停巡览',
      zoomBtn: '高清大图',
      copyLink: '复制本幕链接',
      copiedToast: '已复制当前分幕链接到剪贴板',
      chaptersTitle: '分幕与高光坐标',
      galleryKicker: 'VISUAL BREAKDOWN // 成片分镜与全镜总览',
      galleryTitle: '镜头帧拆解与全镜接触表',
      filterAll: '全部',
      filterSheets: '全镜总览 / 封面',
      filterEp02: '孤星 · 特里蒙',
      filterEp01: '龙门 · 切尔诺伯格',
      filterTech: 'PCG 与引擎里程碑',
      archKicker: 'ADR-004 & ADR-005 // HYBRID PRODUCTION PIPELINE',
      archTitle: '离线确定性 PCG 与双引擎混合制片架构',
      archSteps: [
        {
          num: '01 // OFFLINE PCG',
          title: 'Python + Taichi CUDA + Blender bpy',
          desc: '真实 Copernicus 30m DEM 高程、水力侵蚀、张量场路网、OBB 地块与 YAML 跨文明建筑文法全部离线确定性编译，产物 SHA-256 锁定。',
        },
        {
          num: '02 // SURFACE SANDBOX',
          title: 'Godot 4.8 Forward+ 地表沙盘',
          desc: '自研 GPU Clipmap（827 FPS）、L5 三级 LOD 与 1-DC 远景公告板、参数化履带底盘起航与四态分析白模，沉淀为未来可玩游戏底座。',
        },
        {
          num: '03 // HERO OPTICS',
          title: 'Blender 5.3 Cycles OptiX 英雄镜',
          desc: '承接地下 -3000m 静滞所、+240m 首次空战、+5000m 万星园、+6152.31m 折射星荚与近地轨道大气散射；双端统一 AgX 色彩管理。',
        },
        {
          num: '04 // COMPOSITING',
          title: 'MotionHarness 60fps 同构合成',
          desc: 'Godot 与 Blender 导出同构 60fps 3D 锚点 JSON 与前景 Object-ID 遮罩，统一驱动动态 HUD、海拔标尺、声波示波器与鼓点剪辑。',
        },
      ],
      msPhase: '里程碑',
      msName: '交付主题',
      msScope: '核心能力与画面突破',
      msMetric: '实测指标',
      jumpScene: '在故事板中查看本幕',
      closeBtn: '关闭',
      prevBtn: '上一张',
      nextBtn: '下一张',
      creditsLead: '作者：风之 · 工具：Gemini · TRAE',
      creditsSub: '完整源代码与原生 2K60 视频母版维护于本地与私有仓库；本公开作品集以轻量高清图文与交互式分幕故事板呈现。',
      disclaimer:
        '非商用同人可视化研究与个人作品集展示。原始世界观、剧情原典、角色立绘、CG 与音乐著作权均归属鹰角网络《明日方舟》官方；高程数据源自 Copernicus DEM GLO-30 (EU / ESA)；采用 Godot 4.8 (MIT)、Blender 5.3 (GPL)、Poly Haven CC0 与 SIL OFL 字体构建。',
    },
    en: {
      navCinema: 'Storyboard',
      navGallery: 'Gallery',
      navArch: 'Pipeline',
      heroKicker: 'TERRA ATLAS // 3D MOBILE-CITY VISUAL PORTFOLIO',
      heroTitle: 'Terra Atlas · Visual Film Portfolio',
      heroDesc:
        'A 3D mobile-city grand strategy sandbox & deterministic offline procedural worldbuilding pipeline. Explore Lone Trail (Trimounts) & Chernobog Approaching Lungmen through interactive HD frame storyboards, animated highlight reels, full contact sheets & G0–Phase 5 benchmarks.',
      modeStoryboard: 'HD Frame',
      modeReel: 'Animated Reel',
      modeCover: 'Key Visual',
      autoplayStart: 'Auto Tour',
      autoplayStop: 'Pause Tour',
      zoomBtn: 'Fullscreen',
      copyLink: 'Copy Scene Link',
      copiedToast: 'Copied scene link to clipboard',
      chaptersTitle: 'Acts & Scene Frames',
      galleryKicker: 'VISUAL BREAKDOWN // FINAL FRAMES & CONTACT SHEETS',
      galleryTitle: 'Shot-by-Shot Gallery & Contact Sheets',
      filterAll: 'All',
      filterSheets: 'Contact Sheets & Cover',
      filterEp02: 'Lone Trail · Trimounts',
      filterEp01: 'Lungmen · Chernobog',
      filterTech: 'PCG & Engine Milestones',
      archKicker: 'ADR-004 & ADR-005 // HYBRID PRODUCTION PIPELINE',
      archTitle: 'Deterministic Offline PCG & Hybrid Cinema Architecture',
      archSteps: [
        {
          num: '01 // OFFLINE PCG',
          title: 'Python + Taichi CUDA + Blender bpy',
          desc: 'Copernicus 30m DEM, hydraulic erosion, tensor-field roads, OBB subdivision & cross-faction YAML grammars compile offline into SHA-256 artifacts.',
        },
        {
          num: '02 // SURFACE SANDBOX',
          title: 'Godot 4.8 Forward+ Surface Engine',
          desc: 'Custom GPU Clipmap (827 FPS), L5 3-tier LOD + 1-DC impostor, parametric tracked chassis departure & 4 analytical maquette modes.',
        },
        {
          num: '03 // HERO OPTICS',
          title: 'Blender 5.3 Cycles OptiX Hero Plates',
          desc: '-3000m Hall of Stasis, +240m aerial combat, +5000m Galleria Stellaria, +6152.31m refractive Starpod lensing & LEO atmosphere under unified AgX.',
        },
        {
          num: '04 // COMPOSITING',
          title: 'MotionHarness 60fps Isomorphic HUD',
          desc: 'Identical 60fps 3D anchor JSON & Object-ID mattes from Godot and Blender drive kinetic telemetry, altitude rails, oscilloscopes & beat-synced VFX.',
        },
      ],
      msPhase: 'Milestone',
      msName: 'Deliverable',
      msScope: 'Technical Scope & Visual Breakthroughs',
      msMetric: 'Verified Benchmark',
      jumpScene: 'View Scene in Storyboard',
      closeBtn: 'Close',
      prevBtn: 'Prev',
      nextBtn: 'Next',
      creditsLead: 'Created by Fengzhi (风之) · Built with Gemini & TRAE',
      creditsSub: 'Core source code and full 2K60 video masters are archived privately; this public showcase presents lightweight HD stills, contact sheets & animated highlight reels.',
      disclaimer:
        'Non-commercial fan-inspired visualization study & technical portfolio. Original lore, story CGs, portraits, and OST belong to Hypergryph / Arknights. Elevation derived from Copernicus DEM GLO-30 (EU/ESA). Powered by Godot 4.8 (MIT), Blender 5.3 (GPL), Poly Haven CC0 & SIL OFL fonts.',
    },
  };

  let state = {
    lang: localStorage.getItem('terra_lang') || 'zh',
    filmId: 'ep02',
    chapterIdx: 0,
    stageMode: 'storyboard', // 'storyboard' | 'reel' | 'cover'
    autoplayTimer: null,
    filter: 'all',
    lightboxList: [],
    lightboxIdx: 0,
  };

  const $ = (sel) => document.querySelector(sel);

  function getFilm(id = state.filmId) {
    return DATA.films.find((f) => f.id === id) || DATA.films[0];
  }

  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function stopAutoplay() {
    if (state.autoplayTimer) {
      clearInterval(state.autoplayTimer);
      state.autoplayTimer = null;
    }
    updateAutoplayBtn();
  }

  function updateAutoplayBtn() {
    const btn = $('#autoplay-btn');
    if (!btn) return;
    const t = I18N[state.lang];
    btn.textContent = state.autoplayTimer ? `❚❚ ${t.autoplayStop}` : `▶ ${t.autoplayStart}`;
    btn.classList.toggle('primary', Boolean(state.autoplayTimer));
  }

  function toggleAutoplay() {
    if (state.autoplayTimer) {
      stopAutoplay();
      return;
    }
    state.stageMode = 'storyboard';
    renderStage();
    state.autoplayTimer = setInterval(() => {
      const film = getFilm();
      selectChapter((state.chapterIdx + 1) % film.chapters.length, { keepAutoplay: true });
    }, 4200);
    updateAutoplayBtn();
  }

  function applyStaticI18n() {
    const t = I18N[state.lang];
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) el.textContent = t[key];
    });
    $('#lang-toggle').textContent = state.lang === 'zh' ? 'EN / 中文' : '中文 / EN';
    updateAutoplayBtn();

    $('#arch-grid').innerHTML = t.archSteps
      .map(
        (s) => `
      <article class="arch-step">
        <div class="arch-num">${s.num}</div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
      </article>`
      )
      .join('');

    $('#milestone-tbody').innerHTML = DATA.milestones
      .map(
        (m) => `
      <tr>
        <td class="phase-tag">${m.phase}</td>
        <td><strong>${m.name[state.lang]}</strong></td>
        <td>${m.scope[state.lang]}</td>
        <td class="metric-cell">${m.metric}</td>
      </tr>`
      )
      .join('');
  }

  function renderFilmSwitcher() {
    const container = $('#film-switcher');
    container.innerHTML = DATA.films
      .map((f) => {
        const active = f.id === state.filmId ? 'active' : '';
        return `
        <button class="film-tab ${active}" data-film-id="${f.id}" type="button">
          <img class="film-tab-thumb" src="${f.poster}" alt="${f.shortTitle[state.lang]}" loading="eager">
          <div class="film-tab-meta">
            <div class="film-tab-code"><span>${f.code}</span></div>
            <div class="film-tab-title">${f.shortTitle[state.lang]}</div>
            <div class="film-tab-sub">${f.subtitle[state.lang]}</div>
          </div>
          <span class="film-tab-dur">${f.durationText}</span>
        </button>`;
      })
      .join('');

    container.querySelectorAll('.film-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-film-id');
        if (id !== state.filmId) {
          loadFilm(id, 0);
        }
      });
    });
  }

  function renderStage() {
    const film = getFilm();
    const ch = film.chapters[state.chapterIdx] || film.chapters[0];
    const img = $('#stage-image');
    const modeBtns = document.querySelectorAll('[data-stage-mode]');

    modeBtns.forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-stage-mode') === state.stageMode);
    });

    if (state.stageMode === 'reel') {
      img.src = film.previewGif;
      img.alt = `${film.shortTitle[state.lang]} Highlight Reel`;
      img.style.objectFit = 'contain';
      $('#stage-pill').textContent = `ANIMATED HIGHLIGHT REEL // ${film.durationText}`;
      $('#stage-note').textContent = film.highlights[state.lang];
    } else if (state.stageMode === 'cover') {
      img.src = film.coverPoster;
      img.alt = `${film.shortTitle[state.lang]} Key Visual`;
      img.style.objectFit = 'contain';
      $('#stage-pill').textContent = `KEY VISUAL COVER // ${film.year}`;
      $('#stage-note').textContent = film.subtitle[state.lang];
    } else {
      img.src = ch.img;
      img.alt = ch[state.lang];
      img.style.objectFit = 'cover';
      $('#stage-pill').textContent = `${ch.act} · ${ch.time} · ${ch.engine}`;
      $('#stage-note').textContent = ch.note[state.lang];
    }

    $('#telemetry-badge').textContent = `${ch.act} // ${ch.metric}`;
    $('#telemetry-scene').textContent = `${ch.time} · ${ch[state.lang]}`;
    $('#frame-counter').textContent = `${String(state.chapterIdx + 1).padStart(2, '0')} / ${String(film.chapters.length).padStart(2, '0')}`;

    document.querySelectorAll('.chapter-item').forEach((el, i) => {
      el.classList.toggle('active', i === state.chapterIdx);
    });
  }

  function renderFilmDetails() {
    const film = getFilm();
    document.body.setAttribute('data-theme', film.theme);

    $('#film-title').textContent = film.title[state.lang];
    $('#film-synopsis').textContent = film.synopsis[state.lang];
    $('#film-highlights').textContent = film.highlights[state.lang];
    $('#chapter-count').textContent = `${film.chapters.length} ${state.lang === 'zh' ? '关键帧' : 'FRAMES'}`;

    $('#specs-grid').innerHTML = film.specs
      .map(
        (s) => `
      <div class="spec-box">
        <div class="k">${s.k[state.lang]}</div>
        <div class="v">${s.v}</div>
      </div>`
      )
      .join('');

    renderChapters();
    renderStage();
  }

  function renderChapters() {
    const film = getFilm();
    const list = $('#chapter-list');
    list.innerHTML = film.chapters
      .map(
        (c, idx) => `
      <button class="chapter-item ${idx === state.chapterIdx ? 'active' : ''}" data-idx="${idx}" type="button">
        <span class="chapter-time">${c.time}</span>
        <div class="chapter-body">
          <div class="chapter-tags">
            <span>${c.act}</span>
            <span class="eng">${c.engine}</span>
          </div>
          <div class="chapter-name">${c[state.lang]}</div>
        </div>
      </button>`
      )
      .join('');

    list.querySelectorAll('.chapter-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectChapter(parseInt(btn.getAttribute('data-idx'), 10));
      });
    });
  }

  function selectChapter(idx, { keepAutoplay = false } = {}) {
    if (!keepAutoplay) stopAutoplay();
    const film = getFilm();
    state.chapterIdx = (idx + film.chapters.length) % film.chapters.length;
    state.stageMode = 'storyboard';
    renderStage();
    updateUrl();
  }

  function loadFilm(filmId, chapterIdx = 0) {
    stopAutoplay();
    state.filmId = filmId;
    const film = getFilm(filmId);
    state.chapterIdx = Math.max(0, Math.min(chapterIdx, film.chapters.length - 1));
    state.stageMode = 'storyboard';
    renderFilmSwitcher();
    renderFilmDetails();
    updateUrl();
  }

  function updateUrl() {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('ep', state.filmId);
      url.searchParams.set('ch', String(state.chapterIdx + 1));
      window.history.replaceState({}, '', url);
    } catch (_) {}
  }

  function renderGallery() {
    const items = DATA.gallery.filter(
      (g) => state.filter === 'all' || g.category === state.filter
    );
    state.lightboxList = items;
    const grid = $('#gallery-grid');
    grid.innerHTML = items
      .map(
        (g, i) => `
      <article class="shot-card" data-gidx="${i}">
        <div class="shot-thumb-wrap">
          <img src="${g.src}" alt="${g.title[state.lang]}" loading="lazy">
          <span class="shot-badge">${g.engine}</span>
        </div>
        <div class="shot-info">
          <h4>${g.title[state.lang]}</h4>
          <p>${g.desc[state.lang]}</p>
        </div>
      </article>`
      )
      .join('');

    grid.querySelectorAll('.shot-card').forEach((card) => {
      card.addEventListener('click', () => {
        openLightbox(parseInt(card.getAttribute('data-gidx'), 10));
      });
    });

    document.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.getAttribute('data-filter') === state.filter);
    });
  }

  function openLightbox(idx, customList = null) {
    if (customList) state.lightboxList = customList;
    if (!state.lightboxList.length) return;
    state.lightboxIdx = (idx + state.lightboxList.length) % state.lightboxList.length;
    const item = state.lightboxList[state.lightboxIdx];
    $('#lightbox-img').src = item.src;
    $('#lightbox-img').alt = item.title[state.lang];
    $('#lightbox-title').textContent = `${item.title[state.lang]}  [${item.engine}]`;
    $('#lightbox-desc').textContent = item.desc[state.lang];

    const jumpBtn = $('#lightbox-jump');
    if (item.filmId && typeof item.chapterIdx === 'number') {
      jumpBtn.style.display = 'inline-flex';
      jumpBtn.onclick = () => {
        closeLightbox();
        $('#cinema').scrollIntoView({ behavior: 'smooth' });
        loadFilm(item.filmId, item.chapterIdx);
      };
    } else {
      jumpBtn.style.display = 'none';
    }

    $('#lightbox').classList.add('open');
  }

  function openCurrentStageLightbox() {
    const film = getFilm();
    const list = film.chapters.map((c, idx) => ({
      src: c.img,
      engine: `${c.act} · ${c.time} · ${c.engine}`,
      title: { zh: c.zh, en: c.en },
      desc: c.note,
      filmId: film.id,
      chapterIdx: idx,
    }));
    openLightbox(state.chapterIdx, list);
  }

  function closeLightbox() {
    $('#lightbox').classList.remove('open');
  }

  function initEvents() {
    $('#lang-toggle').addEventListener('click', () => {
      state.lang = state.lang === 'zh' ? 'en' : 'zh';
      localStorage.setItem('terra_lang', state.lang);
      applyStaticI18n();
      renderFilmSwitcher();
      renderFilmDetails();
      renderGallery();
    });

    document.querySelectorAll('[data-stage-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAutoplay();
        state.stageMode = btn.getAttribute('data-stage-mode');
        renderStage();
      });
    });

    $('#stage-prev').addEventListener('click', () => selectChapter(state.chapterIdx - 1));
    $('#stage-next').addEventListener('click', () => selectChapter(state.chapterIdx + 1));
    $('#stage-image').addEventListener('click', () => {
      if (state.stageMode === 'storyboard') openCurrentStageLightbox();
    });
    $('#zoom-btn').addEventListener('click', openCurrentStageLightbox);
    $('#autoplay-btn').addEventListener('click', toggleAutoplay);

    $('#copy-ts-btn').addEventListener('click', () => {
      const url = new URL(window.location.href);
      url.searchParams.set('ep', state.filmId);
      url.searchParams.set('ch', String(state.chapterIdx + 1));
      navigator.clipboard?.writeText(url.toString()).then(
        () => showToast(I18N[state.lang].copiedToast),
        () => showToast(url.toString())
      );
    });

    document.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.filter = pill.getAttribute('data-filter');
        renderGallery();
      });
    });

    $('#lightbox-close').addEventListener('click', closeLightbox);
    $('#lightbox-prev').addEventListener('click', () => openLightbox(state.lightboxIdx - 1));
    $('#lightbox-next').addEventListener('click', () => openLightbox(state.lightboxIdx + 1));
    $('#lightbox').addEventListener('click', (e) => {
      if (e.target.id === 'lightbox') closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if ($('#lightbox').classList.contains('open')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') openLightbox(state.lightboxIdx - 1);
        if (e.key === 'ArrowRight') openLightbox(state.lightboxIdx + 1);
      } else {
        if (e.key === 'ArrowLeft') selectChapter(state.chapterIdx - 1);
        if (e.key === 'ArrowRight') selectChapter(state.chapterIdx + 1);
      }
    });
  }

  // Boot from query params (?ep=ep01&ch=6)
  const params = new URLSearchParams(window.location.search);
  const initialEp = params.get('ep') === 'ep01' ? 'ep01' : 'ep02';
  const initialCh = Math.max(0, (parseInt(params.get('ch') || '1', 10) || 1) - 1);

  applyStaticI18n();
  initEvents();
  loadFilm(initialEp, initialCh);
  renderGallery();
})();
