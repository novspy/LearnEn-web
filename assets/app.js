'use strict';

(() => {
  function bootApp() {
  const main = document.querySelector('#main');
  const upper = window.CURRICULUM;
  const lower = window.LOWER_CURRICULUM;
  const practice = window.islandPractice;
  if (!upper?.units.length || !lower?.units.length || !practice || !window.EXAM_BANK || !window.LOWER_EXAM_BANK) {
    main.textContent = '课程未能加载，请刷新页面重试。';
    return;
  }

  const {
    modes, examMinutes, examSize, normalize, unitEntries, buildEntries, shuffle,
    samplePractice, sampleChallenge, sampleExam, pointLabel,
  } = practice;
  const defaultUnitIcons = ['landmark', 'users', 'heart', 'wallet', 'rocket', 'leaf'];
  const defaultBook = 'upper';
  const bookCatalog = [
    ...['一', '二', '三', '四', '五'].flatMap((name, index) => ['a', 'b'].map((term) => {
      const grade = index + 1;
      const code = grade + term.toUpperCase();
      const preparatory = grade <= 2;
      return {
        id: 'g' + grade + term,
        label: name + '年级' + (term === 'a' ? '上册' : '下册'),
        edition: '人教版 PEP · ' + name + '年级英语' + (preparatory ? '（预备级）' : ''),
        kicker: preparatory ? 'PEP 预备级' : '教材同步复习',
        sourceLabel: preparatory ? 'PEP 预备级教材说明' : '教材目录与配套资源',
        curriculum: window['CURRICULUM_' + code],
        examBank: window['EXAM_BANK_' + code],
        icons: term === 'a' ? ['users', 'timer', 'heart', 'bookSpark', 'landmark', 'leaf']
          : ['timer', 'leaf', 'clipboard', 'heart', 'users', 'bookSpark'],
      };
    })),
    {
      id: 'upper',
      aliases: ['g6a'],
      label: '六年级上册',
      edition: '人教版 PEP · 六年级英语',
      kicker: '新版教材同步复习',
      curriculum: upper,
      examBank: window.EXAM_BANK,
      icons: ['landmark', 'users', 'heart', 'wallet', 'rocket', 'leaf'],
    },
    {
      id: 'lower',
      aliases: ['g6b'],
      label: '六年级下册',
      edition: '人教版 PEP · 六年级英语',
      kicker: '新版六下主题预习',
      description: '从下册主题入手，练词汇、拼写、句型和阅读。',
      mapSubtitle: '选择一个主题开始预习。',
      isTheme: true,
      note: '六年级下册为新版主题预习，依据人教社公开介绍和可查配套资料编写。教学顺序与词表以正式教材为准。',
      sourceLabel: '新版教材主题来源',
      curriculum: lower,
      examBank: window.LOWER_EXAM_BANK,
      icons: ['users', 'bookSpark', 'volume', 'rocket', 'clipboard'],
    },
    ...['七', '八', '九'].flatMap((name, index) => ['a', 'b'].map((term) => {
      const grade = index + 7;
      const code = grade + term.toUpperCase();
      const preview = code === '9B';
      return {
        id: 'g' + grade + term,
        label: name + '年级' + (term === 'a' ? '上册' : '下册'),
        edition: '人教版 · ' + name + '年级英语',
        kicker: preview ? '新版九下主题预习' : '人教版初中英语',
        isJunior: true,
        note: preview
          ? '九年级下册按公开单元目录做主题预习。词汇和练习范围以正式教材为准。'
          : '按人教版初中英语新版单元编排。词汇为核心词和主题拓展，例句与练习为自编。',
        curriculum: window['CURRICULUM_' + code],
        examBank: window['EXAM_BANK_' + code],
      };
    })),
    ...(Array.isArray(window.LEARN_EN_EXTRA_BOOKS) ? window.LEARN_EN_EXTRA_BOOKS : []),
  ].filter((item) => item?.id && item.curriculum?.units?.length && Array.isArray(item.examBank));

  const books = Object.fromEntries(bookCatalog.map((item) => [
    item.id,
    {
      ...item.curriculum,
      id: item.id,
      label: item.label,
      edition: item.edition || `人教版 PEP · ${item.label}`,
      kicker: item.kicker || '教材同步复习',
      description: item.description || '按课本学词汇，练拼写、句型和阅读。',
      mapSubtitle: item.mapSubtitle || '选择课本单元，开始今天的练习。',
      isTheme: Boolean(item.isTheme),
      isJunior: Boolean(item.isJunior),
      unitPrefix: item.unitPrefix || (item.isTheme ? '主题' : 'Unit'),
      unitShortKind: item.unitShortKind || (item.isTheme ? '主题' : '单元'),
      unitKind: item.unitKind || (item.isTheme ? '预习主题' : '课本单元'),
      challengeTitle: item.challengeTitle || (item.isTheme ? '主题挑战' : '单元挑战'),
      note: item.note || '',
      sourceLabel: item.sourceLabel || '教材目录与配套资源',
      icons: item.icons?.length ? item.icons : defaultUnitIcons,
      entries: buildEntries(item.curriculum.units, item.examBank),
    },
  ]));
  const bookAliases = new Map(bookCatalog.flatMap((item) => [
    [item.id, item.id],
    ...(item.aliases || []).map((alias) => [alias, item.id]),
  ]));
  const unitBooks = new Map(Object.entries(books).flatMap(([book, data]) => data.units.map((unit) => [unit.id, book])));
  const icon = window.islandIcon;
  const rewardRules = window.islandStars;
  // Older cached pages have the original row of book links.
  const oldSwitcher = document.querySelector('nav.book-switch');
  if (oldSwitcher) {
    const label = document.createElement('label');
    label.className = 'book-switch';
    label.innerHTML = '<span>练习学期</span><select id="semester-picker" name="semester"></select>';
    oldSwitcher.replaceWith(label);
  }
  const bookSwitch = document.querySelector('#semester-picker');
  const editionLabel = document.querySelector('#edition-label');
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  const storageKey = 'english-island-pep6a-v1';
  const questionTypes = { choice: '选择题', listen: '听力', order: '句子排序', write: '书写题' };
  const resetDialog = document.querySelector('#reset-dialog');
  let data = loadState() || emptyState();
  let state;
  let units;
  let entries;
  let route;
  let quiz;
  let timer;
  let unmountPaper;
  let unmountRewards;
  let renderedHash;
  let rewardReturn;
  let pendingScopeFocus = null;

  document.querySelectorAll('[data-icon]').forEach((node) => {
    node.innerHTML = icon(node.dataset.icon);
  });
  if (globalThis.LEARN_EN_VERSION) {
    const version = document.querySelector('#app-version');
    version.textContent = `版本 ${globalThis.LEARN_EN_VERSION}`;
    version.hidden = false;
  }
  function escape(value) {
    const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(value ?? '').replace(/[&<>"']/g, (char) => entities[char]);
  }

  function resolveBook(segment, fallback = defaultBook) {
    return bookAliases.get(segment) || fallback;
  }

  function emptyState() {
    const base = { ...readProgress(null), activeBook: defaultBook, resetId: null, rewardStars: rewardRules.readState() };
    for (const bookId of Object.keys(books)) {
      if (bookId !== defaultBook) base[bookId] = readProgress(null);
    }
    return base;
  }

  function readProgress(saved, book) {
    const progress = {
      units: saved?.units && typeof saved.units === 'object' ? saved.units : {},
      mistakes: saved?.mistakes && typeof saved.mistakes === 'object' ? saved.mistakes : {},
      lastUnit: saved?.lastUnit ?? null,
      daily: saved?.daily && typeof saved.daily === 'object' ? saved.daily : {},
      vocabulary: saved?.vocabulary && typeof saved.vocabulary === 'object' ? saved.vocabulary : {},
      papers: saved?.papers && typeof saved.papers === 'object' ? saved.papers : {},
      answers: saved?.answers && typeof saved.answers === 'object' ? saved.answers : {},
    };
    if (!saved || !book || saved.answers) return progress;

    for (const { key, skill, vocab } of book.entries) {
      const oldSpelling = saved.spelling?.[key];
      if (typeof oldSpelling === 'boolean') progress.answers[key] = oldSpelling;
      else if (progress.mistakes[key]) progress.answers[key] = readMistake(progress.mistakes[key]).streak === 1;
      else if (skill === 'spell' && Object.hasOwn(progress.vocabulary, vocab)) progress.answers[key] = true;
    }
    for (const unit of book.units) {
      const result = progress.units[unit.id]?.result;
      const originalTotal = unit.questions.length;
      if (result?.correct === originalTotal && (result.total ?? originalTotal) === originalTotal) {
        for (const { key } of unitEntries(unit)) progress.answers[key] ??= true;
      }
    }
    return progress;
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (!saved) return null;
      const loaded = {
        ...readProgress(saved, books[defaultBook]),
        activeBook: resolveBook(saved.activeBook, defaultBook),
        resetId: saved.resetId ?? null,
        rewardStars: rewardRules.readState(saved.rewardStars),
      };
      for (const [bookId, bookData] of Object.entries(books)) {
        if (bookId !== defaultBook) loaded[bookId] = readProgress(saved[bookId], bookData);
      }
      return loaded;
    } catch {
      return null;
    }
  }

  function useState(latest) {
    data = latest;
    state = route.book === defaultBook ? data : (data[route.book] ??= readProgress(null));
  }

  function saveState() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
      return true;
    } catch {
      return false;
    }
  }

  function updateState(change, { requireSave = false } = {}) {
    const latest = loadState() || data;
    if (latest.resetId !== data.resetId) {
      renderPage();
      return false;
    }
    useState(latest);
    const preferredChanged = data.activeBook !== route.book;
    data.activeBook = route.book;
    if ((change(state) !== false || preferredChanged) && !saveState() && requireSave) return false;
    return true;
  }

  function updateRewards(change) {
    let before;
    const updated = updateState(() => {
      before = rewardRules.readState(data.rewardStars);
      return change(data.rewardStars);
    }, { requireSave: true });
    if (!updated && before) data.rewardStars = before;
    refreshProgress();
    return updated;
  }

  function pageUrl(page, book = route.book) {
    return `#${page}${book === defaultBook ? '' : '/' + book}`;
  }

  function unitIndex(unit) {
    return units.indexOf(unit) + 1;
  }

  function unitLabel(unit) {
    if (unit.label) return escape(unit.label);
    if (unit.id === 'dr' || unit.id.endsWith('-revision')) return '综合复习';
    return `${books[route.book].unitPrefix} ${unitIndex(unit)}`;
  }

  function unitUrl(unit, section = '') {
    return `#unit/${unit.id}${section ? '/' + section : ''}`;
  }

  function normalizeScopeUnits(selectedUnits = [], bookUnits = units) {
    const list = Array.isArray(selectedUnits) ? selectedUnits : selectedUnits ? [selectedUnits] : [];
    if (!list.length) return [];
    const allowed = new Set(list);
    const ordered = bookUnits.filter((item) => allowed.has(item));
    return ordered.length === bookUnits.length ? [] : ordered;
  }

  function scopeKey(selectedUnits = []) {
    return selectedUnits.map((unit) => unit.id).join(',');
  }

  function practiceScopeUrl(selectedUnits = [], book = route.book) {
    const ordered = normalizeScopeUnits(selectedUnits, books[book].units);
    return ordered.length ? `#practice/${scopeKey(ordered)}` : pageUrl('practice', book);
  }

  function practiceUrl(mode, selectedUnits = []) {
    const ordered = normalizeScopeUnits(selectedUnits, units);
    return ordered.length ? `#practice/${mode}/${scopeKey(ordered)}` : pageUrl(`practice/${mode}`);
  }

  function unitIcon(unit) {
    const icons = books[route.book].icons;
    return `<span class="unit-icon tone-${escape(unit.color)}">${icon(icons[(unitIndex(unit) - 1) % icons.length])}</span>`;
  }

  function stars(count) {
    return `<span class="star-row" aria-label="${count} / 3 颗星">${[1, 2, 3].map((rank) => (
      `<span class="${rank <= count ? 'earned' : ''}">${icon('star')}</span>`
    )).join('')}</span>`;
  }

  function getTotals() {
    const completed = units.filter((unit) => state.units[unit.id]?.result);
    return {
      completed: completed.length,
      stars: completed.reduce((total, unit) => total + state.units[unit.id].result.stars, 0),
    };
  }

  function readMistake(record) {
    if (!record) return null;
    if (typeof record === 'object') {
      return {
        type: record.type === 'unsure' ? 'unsure' : 'wrong',
        streak: record.streak === 1 ? 1 : 0,
      };
    }
    return { type: 'wrong', streak: record === 1 ? 1 : 0 };
  }

  function getMistakes(type = 'all') {
    return entries.filter((entry) => {
      const record = readMistake(state.mistakes[entry.key]);
      return record && (type === 'all' || record.type === type);
    });
  }

  function reviewPracticeUrl(type = 'all') {
    return type === 'all' ? pageUrl('review/practice') : pageUrl(`review/practice/${type}`);
  }

  function refreshProgress() {
    const total = getTotals();
    const counter = document.querySelector('#star-counter');
    counter.innerHTML = `${icon('star')}<span><b>${data.rewardStars.balance}</b> 星</span>`;
    counter.href = pageUrl('rewards');
    counter.setAttribute('aria-label', `${data.rewardStars.balance} 颗奖励星星，打开奖励兑换`);
    document.querySelector('#side-progress').innerHTML = `
      <div class="side-progress-head"><span>${icon('flag')} 本册进度</span><strong>${total.completed}/${units.length}</strong></div>
      <progress max="${units.length}" value="${total.completed}" aria-label="本册已完成单元数"></progress>`;
    document.querySelectorAll('[data-nav]').forEach((link) => {
      link.href = pageUrl(link.dataset.nav);
      if (link.dataset.nav === (route.page === 'unit' ? 'map' : route.page)) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if (bookSwitch) {
    const stages = ['小学', '初中'].map((label) => {
      const group = document.createElement('optgroup');
      group.label = label;
      return group;
    });
    for (const [id, book] of Object.entries(books)) {
      stages[Number(book.isJunior)].append(new Option(book.label, id));
    }
    bookSwitch.replaceChildren(...stages.filter((group) => group.children.length > 0));
    bookSwitch.addEventListener('change', () => {
      const area = route.page === 'unit' ? 'map' : route.page;
      const page = area === 'practice' && route.mode ? 'practice/' + route.mode : area;
      location.hash = pageUrl(page, bookSwitch.value);
    });
  }

  function refreshBook() {
    const { label, edition, isJunior, sources, sourceLabel } = books[route.book];
    document.title = `英语探索岛 · ${isJunior ? '人教版' : 'PEP'} ${label}`;
    if (editionLabel) editionLabel.textContent = edition;
    document.querySelector('.brand').href = pageUrl('map');
    if (bookSwitch) bookSwitch.value = route.book;
    document.querySelector('#footer').innerHTML = `
      <span>英语探索岛 · 课后学习与练习</span>
      <span>${sources.slice(0, isJunior ? sources.length : 1).map(({ label: source, url }) =>
        `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(isJunior ? source : sourceLabel)}</a>`
      ).join(' · ')}</span>`;
  }

  function editionNote() {
    const { note } = books[route.book];
    return note ? `<p class="book-edition-note">${escape(note)}</p>` : '';
  }

  function renderMap() {
    const currentBook = books[route.book];
    const last = units.find((unit) => unit.id === state.lastUnit);
    const unfinished = units.find((unit) => !state.units[unit.id]?.result);
    const next = (last && !state.units[last.id]?.result ? last : unfinished) || last || units[0];
    const completed = getTotals().completed;
    return `
      <section class="hero" aria-labelledby="map-title">
        <div class="hero-art"><img src="./assets/hero.webp" alt="" fetchpriority="high"></div>
        <div class="hero-content">
          <p class="hero-kicker">${icon('globe')} <span class="hero-kicker-desktop">${escape(currentBook.kicker)}</span><span class="hero-kicker-book">${currentBook.isJunior ? '人教版' : '人教版 PEP'} · ${escape(currentBook.label)}</span></p>
          <h1 id="map-title">背牢单词，<br>练熟考试题<span>。</span></h1>
          <p class="hero-description">${escape(currentBook.description)}</p>
          <div class="hero-actions">
            <a class="button primary" href="${practiceUrl('spell')}">${icon('pencil')} 看中文写英文</a>
            <a class="button secondary" href="${unitUrl(next)}">${icon('book')} ${last ? '继续学习' : `按${currentBook.unitShortKind}学习`}</a>
          </div>
        </div>
      </section>
      <section class="map-section" aria-labelledby="unit-heading">
        <div class="section-head">
          <div><h2 id="unit-heading">${escape(currentBook.label)}学习地图</h2><p>${escape(currentBook.mapSubtitle)}</p></div>
          <span class="completion-pill">${icon('flag')} <b>${completed} / ${units.length}</b><span>已完成</span></span>
        </div>
        ${editionNote()}
        <div class="unit-grid">${units.map((unit) => {
          const record = state.units[unit.id];
          return `
            <a class="unit-card" href="${unitUrl(unit)}">
              <div class="unit-card-head">${unitIcon(unit)}<span class="unit-number">${unitLabel(unit)}</span></div>
              <h3 lang="en">${escape(unit.title)}</h3>
              <p>${escape(unit.zh)}</p>
              <div class="unit-card-meta">
                <span class="${record?.result ? 'status-complete' : ''}">${record?.result ? icon('check') + '已练习' : record?.viewed ? '学习中' : '词汇 · 句型 · 挑战'}</span>
                ${record?.result ? stars(record.result.stars) : ''}
              </div>
            </a>`;
        }).join('')}</div>
      </section>`;
  }

  function speechButton(text, label = '朗读') {
    return `<button class="button audio-button" type="button" data-say="${escape(text)}">${icon('volume')} <span>${label}</span></button>`;
  }

  function renderUnit(unit, section) {
    const challenge = books[route.book].challengeTitle;
    const tabs = [['words', '核心词汇'], ['patterns', '重点句型'], ['quiz', challenge]];
    const title = {
      words: `<div class="section-head compact"><div><h2>核心词汇</h2><p>先听发音，再读例句，看看单词怎样用。</p></div><span class="completion-pill">${unit.words.length} 个词汇</span></div>`,
      patterns: '<div class="section-head compact"><div><h2>重点句型</h2><p>读一读，再试着换词造一个自己的句子。</p></div></div>',
      quiz: '',
    };
    const content = {
      words: () => `
        <div class="unit-drills">
          <a class="button primary" href="${practiceUrl('spell', unit)}">${icon('pencil')} 看中文写英文</a>
          <a class="button secondary" href="${practiceUrl('dictation', unit)}">${icon('volume')} 听音拼写</a>
        </div>
        <div class="study-grid">${unit.words.map((item) => `
          <article class="study-card">
            <div class="study-top">
              <div><h3 lang="en">${escape(item.word)}</h3><p>${escape(item.meaning)}</p></div>
              ${speechButton(item.word)}
            </div>
            <div class="study-example">
              <div><p lang="en">${escape(item.example)}</p><p>${escape(item.translation)}</p></div>
              ${speechButton(item.example, '听例句')}
            </div>
          </article>`).join('')}</div>
        <div class="study-action"><a class="button primary" href="${unitUrl(unit, 'patterns')}">学习重点句型</a></div>`,
      patterns: () => `
        <div class="pattern-list">${unit.patterns.map((item) => `
          <article class="study-card pattern-card">
            <div class="study-top">
              <div><h3 lang="en">${escape(item.sentence)}</h3><p>${escape(item.translation)}</p></div>
              ${speechButton(item.sentence, '听句型')}
            </div>
            <p class="pattern-tip">${icon('spark')}<span>${escape(item.tip)}</span></p>
          </article>`).join('')}</div>
        <div class="study-action"><a class="button primary" href="${unitUrl(unit, 'quiz')}">开始${challenge}</a></div>`,
      quiz: () => '<div id="quiz-panel" class="quiz-panel"></div>',
    };
    return `
      <div class="inside unit-page">
        <a class="back-link" href="${pageUrl('map')}">${icon('map')} ${books[route.book].label}学习地图</a>
        <header class="unit-heading">
          ${unitIcon(unit)}
          <div>
            <span class="unit-number">${unitLabel(unit)}</span>
            <h1 lang="en">${escape(unit.title)}</h1>
            <p>${escape(unit.zh)}${unit.topic ? ' · ' + escape(unit.topic) : ''}</p>
          </div>
        </header>
        ${editionNote()}
        <nav class="study-tabs" aria-label="本单元学习内容">${tabs.map(([id, label]) => `
          <a href="${unitUrl(unit, id === 'words' ? '' : id)}" ${id === section ? 'aria-current="page"' : ''}>${label}</a>`).join('')}
        </nav>
        ${title[section]}${content[section]()}
        <p class="speech-status" id="speech-status" role="status"></p>
      </div>`;
  }

  function renderReviewCategory(type, title, subtitle, list, actionLabel) {
    const groups = units.map((unit) => ({
      unit, questions: list.filter((entry) => entry.unit === unit),
    })).filter((group) => group.questions.length);
    return `<section class="content-box review-section">
      <div class="review-section-head">
        <div>
          <h2>${title}</h2>
          <p>${subtitle}</p>
        </div>
        <span class="review-badge review-badge-${type}">${list.length} 题</span>
      </div>
      ${groups.length ? `<ul class="review-list">${groups.map(({ unit, questions }) => `
        <li>${unitIcon(unit)}<div><b lang="en">${escape(unit.title)}</b><span>${escape(unit.zh)} · ${questions.filter(({ key }) => readMistake(state.mistakes[key])?.streak === 1).length} 题已答对 1 次</span></div><strong>${questions.length} 题</strong></li>`).join('')}</ul>
        <div class="study-action"><a class="button primary" href="${reviewPracticeUrl(type)}">${actionLabel}</a></div>`
        : `<p class="review-empty">暂无${title}的题目。</p>`}
    </section>`;
  }

  function renderReview(isPractice, reviewType = 'all') {
    const mistakes = getMistakes();
    const wrongMistakes = getMistakes('wrong');
    const unsureMistakes = getMistakes('unsure');
    const intro = '<p>错题本分为「实际答错」和「暂时不会」两类。在错题复习中连续答对两次，就能移出错题本。</p>';
    const headingSuffix = isPractice && reviewType === 'wrong'
      ? ' · 实际答错'
      : isPractice && reviewType === 'unsure'
        ? ' · 暂时不会'
        : '';
    let body;
    if (isPractice) {
      body = '<div id="quiz-panel" class="quiz-panel"></div>';
    } else if (mistakes.length) {
      const overview = wrongMistakes.length && unsureMistakes.length ? `<section class="content-box review-overview">
        <div>
          <h2>全部待复习错题</h2>
          <p>共 ${mistakes.length} 题（实际答错 ${wrongMistakes.length} 题 · 暂时不会 ${unsureMistakes.length} 题）</p>
        </div>
        <a class="button primary" href="${reviewPracticeUrl('all')}">复习全部 ${mistakes.length} 题</a>
      </section>` : '';
      body = `${overview}<div class="review-categories">
        ${renderReviewCategory('wrong', '实际答错', '作答时选错或拼错的题目。', wrongMistakes, `复习 ${wrongMistakes.length} 道答错题`)}
        ${renderReviewCategory('unsure', '暂时不会', '答题时点击「暂时不会」查看讲解后加入的题目。', unsureMistakes, `复习 ${unsureMistakes.length} 道暂时不会`)}
      </div>`;
    } else {
      body = `<section class="content-box empty-box">
        <span class="empty-icon">${icon('clipboard')}</span><h2>错题本是空的</h2>
        <a class="button primary" href="${pageUrl('map')}">去学习地图</a>
      </section>`;
    }
    return `<div class="inside">
      ${isPractice ? `<a class="back-link" href="${pageUrl('review')}">${icon('clipboard')} 返回错题本</a>` : ''}
      <header class="page-heading"><h1>${books[route.book].label}错题复习${headingSuffix}</h1>${intro}</header>${body}
      <p class="speech-status" id="speech-status" role="status"></p>
    </div>`;
  }

  function scopedEntries(selectedUnits = []) {
    if (!selectedUnits.length) return entries;
    const allowed = new Set(selectedUnits);
    return entries.filter((entry) => allowed.has(entry.unit));
  }

  function practicePool(mode, selectedUnits = []) {
    return scopedEntries(selectedUnits).filter((entry) => entry.skill === mode);
  }

  function formatScopeSummary(selectedUnits) {
    const kind = books[route.book].unitShortKind;
    if (!selectedUnits.length) return `当前为全册（${units.length} 个${kind}），点选下方可多选组合`;
    return `已选 ${selectedUnits.length} 个${kind}：${selectedUnits.map(unitLabel).join('、')}`;
  }

  function renderPractice() {
    const { units: selectedUnits, mode } = route;
    const currentBook = books[route.book];
    const { label, unitKind, isTheme } = currentBook;
    if (mode) {
      const config = modes[mode];
      const bookScope = isTheme ? label + '预习' : label;
      const scope = !selectedUnits.length
        ? bookScope
        : selectedUnits.length === 1
          ? `${bookScope} · ${unitLabel(selectedUnits[0])} · ${escape(selectedUnits[0].zh)}`
          : `${bookScope} · ${selectedUnits.map(unitLabel).join('、')}`;
      return `<div class="inside">
        <a class="back-link" href="${practiceScopeUrl(selectedUnits)}">${icon('pencil')} 应试刷题</a>
        <header class="page-heading"><h1>${config.title}</h1><p>${scope} · ${mode === 'exam' ? `${examSize} 题 / ${examMinutes} 分钟` : config.description}</p></header>
        <div id="quiz-panel" class="quiz-panel"></div>
        <p class="speech-status" id="speech-status" role="status"></p>
      </div>`;
    }
    return `<div class="inside practice-page">
      <header class="practice-intro">
        <div><h1>${label}应试刷题</h1><p>可单选或多选${unitKind}组合练习，支持专项刷题和限时模拟。</p></div>
        <span class="practice-heading-icon">${icon('pencil')}</span>
      </header>
      ${editionNote()}
      <section class="practice-controls" aria-labelledby="practice-scope-label">
        <div class="practice-scope-head">
          <h2 id="practice-scope-label">练习范围</h2>
          <span class="practice-scope-summary">${formatScopeSummary(selectedUnits)}</span>
        </div>
        <div class="scope-chips" role="group" aria-labelledby="practice-scope-label">
          <button class="scope-chip" type="button" data-scope="all" aria-pressed="${!selectedUnits.length}">
            <span class="scope-chip-check" aria-hidden="true">${!selectedUnits.length ? icon('check') : ''}</span>
            <span class="scope-chip-main">${label}全部内容</span>
          </button>
          ${units.map((item) => {
            const selected = selectedUnits.includes(item);
            return `<button class="scope-chip" type="button" data-scope="${item.id}" aria-pressed="${selected}">
              <span class="scope-chip-check" aria-hidden="true">${selected ? icon('check') : ''}</span>
              <span class="scope-chip-main">${unitLabel(item)}</span>
              <span class="scope-chip-sub">${escape(item.zh)}</span>
            </button>`;
          }).join('')}
        </div>
      </section>
      <div class="practice-grid"><a class="practice-card" href="${pageUrl('papers')}">
        <span class="unit-icon tone-blue">${icon('book')}</span>
        <div><h2>整卷刷题</h2><p>全学期综合卷，可选逐题讲解或交卷后讲解。</p></div>
        <span class="practice-count">10 套 · 100 分</span>
      </a>${Object.entries(modes).map(([id, config]) => {
        const count = id === 'exam' ? `${examSize} 题 · ${examMinutes} 分钟` : `${practicePool(id, selectedUnits).length} 题`;
        return `<a class="practice-card" href="${practiceUrl(id, selectedUnits)}">
          <span class="unit-icon tone-${config.color}">${icon(config.icon)}</span>
          <div><h2>${config.title}</h2><p>${config.description}</p></div>
          <span class="practice-count">${count}</span>
        </a>`;
      }).join('')}</div>
    </div>`;
  }

  function dayKey(date = new Date()) {
    return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map((value) => String(value).padStart(2, '0')).join('-');
  }

  function percent(correct, total) {
    return total ? Math.round(correct / total * 100) + '%' : '—';
  }

  function weakPoints() {
    const points = new Map();
    const date = new Date();
    for (let offset = 0; offset < 7; offset++) {
      for (const [name, counts] of Object.entries(state.daily[dayKey(date)]?.points || {})) {
        const total = points.get(name) || { name, answered: 0, correct: 0 };
        total.answered += counts.answered;
        total.correct += counts.correct;
        points.set(name, total);
      }
      date.setDate(date.getDate() - 1);
    }
    return Array.from(points.values())
      .filter(({ answered, correct }) => answered > correct)
      .sort((a, b) => (b.answered - b.correct) - (a.answered - a.correct))
      .slice(0, 5);
  }

  function renderProgress() {
    const total = getTotals();
    const today = state.daily[dayKey()];
    const weaknesses = weakPoints();
    const vocabularySize = new Set(entries.filter((entry) => entry.vocab).map((entry) => entry.vocab)).size;
    const knownWords = Object.keys(state.vocabulary).length;
    return `<div class="inside">
      <header class="page-heading"><h1>${books[route.book].label}学习记录</h1><p>本册保存最高分和挑战评级，记录存放在这台设备的浏览器中。</p></header>
      <section class="content-box practice-summary">
        <h2>刷题统计</h2>
        <div class="stats-grid">
          <div class="stat-box"><div><strong>${today?.answered || 0}</strong><span>今日作答</span></div></div>
          <div class="stat-box"><div><strong>${percent(today?.correct, today?.answered)}</strong><span>今日正确率</span></div></div>
          <div class="stat-box"><div><strong>${knownWords}<small> / ${vocabularySize}</small></strong><span>曾拼对的词汇</span></div></div>
        </div>
        <h3>近 7 天易错点</h3>
        ${weaknesses.length ? `<ul class="exam-breakdown">${weaknesses.map((point) => `
          <li class="exam-row"><span>${escape(point.name)}</span><progress value="${point.correct}" max="${point.answered}" aria-label="${escape(point.name)}正确率"></progress><strong>${point.correct} / ${point.answered}</strong></li>`).join('')}</ul>`
          : '<p>练习产生错题后，这里会显示需要复习的知识点。</p>'}
      </section>
      <div class="stats-grid">
        <div class="stat-box"><span class="stat-icon">${icon('flag')}</span><div><strong>${total.completed}<small> / ${units.length}</small></strong><span>已完成单元</span></div></div>
        <div class="stat-box"><span class="stat-icon golden">${icon('star')}</span><div><strong>${total.stars}<small> / ${units.length * 3}</small></strong><span>挑战评级</span></div></div>
      </div>
      <section class="content-box">
        <h2>单元成绩</h2>
        <ul class="review-list">${units.map((unit) => {
          const record = state.units[unit.id];
          const result = record?.result;
          return `<li><a class="score-link" href="${unitUrl(unit)}">${unitIcon(unit)}<span><b lang="en">${escape(unit.title)}</b><span>${escape(unit.zh)}</span></span>
            <span class="score-result">${result ? `<strong>${result.correct} / ${result.total ?? unit.questions.length} 题</strong>${stars(result.stars)}` : record?.viewed ? '学习中' : '待学习'}</span></a></li>`;
        }).join('')}</ul>
      </section>
      <section class="content-box reset-panel" aria-labelledby="reset-panel-title">
        <div><h2 id="reset-panel-title">管理学习记录</h2><p>可以一次清除本浏览器里所有年级与册次的学习记录。</p></div>
        <button class="button danger" id="request-reset" type="button" aria-haspopup="dialog">清除所有学习记录</button>
        <p class="reset-status" role="status" tabindex="-1"></p>
      </section>
    </div>`;
  }

  function startQuiz(mode, scope = null) {
    let questions;
    let selectedUnits = [];
    let singleUnit = null;
    let key = '';
    let reviewType = 'all';
    let mistakeTypes = null;
    if (mode === 'unit') {
      singleUnit = scope;
      selectedUnits = [scope];
      key = scope.id;
      const pool = entries.filter((entry) => entry.unit === scope && !entry.vocab);
      questions = sampleChallenge(pool, state.answers);
    } else if (mode === 'review') {
      reviewType = scope === 'wrong' || scope === 'unsure' ? scope : 'all';
      key = reviewType;
      questions = getMistakes(reviewType);
      mistakeTypes = new Map(questions.map((entry) => [entry.key, readMistake(state.mistakes[entry.key])?.type || 'wrong']));
    } else if (mode === 'exam') {
      selectedUnits = normalizeScopeUnits(scope);
      singleUnit = selectedUnits.length === 1 ? selectedUnits[0] : null;
      key = scopeKey(selectedUnits);
      questions = sampleExam(scopedEntries(selectedUnits), state.answers);
    } else {
      selectedUnits = normalizeScopeUnits(scope);
      singleUnit = selectedUnits.length === 1 ? selectedUnits[0] : null;
      key = scopeKey(selectedUnits);
      questions = samplePractice(practicePool(mode, selectedUnits), state.answers);
    }
    quiz = {
      mode, unit: singleUnit, units: selectedUnits, scopeKey: key, reviewType, mistakeTypes,
      entries: questions, index: 0, correct: 0, selected: [],
      outcomes: [], attemptId: `${Date.now()}-${Math.random()}`, answer: null, draft: '', deadline: null,
      options: makeOptions(questions[0]), transcript: false, meaning: false, complete: false,
    };
  }

  function orderWord(token) {
    return token.replace(/[.,!?;:…。！？、，；：]+$/u, '');
  }

  function matchesOrder(words, answer) {
    return words.length === answer.length && words.every((word, index) => word === orderWord(answer[index]));
  }

  function makeOptions(entry) {
    if (!entry) return [];
    const { options, answer, type } = entry.question;
    const shuffled = shuffle(type === 'order' ? options.map(orderWord) : options || []);
    if (type === 'order' && matchesOrder(shuffled, answer)) {
      const different = shuffled.findIndex((token) => token !== shuffled[0]);
      if (different >= 0) [shuffled[0], shuffled[different]] = [shuffled[different], shuffled[0]];
    }
    return shuffled;
  }

  function answerText(question) {
    return Array.isArray(question.answer) ? question.answer.join(' ') : question.answer;
  }

  function scoreStars() {
    const accuracy = quiz.correct / quiz.entries.length;
    return accuracy === 1 ? 3 : accuracy >= 0.7 ? 2 : 1;
  }

  function renderResult() {
    if (quiz.mode === 'exam') return renderExamResult();
    const { mode, unit, correct, entries, outcomes, reviewType } = quiz;
    const unitQuiz = mode === 'unit';
    const review = mode === 'review';
    const remaining = getMistakes(review ? reviewType : 'all').length;
    const allRemaining = getMistakes().length;
    const skipped = entries.length - outcomes.filter(Boolean).length;
    const unsureCount = outcomes.filter((outcome) => outcome?.unsure).length;
    const nextUnit = unitQuiz && units[unitIndex(unit)];
    const reviewStatus = remaining
      ? `还有 ${remaining} 道错题需要订正。`
      : allRemaining
        ? `当前分类已订正完成，错题本中还有 ${allRemaining} 道其他错题。`
        : '错题都已经订正。';
    const currentBook = books[route.book];
    return `<section class="content-box result-box" aria-labelledby="result-heading">
      ${unitQuiz ? stars(scoreStars()) : `<span class="empty-icon">${icon('check')}</span>`}
      <h2 id="result-heading" tabindex="-1">${unitQuiz ? `${currentBook.challengeTitle}完成` : review ? '本轮复习完成' : '本轮练习完成'}</h2>
      <p class="result-score"><strong>${correct}</strong> / ${entries.length} 题答对</p>
      ${unsureCount ? `<p>其中 ${unsureCount} 题标记为「暂时不会」，已加入错题本。</p>` : ''}
      ${skipped ? `<p>跳过了 ${skipped} 题。</p>` : ''}
      ${review ? `<p>${reviewStatus}</p>` : ''}
      <div class="result-actions">
        ${unitQuiz
          ? `<button class="button secondary" type="button" data-quiz="restart">再练一次</button>
             <a class="button primary" href="${nextUnit ? unitUrl(nextUnit) : pageUrl('map')}">${nextUnit ? (currentBook.isTheme ? '继续学习' : '学习下一单元') : '回到学习地图'}</a>`
          : review
            ? `${remaining ? '<button class="button primary" type="button" data-quiz="restart">再复习一轮</button>' : ''}<a class="button secondary" href="${pageUrl('review')}">返回错题本</a>`
            : `<button class="button primary" type="button" data-quiz="restart">再练一组</button>${allRemaining ? `<a class="button secondary" href="${pageUrl('review')}">去错题本</a>` : ''}`}
      </div>
    </section>`;
  }

  function renderExamResult() {
    const bySkill = new Map();
    const missed = [];
    quiz.entries.forEach((entry, index) => {
      const outcome = quiz.outcomes[index];
      const counts = bySkill.get(entry.skill) || { correct: 0, total: 0 };
      counts.total++;
      if (outcome?.correct) counts.correct++;
      else missed.push({ entry, outcome, index });
      bySkill.set(entry.skill, counts);
    });
    const answered = quiz.outcomes.filter(Boolean).length;
    return `<section class="content-box result-box" aria-labelledby="result-heading">
      <span class="empty-icon">${icon('clipboard')}</span>
      <h2 id="result-heading" tabindex="-1">模拟卷成绩</h2>
      <p class="result-score"><strong>${quiz.correct}</strong> / ${quiz.entries.length} 题答对</p>
      <p>${percent(quiz.correct, quiz.entries.length)} 正确率 · ${quiz.entries.length - answered} 题未作答${quiz.timedOut ? ' · 到时已交卷' : ''}</p>
      <ul class="exam-breakdown" aria-label="分项成绩">${Array.from(bySkill, ([skill, counts]) => `
        <li class="exam-row"><span>${modes[skill].title}</span><progress max="${counts.total}" value="${counts.correct}" aria-label="${modes[skill].title}正确题数"></progress><strong>${counts.correct} / ${counts.total}</strong></li>`).join('')}</ul>
      ${missed.length ? `<details class="exam-choices">
        <summary>查看 ${missed.length} 道错题与未作答题的解析</summary>
        <ol>${missed.map(({ entry, outcome, index }) => `
          <li><strong>第 ${index + 1} 题 · ${escape(entry.question.prompt)}</strong>
            ${entry.skill === 'spell' ? `<p>${escape(entry.cue)}</p>` : ''}
            ${entry.question.passage ? `<p lang="en">${escape(entry.question.passage)}</p>` : ''}
            ${entry.question.audio ? `<p lang="en">${escape(entry.question.audio)}</p>` : ''}
            <p>${outcome ? (outcome.unsure ? '标记为 · 暂时不会' : `你的答案 · ${escape(outcome.response)}`) : '未作答'}</p>
            <p>正确答案 · ${escape(answerText(entry.question))}</p>
            <p>${escape(entry.question.explanation)}</p>
            ${entry.question.example ? `<p lang="en">${escape(entry.question.example)}</p>` : ''}
          </li>`).join('')}</ol></details>` : ''}
      <div class="result-actions"><button class="button secondary" type="button" data-quiz="restart">换一套模拟题</button>${answered > quiz.correct ? `<a class="button primary" href="${pageUrl('review')}">复习错题</a>` : ''}</div>
    </section>`;
  }

  function canSubmit(question) {
    if (question.type === 'write') return Boolean(quiz.draft.trim());
    return quiz.selected.length === (question.type === 'order' ? question.answer.length : 1);
  }

  function quizRewardHint(examStarted) {
    const grade = data.rewardStars.grade;
    if (!grade) return `<p class="quiz-reward-hint"><a href="${pageUrl('rewards')}">设置学习年级</a>后，答对符合年级要求的题目可攒星。</p>`;
    if (examStarted && !quiz.starGrade) {
      return '<p class="quiz-reward-hint">本轮开考时还没有设置学习年级。</p>';
    }
    const requiredGrade = Math.max(1, grade - 1, examStarted ? quiz.starGrade - 1 : 0);
    if (rewardRules.gradeForBook(route.book) < requiredGrade) {
      return '<p class="quiz-reward-hint">本册低于获星年级，仍可继续练习。</p>';
    }
    return '';
  }

  function renderQuiz(focus) {
    const panel = document.querySelector('#quiz-panel');
    if (!panel || !quiz) return;
    const speechStatus = document.querySelector('#speech-status');
    if (speechStatus) speechStatus.textContent = '';
    if (!quiz.entries.length) {
      panel.innerHTML = quiz.mode === 'review'
        ? `<section class="content-box empty-box"><h2>没有待复习的错题</h2><a class="button primary" href="${pageUrl('practice')}">去应试刷题</a></section>`
        : `<section class="content-box empty-box"><h2>当前范围没有练习题</h2><a class="button primary" href="${pageUrl('practice')}">选择其他范围</a></section>`;
      return;
    }
    if (quiz.complete) {
      panel.innerHTML = renderResult();
      if (focus) panel.querySelector('#result-heading')?.focus();
      return;
    }
    const exam = quiz.mode === 'exam';
    if (exam && quiz.deadline === null) {
      panel.innerHTML = `<section class="content-box result-box">
        <span class="empty-icon">${icon('timer')}</span>
        <h2>模拟练习</h2>
        <p>${quiz.entries.length} 题，限时 ${examMinutes} 分钟。逐题确认，整卷交卷后查看成绩与解析。</p>
        <p>试卷包含听音拼写和句子听力，请先检查音量。</p>
        ${quizRewardHint(false)}
        <div class="result-actions">${speechButton('Can you hear me?', '试播英语语音')}
          <button class="button primary" type="button" data-quiz="begin-exam">开始计时</button></div>
      </section>`;
      if (focus) panel.querySelector('[data-quiz="begin-exam"]')?.focus();
      return;
    }
    const entry = quiz.entries[quiz.index];
    const { question } = entry;
    const isOrder = question.type === 'order';
    const isWrite = question.type === 'write';
    const answered = quiz.answer !== null;
    const label = question.passage ? question.point || '阅读理解' : modes[entry.skill]?.title || questionTypes[question.type];
    const isDictation = entry.skill === 'dictation';
    const showTranscript = question.type === 'listen' && !exam;
    const canSkip = !answered && (exam || isDictation);
    const outcome = quiz.outcomes[quiz.index];
    const isUnsure = Boolean(outcome?.unsure);
    const reviewTag = quiz.mode === 'review'
      ? (quiz.mistakeTypes?.get(entry.key) === 'unsure' ? '暂时不会 · ' : '实际答错 · ')
      : '';
    const choices = isWrite ? `<div class="write-field">
      <label for="written-answer">${isUnsure ? '已标记为暂时不会' : answered ? '你的答案' : '输入英文答案'}</label>
      <input id="written-answer" name="answer" type="text" lang="en" inputmode="text"
        autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
        enterkeyhint="done" maxlength="180" required
        ${entry.skill === 'spell' || (isDictation && quiz.meaning) ? 'aria-describedby="spelling-cue"' : ''}
        value="${escape(quiz.draft)}" ${answered ? 'readonly' : ''}>
      </div>` : isOrder ? `
      <div class="order-area" aria-label="已选单词" aria-live="polite">
        ${quiz.selected.length ? quiz.selected.map((index, position) => `
          <button class="word-chip used" type="button" lang="en" data-remove="${position}" ${answered ? 'disabled' : ''} aria-label="移除 ${escape(quiz.options[index])}">${escape(quiz.options[index])}</button>`).join('') : '<span>按顺序点选下方单词。</span>'}
      </div>
      <div class="word-bank" aria-label="可选单词">
        ${quiz.options.map((token, index) => `
          <button class="word-chip" type="button" lang="en" data-option="${index}" ${answered || quiz.selected.includes(index) ? 'disabled' : ''}>${escape(token)}</button>`).join('')}
      </div>` : `
      <div class="choices" aria-label="答案选项">
        ${quiz.options.map((option, index) => {
          const selected = quiz.selected.includes(index);
          const correct = answered && option === question.answer;
          const incorrect = answered && !isUnsure && selected && !correct;
          return `<button class="choice ${correct ? 'choice-correct' : incorrect ? 'choice-incorrect' : ''}" type="button" data-option="${index}" aria-pressed="${selected}" ${answered ? 'disabled' : ''}>
            <span class="choice-letter">${letters[index]}</span><span dir="auto">${escape(option)}</span>${correct ? icon('check') : incorrect ? icon('x') : ''}
          </button>`;
        }).join('')}
      </div>`;
    panel.innerHTML = `<form id="question-form" class="content-box question-box" aria-labelledby="question-title">
      <div class="question-head"><span>${reviewTag}${!quiz.unit ? `${unitLabel(entry.unit)} · ` : ''}${label}</span>
        <div class="quiz-head-details"><strong>第 ${quiz.index + 1} / ${quiz.entries.length} 题</strong>
        ${exam ? `<span class="quiz-timer">${icon('timer')} <span id="quiz-clock">${remainingTime()}</span></span>` : ''}</div>
      </div>
      <progress max="${quiz.entries.length}" value="${quiz.index + Number(answered)}" aria-label="答题进度"></progress>
      ${quizRewardHint(exam)}
      ${question.passage ? `<p class="passage" lang="en">${escape(question.passage)}</p>` : ''}
      <h2 id="question-title" tabindex="-1">${escape(question.prompt)}</h2>
      ${entry.skill === 'spell' ? `<p class="question-cue" id="spelling-cue">${escape(entry.cue)}</p>` : ''}
      ${question.audio ? `<div class="listening-tools">${speechButton(question.audio, isDictation ? '播放单词' : '播放听力')}
        ${isDictation ? `<button class="button secondary" data-quiz="meaning" type="button" aria-pressed="${quiz.meaning}">${quiz.meaning ? '隐藏中文意思' : '显示中文意思'}</button>` : ''}
        ${showTranscript ? `<button class="text-button" data-quiz="transcript" type="button" aria-pressed="${quiz.transcript}">${quiz.transcript ? '隐藏听力文本' : '显示听力文本'}</button>` : ''}</div>
        ${isDictation && quiz.meaning ? `<p class="question-cue dictation-cue" id="spelling-cue">${escape(entry.cue || question.explanation)}</p>` : ''}
        ${quiz.transcript ? `<p class="passage transcript" lang="en">${escape(question.audio)}</p>` : ''}` : ''}
      ${choices}
      ${answered ? `<div class="feedback ${quiz.answer ? 'positive' : isUnsure ? 'unsure' : 'corrective'}" id="feedback" tabindex="-1">
        <strong>${icon(quiz.answer ? 'check' : 'book')} ${quiz.answer ? '答对了' : isUnsure ? '题目讲解' : '正确答案'}${!quiz.answer || isWrite || isOrder ? `<span dir="auto"> · ${escape(answerText(question))}</span>` : ''}</strong>
        <p>${escape(question.explanation)}</p>
        ${question.example ? `<div class="feedback-example"><div>
          <p lang="en">${escape(question.example)}</p>
          <p>${escape(question.exampleTranslation)}</p>
        </div>${speechButton(question.example, '播放例句')}</div>` : ''}
        ${isUnsure ? '<p class="feedback-note">已加入错题本（暂时不会），复习时连续答对两次即可移出。</p>' : ''}
        ${outcome.reviewCorrect ? `<p>${outcome.reviewCorrect === 2 ? '已连续答对两次，题目已移出错题本。' : '已连续答对一次，再答对一次即可订正。'}</p>` : ''}
      </div>` : ''}
      <div class="quiz-actions">
        ${exam ? '<button class="text-button" type="button" data-quiz="submit-exam">提前交卷</button>' : ''}
        ${canSkip ? '<button class="button secondary" type="button" data-quiz="skip">跳过本题</button>' : ''}
        ${!answered ? '<button class="button secondary" type="button" data-quiz="unsure">暂时不会</button>' : ''}
        ${answered ? `<button class="button primary" type="button" data-quiz="next">${quiz.index + 1 === quiz.entries.length ? '查看结果' : '下一题'}</button>`
          : `<button class="button primary" type="submit" data-quiz="check" ${!canSubmit(question) ? 'disabled' : ''}>${exam ? '确认本题' : '提交答案'}</button>`}
      </div>
    </form>`;
    if (exam) updateTimer();
    if (focus) {
      const target = panel.querySelector(focus);
      target?.focus({ preventScroll: true });
      if (focus === '#feedback') target?.scrollIntoView({ block: 'nearest' });
      if (focus === '#question-title') panel.scrollIntoView({ block: 'nearest' });
    }
  }

  function checkAnswer() {
    if (quiz.complete || quiz.answer !== null) return;
    const exam = quiz.mode === 'exam';
    if (exam && Date.now() >= quiz.deadline) {
      finishQuiz(true);
      return;
    }
    const entry = quiz.entries[quiz.index];
    const { question } = entry;
    if (!canSubmit(question)) return;
    const selected = quiz.selected.map((index) => quiz.options[index]);
    let response = selected.join(' ');
    let correct = selected[0] === question.answer;
    if (question.type === 'write') {
      response = quiz.draft.trim();
      correct = [question.answer, ...(question.alternatives || [])]
        .some((answer) => normalize(answer) === normalize(response));
    } else if (question.type === 'order') {
      correct = matchesOrder(selected, question.answer);
    }
    const outcome = { entry, correct, response };
    quiz.outcomes[quiz.index] = outcome;
    quiz.answer = correct;
    if (correct) quiz.correct++;
    if (exam) {
      nextQuestion();
      return;
    }
    if (!updateState((latest) => recordAttempts(latest, [outcome], quiz.mode))) return;
    stopSpeech();
    window.playAnswerSound?.(correct);
    refreshProgress();
    renderQuiz('#feedback');
  }

  function markUnsure() {
    if (quiz.complete || quiz.answer !== null) return;
    if (quiz.mode === 'exam' && Date.now() >= quiz.deadline) {
      finishQuiz(true);
      return;
    }
    const entry = quiz.entries[quiz.index];
    const outcome = { entry, correct: false, unsure: true, response: '', recorded: true };
    quiz.outcomes[quiz.index] = outcome;
    quiz.answer = false;
    stopSpeech();
    if (!updateState((latest) => recordAttempts(latest, [outcome], quiz.mode))) return;
    window.playAnswerSound?.(false);
    renderQuiz('#feedback');
  }

  function recordAttempts(latest, outcomes, mode, creditStars = true) {
    if (creditStars) {
      const grade = mode === 'exam' ? quiz.starGrade ?? 0 : data.rewardStars.grade;
      const attempts = outcomes.map(({ entry, correct }) => ({ key: entry.key, correct, eventId: quiz.attemptId }));
      rewardRules.award(data.rewardStars, route.book, attempts, grade);
    }
    const today = latest.daily[dayKey()] ??= { answered: 0, correct: 0, points: {} };
    for (const outcome of outcomes) {
      const { entry, correct, unsure } = outcome;
      const { key, vocab } = entry;
      const point = today.points[pointLabel(entry)] ??= { answered: 0, correct: 0 };
      today.answered++;
      today.correct += Number(correct);
      point.answered++;
      point.correct += Number(correct);
      latest.answers[key] = correct;
      if (!correct) {
        latest.mistakes[key] = { type: unsure ? 'unsure' : 'wrong', streak: 0 };
      } else {
        if (vocab) latest.vocabulary[vocab] = true;
        const existing = readMistake(latest.mistakes[key]);
        if (mode === 'review' && existing) {
          outcome.reviewCorrect = existing.streak === 1 ? 2 : 1;
          if (outcome.reviewCorrect === 2) delete latest.mistakes[key];
          else latest.mistakes[key] = { type: existing.type, streak: 1 };
        }
      }
    }
  }

  function finishQuiz(timedOut = false) {
    if (quiz.complete) return;
    quiz.complete = true;
    quiz.timedOut = timedOut;
    window.clearInterval(timer);
    stopSpeech();
    if (quiz.mode === 'unit') {
      const saved = updateState((latest) => {
        const record = latest.units[quiz.unit.id] ??= { viewed: true };
        const total = quiz.entries.length;
        const best = record.result;
        if (best) {
          const bestTotal = best.total ?? quiz.unit.questions.length;
          const comparison = quiz.correct * bestTotal - best.correct * total;
          if (comparison < 0 || (comparison === 0 && bestTotal === total)) return false;
        }
        record.result = { correct: quiz.correct, total, stars: scoreStars() };
      });
      if (!saved) return;
    } else if (quiz.mode === 'exam') {
      const pending = quiz.outcomes.filter((outcome) => outcome && !outcome.recorded);
      if (pending.length && !updateState((latest) => recordAttempts(latest, pending, quiz.mode))) return;
    }
    refreshProgress();
    renderQuiz('#result-heading');
  }

  function nextQuestion() {
    stopSpeech();
    if (quiz.index + 1 === quiz.entries.length) {
      finishQuiz();
      return;
    }
    quiz.index++;
    quiz.selected = [];
    quiz.answer = null;
    quiz.draft = '';
    quiz.transcript = false;
    quiz.meaning = false;
    quiz.options = makeOptions(quiz.entries[quiz.index]);
    renderQuiz('#question-title');
  }

  function remainingTime() {
    const seconds = Math.max(0, Math.ceil((quiz.deadline - Date.now()) / 1000));
    return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  }

  function updateTimer() {
    const clock = document.querySelector('#quiz-clock');
    if (!clock) return;
    const remaining = quiz.deadline - Date.now();
    if (remaining <= 0) {
      finishQuiz(true);
      return;
    }
    clock.textContent = remainingTime();
    clock.parentElement.classList.toggle('timer-low', remaining < 60_000);
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }

  function speak(text) {
    const status = document.querySelector('#speech-status');
    const cue = main.querySelector('[data-quiz="transcript"]');
    const meaning = main.querySelector('[data-quiz="meaning"]');
    const canSkip = main.querySelector('[data-quiz="skip"]');
    const fail = () => {
      if (!status?.isConnected) return;
      status.textContent = '这台设备暂时无法播放英语语音。'
        + (cue ? '可以点「显示听力文本」继续练习。' : meaning ? '可以点「显示中文意思」或跳过本题。' : canSkip ? '可以跳过本题。' : '');
      status.scrollIntoView({ block: 'nearest' });
    };
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      fail();
      return;
    }
    try {
      stopSpeech();
      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const voice = voices.find((candidate) => candidate.lang === 'en-US' && candidate.localService)
        || voices.find((candidate) => candidate.lang.startsWith('en') && candidate.localService)
        || voices.find((candidate) => candidate.lang.startsWith('en'));
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang || 'en-US';
      utterance.rate = 0.86;
      utterance.onstart = () => { if (status) status.textContent = ''; };
      utterance.onerror = (event) => {
        if (event.error !== 'interrupted' && event.error !== 'canceled') fail();
      };
      window.speechSynthesis.speak(utterance);
    } catch {
      fail();
    }
  }

  function readRoute() {
    const [page, id, section, extra] = location.hash.slice(1).split('/');
    if (page === 'unit' && unitBooks.has(id)) {
      const book = unitBooks.get(id);
      const unit = books[book].units.find((item) => item.id === id);
      return { page, book, unit, section: section === 'patterns' || section === 'quiz' ? section : 'words' };
    }
    if (page === 'practice') {
      const mode = Object.hasOwn(modes, id) ? id : null;
      const rawScope = mode ? section : id;
      let decoded = rawScope || '';
      try {
        decoded = decodeURIComponent(decoded);
      } catch {}
      const parts = decoded ? decoded.split(',').filter(Boolean) : [];
      const firstUnitId = parts.find((part) => unitBooks.has(part));
      const book = firstUnitId ? unitBooks.get(firstUnitId) : resolveBook(decoded, defaultBook);
      const idSet = new Set(parts.filter((part) => unitBooks.get(part) === book));
      const bookUnits = books[book].units;
      const matched = bookUnits.filter((item) => idSet.has(item.id));
      const selectedUnits = matched.length === bookUnits.length ? [] : matched;
      return { page, book, mode, units: selectedUnits };
    }
    if (page === 'review') {
      const practice = id === 'practice';
      const reviewType = practice && (section === 'wrong' || section === 'unsure') ? section : 'all';
      const bookSegment = practice ? (reviewType === 'all' ? section : extra) : id;
      return { page, book: resolveBook(bookSegment, defaultBook), practice, reviewType };
    }
    if (page === 'papers') return { page, book: resolveBook(id, defaultBook), paperId: section };
    if (page === 'map' || page === 'progress' || page === 'rewards') return { page, book: resolveBook(id, defaultBook) };
    return { page: 'map', book: resolveBook(data.activeBook, defaultBook) };
  }

  function renderPage({ reset = false } = {}) {
    unmountPaper?.();
    unmountPaper = null;
    unmountRewards?.();
    unmountRewards = null;
    const latest = loadState() || data;
    const wasCleared = reset || latest.resetId !== data.resetId;
    if (wasCleared) {
      quiz = null;
      rewardReturn = null;
    }
    data = latest;
    const previousRoute = route;
    const previousHash = renderedHash;
    route = readRoute();
    renderedHash = location.hash;
    const returning = previousRoute?.page === 'rewards' && route.page !== 'rewards';
    const resumed = returning && rewardReturn?.hash === renderedHash && Boolean(rewardReturn.quiz);
    if (resumed) quiz = rewardReturn.quiz;
    else if (previousRoute && previousRoute.book !== route.book) quiz = null;
    if (returning) rewardReturn = null;
    if (route.page === 'rewards' && previousRoute?.page !== 'rewards') {
      rewardReturn = { hash: previousHash || pageUrl('map'), quiz };
    }
    ({ units, entries } = books[route.book]);
    useState(data);
    window.clearInterval(timer);
    stopSpeech();
    let html;
    if (route.page === 'unit') {
      if (!wasCleared && !updateState((progress) => {
        if (progress.lastUnit === route.unit.id && progress.units[route.unit.id]) return false;
        progress.units[route.unit.id] ??= { viewed: true };
        progress.lastUnit = route.unit.id;
      })) return;
      if (route.section === 'quiz' && !resumed && (!quiz || previousRoute?.section !== 'quiz' || previousRoute.unit !== route.unit)) {
        startQuiz('unit', route.unit);
      }
      html = renderUnit(route.unit, route.section);
    } else if (route.page === 'review') {
      if (route.practice && !resumed) startQuiz('review', route.reviewType);
      html = renderReview(route.practice, route.reviewType);
    } else if (route.page === 'practice') {
      if (route.mode && (quiz?.mode !== route.mode || quiz.scopeKey !== scopeKey(route.units))) {
        startQuiz(route.mode, route.units);
      }
      html = renderPractice();
    } else if (route.page === 'rewards') {
      html = '<div class="inside" id="rewards-root"></div>';
    } else if (route.page === 'papers') {
      html = '<div class="inside paper-page" id="paper-root"></div>';
    } else {
      html = route.page === 'progress' ? renderProgress() : renderMap();
    }
    if (!wasCleared && data.activeBook !== route.book && !updateState(() => false)) return;
    const samePracticePicker = previousRoute?.page === 'practice' && !previousRoute.mode
      && route.page === 'practice' && !route.mode && previousRoute.book === route.book;
    main.innerHTML = html;
    if (route.page === 'rewards') {
      unmountRewards = window.mountIslandStarRewards(main.querySelector('#rewards-root'), {
        read: () => data.rewardStars, update: updateRewards, escape, backHref: rewardReturn?.hash || pageUrl('map'),
      });
    } else if (route.page === 'papers') {
      const root = main.querySelector('#paper-root');
      const book = window.islandPapers?.getBook(route.book);
      if (book && window.mountIslandPaper) {
        const paper = route.paperId && window.islandPapers.getPaper(route.book, route.paperId);
        const entriesByKey = new Map(entries.map((entry) => [entry.key, entry]));
        unmountPaper = window.mountIslandPaper(root, {
          book, paper, escape, speak, stopSpeech, update: updateState,
          read: () => paper ? state.papers[paper.id] : null,
          getStarGrade: () => data.rewardStars.grade,
          record: (progress, attempts, starGrade, eventId) => {
            const results = attempts.map(({ item, correct }) => ({ key: item.key, correct, eventId }));
            rewardRules.award(data.rewardStars, route.book, results, starGrade);
            const known = attempts.flatMap(({ item, correct, unsure }) => {
              const entry = entriesByKey.get(item.key);
              return entry ? [{ entry, correct, unsure }] : [];
            });
            if (known.length) recordAttempts(progress, known, 'papers', false);
            refreshProgress();
          },
        });
      } else {
        root.textContent = '试卷暂未加载，请联网后刷新页面。';
      }
    } else {
      renderQuiz();
    }
    if (route.mode === 'exam' && quiz.deadline !== null && !quiz.complete) {
      timer = window.setInterval(updateTimer, 1000);
    }
    refreshBook();
    refreshProgress();
    if (samePracticePicker) {
      const focusTarget = pendingScopeFocus ? main.querySelector(pendingScopeFocus) : null;
      pendingScopeFocus = null;
      focusTarget?.focus({ preventScroll: true });
    } else {
      pendingScopeFocus = null;
      window.scrollTo(0, 0);
      if (previousRoute) main.focus({ preventScroll: true });
    }
  }

  function togglePracticeScope(scope) {
    if (route.page !== 'practice' || route.mode) return;
    let nextUnits = [];
    if (scope !== 'all') {
      const clicked = units.find((item) => item.id === scope);
      if (!clicked) return;
      if (!route.units.length) {
        nextUnits = [clicked];
      } else if (route.units.includes(clicked)) {
        nextUnits = route.units.filter((item) => item !== clicked);
      } else {
        const chosen = new Set([...route.units, clicked]);
        nextUnits = units.filter((item) => chosen.has(item));
      }
    }
    pendingScopeFocus = `[data-scope="${scope}"]`;
    const targetHash = practiceScopeUrl(nextUnits);
    if (location.hash === targetHash) {
      pendingScopeFocus = null;
      return;
    }
    location.hash = targetHash;
  }

  main.addEventListener('input', (event) => {
    if (event.target.id !== 'written-answer' || quiz.answer !== null) return;
    quiz.draft = event.target.value;
    main.querySelector('[data-quiz="check"]').disabled = !quiz.draft.trim();
  });

  main.addEventListener('submit', (event) => {
    if (event.target.id !== 'question-form') return;
    event.preventDefault();
    checkAnswer();
  });

  main.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.id === 'request-reset') {
      if (typeof resetDialog.showModal === 'function') resetDialog.showModal();
      else if (window.confirm(document.querySelector('#reset-description').textContent)) clearRecords();
      return;
    }
    if (button.dataset.scope) {
      togglePracticeScope(button.dataset.scope);
      return;
    }
    if (button.dataset.say) {
      speak(button.dataset.say);
      return;
    }
    if (!quiz) return;
    if (button.dataset.option !== undefined && quiz.answer === null) {
      const index = Number(button.dataset.option);
      if (quiz.entries[quiz.index].question.type === 'order') {
        if (!quiz.selected.includes(index)) quiz.selected.push(index);
        const next = quiz.options.findIndex((_, position) => !quiz.selected.includes(position));
        const focus = next === -1 ? '[data-quiz="check"]' : `[data-option="${next}"]`;
        renderQuiz(focus);
      } else {
        quiz.selected = [index];
        renderQuiz(`[data-option="${index}"]`);
      }
      return;
    }
    if (button.dataset.remove !== undefined && quiz.answer === null) {
      const [index] = quiz.selected.splice(Number(button.dataset.remove), 1);
      renderQuiz(`[data-option="${index}"]`);
      return;
    }
    switch (button.dataset.quiz) {
      case 'next':
        if (quiz.answer !== null) nextQuestion();
        break;
      case 'skip':
        nextQuestion();
        break;
      case 'unsure':
        markUnsure();
        break;
      case 'begin-exam':
        quiz.starGrade = (loadState() || data).rewardStars.grade;
        quiz.deadline = Date.now() + examMinutes * 60_000;
        renderQuiz('#question-title');
        timer = window.setInterval(updateTimer, 1000);
        break;
      case 'submit-exam':
        if (window.confirm('现在交卷？未作答的题目计为 0 分。')) finishQuiz();
        break;
      case 'transcript':
        quiz.transcript = !quiz.transcript;
        renderQuiz('[data-quiz="transcript"]');
        break;
      case 'meaning':
        quiz.meaning = !quiz.meaning;
        renderQuiz('[data-quiz="meaning"]');
        break;
      case 'restart':
        startQuiz(quiz.mode, quiz.mode === 'unit' ? quiz.unit : quiz.mode === 'review' ? quiz.reviewType : quiz.units);
        renderQuiz('#question-title');
        break;
    }
  });

  function clearRecords() {
    const cleared = emptyState();
    cleared.rewardStars = (loadState() || data).rewardStars;
    cleared.activeBook = route.book;
    cleared.resetId = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    useState(cleared);
    const persisted = saveState();
    const remaining = persisted ? null : loadState();
    if (remaining) {
      useState(remaining);
    } else {
      quiz = null;
      renderPage({ reset: true });
    }
    const status = document.querySelector('.reset-status');
    if (status) {
      status.textContent = persisted ? '各册学习记录已清除。'
        : remaining ? '浏览器未能清除已保存的学习记录。'
          : '已清除本次会话的记录，浏览器未允许写入存储。';
      status.focus();
    }
  }

  function preventTouchZoom() {
    if (!('GestureEvent' in window) || !navigator.maxTouchPoints) return;

    // WebKit can still interpret two taps as zoom on an otherwise scrollable page.
    const tapControls = 'a, button, input, label, select, textarea, summary, [contenteditable]';
    const cancel = (event) => {
      if (event.cancelable) event.preventDefault();
    };
    const distance = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    const isBlank = (target) => target instanceof Element && !target.closest(tapControls)
      && ![...target.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
    let start;
    let previous;
    const reset = () => {
      start = null;
      previous = null;
    };

    document.addEventListener('gesturestart', cancel, { passive: false });
    document.addEventListener('gesturechange', cancel, { passive: false });
    document.addEventListener('touchstart', (event) => {
      const { target, touches, timeStamp } = event;
      if (touches.length !== 1 || !isBlank(target)) {
        reset();
        return;
      }
      start = { touch: touches[0], timeStamp };
    }, { passive: true });
    document.addEventListener('touchmove', (event) => {
      if (start && (event.touches.length !== 1 || distance(start.touch, event.touches[0]) > 12)) reset();
    }, { passive: true });
    document.addEventListener('touchcancel', reset, { passive: true });
    document.addEventListener('touchend', (event) => {
      const { changedTouches, target, timeStamp, touches } = event;
      if (!start || touches.length || changedTouches.length !== 1
        || timeStamp - start.timeStamp > 250 || distance(start.touch, changedTouches[0]) > 12) {
        reset();
        return;
      }
      const touch = changedTouches[0];
      if (previous?.target === target && timeStamp - previous.timeStamp <= 350 && distance(previous.touch, touch) <= 24) {
        cancel(event);
        reset();
      } else {
        previous = { target, touch, timeStamp };
        start = null;
      }
    }, { passive: false });
  }

  document.querySelector('#cancel-reset').addEventListener('click', () => resetDialog.close());
  document.querySelector('#confirm-reset').addEventListener('click', () => {
    if (!resetDialog.open) return;
    resetDialog.close();
    clearRecords();
  });

  document.querySelector('.skip-link').addEventListener('click', (event) => {
    event.preventDefault();
    main.focus();
    main.scrollIntoView({ block: 'start' });
  });
  window.addEventListener('hashchange', renderPage);
  window.addEventListener('storage', (event) => {
    if (event.key !== storageKey && event.key !== null) return;
    const latest = loadState() || emptyState();
    const cleared = latest.resetId !== data.resetId || event.newValue === null;
    if (cleared) quiz = null;
    useState(latest);
    if (cleared || route.page === 'rewards') renderPage({ reset: cleared });
    else refreshProgress();
  });
  preventTouchZoom();
  renderPage();

  const offlineStatus = document.querySelector('#offline-status');
  function showOfflineStatus(text, detail = text) {
    if (!offlineStatus) return;
    offlineStatus.textContent = text;
    offlineStatus.title = detail;
  }

  if (window.isSecureContext && 'serviceWorker' in navigator) {
    const workers = navigator.serviceWorker;
    const checkCache = () => workers.controller?.postMessage({ type: 'check-offline-cache' });
    const showIncomplete = () => showOfflineStatus('缓存未完成', '请联网后刷新页面，完成离线缓存。');
    workers.addEventListener('message', (event) => {
      if (event.source !== workers.controller || event.data?.type !== 'offline-cache') return;
      if (!event.data.ready) return showIncomplete();
      if (event.data.version === globalThis.LEARN_EN_VERSION) {
        showOfflineStatus('离线可用', '本机已缓存当前版本及全部册次练习。');
      } else {
        showOfflineStatus('已缓存 ' + event.data.version, '重新打开学习页即可使用缓存版本。');
      }
    });
    workers.addEventListener('controllerchange', checkCache);
    async function registerOffline(reconnect = false) {
      if (!workers.controller) showOfflineStatus('正在缓存…');
      checkCache();
      try {
        const registration = await workers.register('./sw.js', { updateViaCache: 'none' });
        function watchInstall() {
          const worker = registration.installing;
          if (!worker) {
            if (!registration.active && !registration.waiting && !workers.controller) showIncomplete();
            return;
          }
          worker.addEventListener('statechange', () => {
            if (worker.state === 'redundant' && !workers.controller) showIncomplete();
          });
        }
        registration.onupdatefound = watchInstall;
        watchInstall();
        if (reconnect && registration.active && !registration.installing) await registration.update();
      } catch {
        if (!workers.controller) showIncomplete();
      }
    }
    registerOffline();
    window.addEventListener('online', () => registerOffline(true));
  } else {
    showOfflineStatus('仅在线使用', '请用支持离线缓存的浏览器打开 HTTPS 学习网址。');
  }
  }

  async function ensureBooksLoaded() {
    async function load(globalName, file) {
      if (window[globalName]) return;
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = './assets/' + file + '.js';
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
      if (!window[globalName]) throw new Error('教材资源加载失败：' + file);
    }
    await load('primaryPractice', 'primary-practice');
    const scripts = [];
    for (let grade = 1; grade <= 9; grade++) {
      if (grade === 6) continue;
      for (const term of ['a', 'b']) {
        const suffix = grade + term;
        scripts.push(load('CURRICULUM_' + suffix.toUpperCase(), 'curriculum-' + suffix));
        if (grade === 5) scripts.push(load('EXAM_BANK_' + suffix.toUpperCase(), 'exam-bank-' + suffix));
      }
    }
    await Promise.all([
      ...scripts, load('islandStars', 'star-rewards'), load('mountIslandStarRewards', 'star-rewards-ui'),
    ]);
  }

  ensureBooksLoaded().then(bootApp).catch(() => {
    document.querySelector('#main').textContent = '课程未能加载，请联网后刷新页面重试。';
  });
})();
