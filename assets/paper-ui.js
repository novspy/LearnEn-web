'use strict';

window.mountIslandPaper = function (container, { book, paper, read, update, record, getStarGrade, escape, speak, stopSpeech }) {
  const api = window.islandPapers;
  const url = `#papers/${book.id}`;
  const modeName = { practice: '逐题讲解', exam: '交卷后讲解' };
  const button = (label, action, attr = '') => `<button type="button" class="button secondary" data-paper-action="${action}" ${attr}>${label}</button>`;
  const actionButton = (label, action, attr = '') => `<button type="button" class="button primary" data-paper-action="${action}" ${attr}>${label}</button>`;
  const answerText = (response) => Array.isArray(response) ? response.join(' ') : response || '未作答';
  const elapsed = (run) => run.mode === 'exam' && Date.now() >= run.deadline;
  const paperTotal = (meta) => `${meta.questionCount} 题 · ${meta.durationMinutes} 分钟 · ${meta.totalPoints} 分`;
  const title = (meta) => `第 ${meta.number} 套 <span class="paper-level" data-level="${escape(meta.difficulty)}">${escape(meta.difficultyLabel)}</span>`;
  const back = `<a class="text-button" href="${url}">← 返回本学期试卷</a>`;
  const revision = paper?.revision;
  let run = null;

  function validRun(saved) {
    if (!saved || saved.revision !== revision || !Object.hasOwn(modeName, saved.mode) || !Array.isArray(saved.responses)
      || !Array.isArray(saved.confirmed) || !Number.isInteger(saved.index) || !paper.items[saved.index]) return null;
    return saved;
  }

  function catalog() {
    return `<header class="page-heading"><h1>整卷刷题</h1><p>${escape(book.label)} · 全学期综合练习</p></header>
      ${book.note ? `<p class="book-edition-note">${escape(book.note)}</p>` : ''}
      <div class="paper-grid">${book.papers.map((meta) => `<a class="content-box paper-card" href="${url}/${meta.id}">
        <h2>${title(meta)}</h2><p>${paperTotal(meta)}</p><p>${escape(meta.difficultyNote)}</p></a>`).join('')}</div>`;
  }

  function ready() {
    return `<section class="content-box paper-panel"><h2>选择做题模式</h2>
      <div class="paper-modes">
        <div>${actionButton(modeName.practice, 'start', 'data-value="practice"')}<p>提交一题就看本题得分和解析，按自己的节奏练习。</p></div>
        <div>${actionButton(modeName.exam, 'start', 'data-value="exam"')}<p>限时 ${paper.durationMinutes} 分钟，期间可改答案，到时自动交卷。</p></div>
      </div><p class="paper-muted">两种模式都可中途返回继续。限时模式离开页面仍然计时。</p>
      <ul class="paper-sections">${paper.sections.map((section) => `<li>${escape(section.label)}<span>${section.count} 题 · ${section.points} 分</span></li>`).join('')}</ul></section>`;
  }

  function explanation(item, result, response, unsure, detail = false) {
    const verdict = result.correct ? `答对 · ${result.points} / ${item.points} 分` :
      `${unsure ? '暂时不会' : result.answered ? '答错' : '未作答'} · 0 / ${item.points} 分`;
    return `<div class="paper-explanation ${result.correct ? 'paper-good' : 'paper-correction'}">
      ${detail && item.passage ? `<p class="paper-passage" lang="en">${escape(item.passage)}</p>` : ''}
      <p><strong>${verdict}</strong></p><p>你的答案：${escape(unsure ? '暂时不会' : answerText(response))}</p>
      <p>参考答案：${escape(api.formatAnswer(item))}</p><p>${escape(item.explanation)}</p>
      ${item.audio ? `<p lang="en">听力原文：${escape(item.audio)}</p>` : ''}
      ${item.example ? `<p lang="en">${escape(item.example)}</p>` : ''}
      ${item.exampleTranslation ? `<p>${escape(item.exampleTranslation)}</p>` : ''}</div>`;
  }

  function review() {
    const grade = api.scorePaper(paper, run.mode === 'exam' ? run.responses
      : run.responses.map((response, i) => run.confirmed[i] === 'yes' ? response : null));
    const unsureBySection = new Map();
    paper.items.forEach((item, index) => {
      if (run.confirmed[index] === 'unsure') unsureBySection.set(item.section, (unsureBySection.get(item.section) || 0) + 1);
    });
    const unsure = [...unsureBySection.values()].reduce((sum, count) => sum + count, 0);
    return `<section class="content-box paper-panel" aria-labelledby="paper-result">
      <h2 id="paper-result" tabindex="-1">${run.timedOut ? '时间到，已交卷' : '本卷已完成'}</h2>
      <p class="result-score"><strong>${grade.score}</strong> / ${grade.totalPoints} 分</p>
      <p>答对 ${grade.correct} 题 · 答错 ${grade.incorrect} 题 · 未答 ${grade.unanswered - unsure} 题${unsure ? ` · 暂时不会 ${unsure} 题` : ''}</p>
      <div class="result-actions">${actionButton('重新做卷', 'restart')}${back}</div>
      <h3>分项成绩</h3><ul class="paper-sections">${grade.sections.map((section) => `<li>${escape(section.label)}<span>${section.score} / ${section.maxPoints} 分 · 错 ${section.incorrect} · 未答 ${section.unanswered - (unsureBySection.get(section.id) || 0)}${unsureBySection.has(section.id) ? ` · 暂时不会 ${unsureBySection.get(section.id)}` : ''}</span></li>`).join('')}</ul>
      <div class="paper-analysis"><h3>逐题解析</h3>
      <label class="paper-filter"><input type="checkbox" data-paper-filter> 只看错题和未答题</label>
      ${paper.items.map((item, i) => `<details class="paper-detail" ${grade.results[i].correct ? 'data-correct' : ''}>
        <summary>第 ${i + 1} 题 · ${escape(item.sectionLabel)} · ${grade.results[i].points} / ${item.points} 分</summary>
        <p>${escape(item.prompt)}</p>${explanation(item, grade.results[i], run.responses[i], run.confirmed[i] === 'unsure', true)}</details>`).join('')}</div></section>`;
  }

  function controls(item, response, locked) {
    const disabled = locked ? 'disabled' : '';
    if (item.type === 'write') return `<label class="paper-write">英文答案<input data-paper-input type="text" value="${escape(response || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="240" ${disabled}></label>`;
    if (item.type === 'order') {
      const selected = Array.isArray(response) ? response : [];
      const remainder = selected.slice();
      const words = item.options.map(api.orderWord);
      if (api.isCorrect(item, words)) {
        const swap = words.findIndex((entry) => entry !== words[0]);
        if (swap > 0) [words[0], words[swap]] = [words[swap], words[0]];
      }
      const pieces = (tokens, action, pool = false) => tokens.map((token, index) => {
        const used = pool ? remainder.indexOf(token) : -1;
        if (used >= 0) remainder.splice(used, 1);
        return button(escape(token), action, `data-value="${pool ? escape(token) : index}" ${used >= 0 || locked ? 'disabled' : ''}`);
      }).join('');
      return `<p class="paper-muted">点词块组成句子，再点已选词可移除。</p><div class="paper-tokens paper-chosen" aria-label="已选词块">${pieces(selected, 'remove') || '点下方词块开始排序'}</div>
        <div class="paper-tokens" aria-label="可选词块">${pieces(words, 'append', true)}</div>`;
    }
    return `<div class="paper-options">${item.options.map((option) =>
      button(escape(option), 'choose', `data-value="${escape(option)}" aria-pressed="${response === option}" ${disabled}`)).join('')}</div>`;
  }

  function exercise() {
    const i = run.index;
    const item = paper.items[i];
    const response = run.responses[i];
    const live = run.mode === 'practice';
    const locked = live && Boolean(run.confirmed[i]);
    const answered = paper.items.filter((candidate, n) => live ? run.confirmed[n] : api.isAnswered(candidate, run.responses[n])).length;
    const earned = live ? paper.items.reduce((sum, candidate, n) => sum + (run.confirmed[n] === 'yes' && api.isCorrect(candidate, run.responses[n]) ? candidate.points : 0), 0) : 0;
    const correct = locked && api.isCorrect(item, response);
    return `<section class="content-box paper-panel">
      <div class="paper-status"><span>${modeName[run.mode]} · 已答 ${answered} / ${paper.items.length}</span>
        ${live ? `<strong>已得 ${earned} 分</strong>` : '<strong id="paper-clock" aria-label="剩余时间"></strong>'}</div>
      <progress value="${answered}" max="${paper.items.length}" aria-label="已作答进度"></progress>
      <h2 id="paper-question" tabindex="-1">第 ${i + 1} 题 <small>${escape(item.sectionLabel)} · ${item.points} 分</small></h2>
      ${item.passage ? `<p class="paper-passage" lang="en">${escape(item.passage)}</p>` : ''}
      <p class="paper-prompt">${escape(item.prompt)}</p>
      ${item.audio ? `${button('▶ 播放听力', 'speak')}<p id="speech-status" role="status"></p>` : ''}
      ${controls(item, response, locked)}
      ${locked ? `<div id="paper-feedback" tabindex="-1">${explanation(item, { correct, answered: true, points: correct ? item.points : 0 }, response, run.confirmed[i] === 'unsure')}</div>` : ''}
      <div class="paper-actions">${button('上一题', 'prev', i === 0 ? 'disabled' : '')}
        ${live && !locked ? actionButton('提交本题', 'check', api.isAnswered(item, response) ? '' : 'disabled') + button('暂时不会', 'unsure') : ''}
        ${button('下一题', 'next', i === paper.items.length - 1 ? 'disabled' : '')}</div>
      <details class="paper-detail" ${run.showSheet ? 'open' : ''}><summary>答题卡</summary>
        <div class="paper-sheet">${paper.items.map((candidate, n) => button(String(n + 1), 'jump', `data-value="${n}" aria-label="第 ${n + 1} 题" ${n === i ? 'aria-current="step"' : ''} ${(live ? run.confirmed[n] : api.isAnswered(candidate, run.responses[n])) ? 'data-answered' : ''}`)).join('')}</div></details>
      </section>`;
  }

  function paint(focus) {
    if (!paper) { container.innerHTML = catalog(); return; }
    const turnIn = run && !run.complete ? button('交卷', 'finish') : '';
    container.innerHTML = `<header class="page-heading">
      <div class="paper-heading-actions">${back}${turnIn}</div>
      <h1>${title(paper)}</h1><p>${escape(book.label)} · ${paperTotal(paper)}</p></header>
      <p class="book-edition-note">${escape(paper.difficultyNote)}</p>${run ? run.complete ? review() : exercise() : ready()}`;
    clock();
    if (focus) {
      const target = container.querySelector(focus);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: 'nearest' });
    }
  }

  function clock() {
    if (run?.complete || run?.mode !== 'exam') return;
    if (elapsed(run)) { finish(true); return; }
    const field = container.querySelector('#paper-clock');
    const seconds = Math.ceil((run.deadline - Date.now()) / 1000);
    const text = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
    if (field && field.textContent !== text) {
      field.textContent = text;
      field.classList.toggle('paper-low', seconds < 60);
    }
  }

  function change(fn) {
    let next = run;
    let stale = false;
    const ok = update((progress) => {
      const latest = validRun(progress.papers[paper.id]);
      if (latest?.id !== run?.id) { stale = true; return false; }
      next = fn(latest, progress);
      if (next) progress.papers[paper.id] = next;
      else delete progress.papers[paper.id];
    });
    if (!ok) return false;
    run = stale ? validRun(read()) : next;
    if (stale) paint();
    return !stale;
  }

  function finish(timedOut = false) {
    if (!run || run.complete) return;
    stopSpeech();
    if (!change((latest, progress) => {
      if (latest.complete) return latest;
      if (latest.mode === 'exam') {
        const attempts = paper.items.flatMap((item, i) => api.isAnswered(item, latest.responses[i])
          ? [{ item, correct: api.isCorrect(item, latest.responses[i]) }] : []);
        record(progress, attempts, latest.starGrade ?? 0, latest.id);
      }
      return { ...latest, complete: true, timedOut };
    })) return;
    paint('#paper-result');
  }

  function click(event) {
    const control = event.target.closest('[data-paper-action]');
    if (!control) return;
    const { paperAction: action, value } = control.dataset;
    if (action === 'start' || action === 'restart') {
      if (action === 'start' && !Object.hasOwn(modeName, value)) return;
      if (change(() => action === 'restart' ? null : {
        id: `${Date.now()}-${Math.random()}`, mode: value, revision, index: 0, responses: [], confirmed: [], complete: false,
        deadline: value === 'exam' ? Date.now() + paper.durationMinutes * 60_000 : null,
        starGrade: value === 'exam' ? getStarGrade() : 0,
      })) paint('#paper-question');
      return;
    }
    if (!run || run.complete) return;
    if (elapsed(run)) { finish(true); return; }
    if (action === 'finish') {
      if (window.confirm('现在交卷？未作答的题目计 0 分。')) finish(elapsed(run));
      return;
    }
    const item = paper.items[run.index];
    if (action === 'speak') { speak(item.audio); return; }
    if (['prev', 'next', 'jump'].includes(action)) {
      const index = action === 'jump' ? Number(value) : run.index + (action === 'prev' ? -1 : 1);
      const showSheet = Boolean(container.querySelector('.paper-panel details[open]'));
      stopSpeech();
      if (paper.items[index] && change((latest) => latest.complete ? latest : { ...latest, index, showSheet })) paint('#paper-question');
      return;
    }
    if (run.confirmed[run.index]) return;
    if (action === 'check' || action === 'unsure') {
      if (run.mode !== 'practice') return;
      const unsure = action === 'unsure';
      if (!unsure && !api.isAnswered(item, run.responses[run.index])) return;
      let verdict;
      if (change((latest, progress) => {
        if (latest.complete || latest.index !== run.index || latest.confirmed[run.index]) return latest;
        if (unsure) latest.responses[run.index] = null;
        verdict = !unsure && api.isCorrect(item, latest.responses[run.index]);
        latest.confirmed[run.index] = unsure ? 'unsure' : 'yes';
        record(progress, [{ item, correct: verdict, unsure }], undefined, latest.id);
        return latest;
      })) {
        stopSpeech();
        if (verdict !== undefined) window.playAnswerSound?.(verdict);
        paint('#paper-feedback');
      }
      return;
    }
    const previous = run.responses[run.index] || [];
    const response = action === 'choose' ? value : action === 'append' ? [...previous, value]
      : previous.filter((_, index) => index !== Number(value));
    const focus = action === 'choose' ? `.paper-options [aria-pressed="true"]`
      : '.paper-tokens button:enabled';
    if (saveResponse(response)) paint(focus);
  }

  function saveResponse(response) {
    return change((latest) => {
      if (!latest.complete && latest.index === run.index && !latest.confirmed[run.index]) latest.responses[run.index] = response;
      return latest;
    });
  }

  function input(event) {
    if (event.target.matches('[data-paper-filter]')) {
      container.querySelectorAll('[data-correct]').forEach((row) => { row.hidden = event.target.checked; });
    } else if (event.target.matches('[data-paper-input]')) {
      if (elapsed(run)) { finish(true); return; }
      if (saveResponse(event.target.value)) {
        const check = container.querySelector('[data-paper-action="check"]');
        if (check) check.disabled = !api.isAnswered(paper.items[run.index], event.target.value);
      }
    }
  }

  function keydown(event) {
    if (event.key !== 'Enter' || event.isComposing || !event.target.matches('[data-paper-input]')) return;
    container.querySelector('[data-paper-action="check"]:enabled')?.click();
  }

  if (paper) run = validRun(read());
  paint();
  const poll = paper ? window.setInterval(clock, 500) : null;
  container.addEventListener('click', click);
  container.addEventListener('input', input);
  container.addEventListener('keydown', keydown);
  return () => {
    window.clearInterval(poll);
    container.removeEventListener('click', click);
    container.removeEventListener('input', input);
    container.removeEventListener('keydown', keydown);
  };
};
