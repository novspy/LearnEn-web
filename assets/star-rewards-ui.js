'use strict';

window.mountIslandStarRewards = (container, { read, update, escape, backHref }) => {
  const stars = window.islandStars;
  const gradeLabels = ['未设置', '一年级', '二年级', '三年级', '四年级', '五年级', '六年级'];
  const periods = { day: '今日', week: '本周', month: '本月' };
  let selected = '';
  let notice;
  let timer;
  let destroyed = false;

  function availability(item, status, minutes) {
    if (status.used) return periods[item.period] + '已兑换';
    if (item.minutes && minutes + item.minutes > stars.dailyMinuteLimit) return '今日剩余可兑时长不足';
    if (status.shortfall) return '还差 ' + status.shortfall + ' 颗星';
    return status.available ? '可兑换' : '暂时无法兑换';
  }

  function message(scope) {
    if (!notice || notice.scope !== scope) return '';
    return `<p role="status" tabindex="-1" data-star-notice class="sr-notice ${notice.error ? 'sr-error' : ''}">${escape(notice.text)}</p>`;
  }

  function card(item, wallet, now, minutes) {
    const status = stars.rewardStatus(wallet, item.id, now);
    const choosing = selected === item.id && status.available;
    const id = escape(item.id);
    const label = escape(item.label);
    return `<li class="sr-item">
      <div class="sr-item-info">
        <img class="sr-item-icon" src="./assets/rewards/${id}.png" width="128" height="128" alt="">
        <div><h3>${label}</h3><p><span class="sr-cost"><span aria-hidden="true">★</span> ${item.cost} 颗星</span>
          <span> · ${escape(availability(item, status, minutes))}</span></p></div>
      </div>
      ${choosing ? `<div class="sr-confirm" role="group" aria-label="确认兑换${label}">
        <p>花 ${item.cost} 颗星兑换「${label}」？兑换后还剩 ${wallet.balance - item.cost} 颗星。</p>
        <div class="sr-confirm-actions">
          <button class="button secondary" type="button" data-star-cancel>取消</button>
          <button class="button primary" type="button" data-star-confirm="${id}">确认兑换</button>
        </div></div>` :
        `<button class="button secondary sr-select" type="button" data-star-reward="${id}"
          aria-label="兑换${label}" ${status.available ? '' : 'disabled'}>兑换</button>`}
      ${message(item.id)}
    </li>`;
  }

  function render() {
    if (destroyed) return;
    const wallet = read();
    const now = new Date();
    const minutes = stars.redeemedMinutesToday(wallet, now);
    const hasEarned = Object.keys(wallet.earned).length > 0;
    const minimumGrade = gradeLabels[Math.max(1, wallet.grade - 1)];
    const groups = [
      ['day', '每日奖励', '每天每档可兑一次，合计最多 ' + stars.dailyMinuteLimit + ' 分钟。'],
      ['week', '每周奖励', '每种奖励每周可兑一次。'],
      ['month', '每月奖励', '每种奖励每月可兑一次。'],
    ];
    container.innerHTML = `<div class="inside sr-page">
      ${backHref ? `<a class="back-link" href="${escape(backHref)}">← 返回练习</a>` : ''}
      <header class="page-heading"><h1>星星兑换</h1><p>用练习攒下的星星选奖励，兑换后请家长确认并兑现。</p></header>
      <section class="sr-summary" aria-label="星星余额和今日游戏时长">
        <div class="sr-balance"><span>可用星星</span><strong><span aria-hidden="true">★</span> ${wallet.balance}<small> 颗</small></strong></div>
        <div class="sr-time"><span>今日已兑游戏时间</span><strong>${minutes} <small>/ ${stars.dailyMinuteLimit} 分钟</small></strong>
          <progress value="${minutes}" max="${stars.dailyMinuteLimit}" aria-label="今日已兑游戏时间"></progress></div>
      </section>
      <section class="content-box sr-grade">
        <div><h2>学习年级</h2>
          <p>${wallet.grade ? '当前为' + gradeLabels[wallet.grade] + '，答对' + minimumGrade + '及以上的题目可攒星。' : '先设置当前就读的年级，答对符合要求的题目可攒星。'}</p>
          <p>专项练习、单元挑战、错题复习、模拟练习和整卷刷题都可攒星。同一道题跨练习最多攒两颗星。获得第一颗星后，学习年级只能调高。</p>
        </div>
        <form data-star-grade-form class="sr-grade-form">
          <label class="sr-sr-only" for="star-grade">当前就读年级</label>
          <select id="star-grade" name="grade" required>
            <option value="" disabled ${!wallet.grade ? 'selected' : ''}>选择年级</option>
            ${gradeLabels.slice(1).map((label, i) => `<option value="${i + 1}" ${wallet.grade === i + 1 ? 'selected' : ''}
              ${hasEarned && i + 1 < wallet.grade ? 'disabled' : ''}>${label}</option>`).join('')}
          </select><button class="button secondary" type="submit">保存年级</button>
        </form>${message('grade')}
      </section>
      ${groups.map(([period, title, rule]) => `<section class="content-box sr-group">
        <h2>${title}</h2><p class="sr-rule">${rule}</p>
        <ul>${stars.rewards.filter((item) => item.period === period).map((item) => card(item, wallet, now, minutes)).join('')}</ul>
      </section>`).join('')}
    </div>`;
  }

  function finish(scope, changed, saved, success, denied) {
    if (destroyed) return;
    selected = '';
    notice = { scope, text: changed === false ? denied : !saved ? '保存失败，请检查浏览器存储后再试。' : success, error: !changed || !saved };
    render();
    container.querySelector('[data-star-notice]')?.focus();
  }

  function submit(event) {
    if (!event.target.matches('[data-star-grade-form]')) return;
    event.preventDefault();
    const grade = Number(event.target.elements.grade.value);
    if (!(grade >= 1 && grade <= 6)) return;
    let changed;
    const saved = update((wallet) => (changed = stars.setGrade(wallet, grade)));
    finish('grade', changed, saved, '学习年级已设为' + gradeLabels[grade] + '。', '已获得星星，学习年级只能调高。');
  }

  function click(event) {
    const button = event.target.closest('button');
    if (!button || button.disabled || !container.contains(button)) return;
    if (button.hasAttribute('data-star-cancel')) {
      const oldId = selected;
      selected = '';
      render();
      container.querySelector(`[data-star-reward="${oldId}"]`)?.focus();
      return;
    }
    const id = button.dataset.starReward || button.dataset.starConfirm;
    const item = stars.rewards.find((reward) => reward.id === id);
    if (!item) return;
    if (button.hasAttribute('data-star-confirm') && selected === id) {
      selected = '';
      let changed;
      let denied = '';
      const saved = update((wallet) => {
        const now = new Date();
        changed = stars.redeem(wallet, id, now);
        if (!changed) denied = availability(item, stars.rewardStatus(wallet, id, now), stars.redeemedMinutesToday(wallet, now));
        return changed;
      });
      finish(id, changed, saved, '已兑换「' + item.label + '」，扣除 ' + item.cost + ' 颗星。', denied + '。');
    } else if (button.hasAttribute('data-star-reward')) {
      notice = null;
      selected = id;
      render();
      container.querySelector('[data-star-cancel]')?.focus();
    }
  }

  function scheduleMidnight() {
    const now = new Date();
    const next = new Date(now);
    next.setHours(24, 0, 0, 0);
    timer = setTimeout(() => {
      selected = '';
      notice = null;
      render();
      scheduleMidnight();
    }, next - now + 50);
  }

  container.addEventListener('click', click);
  container.addEventListener('submit', submit);
  render();
  scheduleMidnight();
  return () => {
    destroyed = true;
    clearTimeout(timer);
    container.removeEventListener('click', click);
    container.removeEventListener('submit', submit);
  };
};
