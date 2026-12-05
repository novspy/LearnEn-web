'use strict';

window.islandStars = (() => {
  const rewards = Object.freeze([
    { id: 'game-10', label: '玩游戏 10 分钟', cost: 70, period: 'day', minutes: 10 },
    { id: 'game-15', label: '玩游戏 15 分钟', cost: 100, period: 'day', minutes: 15 },
    { id: 'game-20', label: '玩游戏 20 分钟', cost: 130, period: 'day', minutes: 20 },
    { id: 'mixue', label: '蜜雪冰城一杯', cost: 180, period: 'week' },
    { id: 'fried-chicken', label: '炸鸡一份', cost: 180, period: 'week' },
    { id: 'hairy-crab', label: '大闸蟹一份', cost: 500, period: 'month' },
  ].map(Object.freeze));
  const rewardById = new Map(rewards.map((reward) => [reward.id, reward]));
  const gameRewards = rewards.filter(({ minutes }) => minutes);
  const dailyMinuteLimit = gameRewards.reduce((total, { minutes }) => total + minutes, 0);
  const monthKey = /^\d{4}-(?:0[1-9]|1[0-2])$/;
  const dayKey = /^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/;
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  const gradeLabels = Object.freeze(['未设置', '一年级', '二年级', '三年级', '四年级', '五年级', '六年级', '七年级', '八年级', '九年级']);
  const gradeIsValid = (grade) => Number.isInteger(grade) && grade >= 1 && grade < gradeLabels.length;
  const objectValues = (value) => value && typeof value === 'object' && !Array.isArray(value) ? value : {};

  function readState(saved) {
    const value = objectValues(saved);
    const savedEvents = objectValues(value.firstEvents);
    const earned = Object.create(null);
    const firstEvents = Object.create(null);
    for (const [key, count] of Object.entries(objectValues(value.earned))) {
      if (!key || (count !== 1 && count !== 2)) continue;
      earned[key] = count;
      if (count === 1 && own(savedEvents, key) && typeof savedEvents[key] === 'string' && savedEvents[key]) {
        firstEvents[key] = savedEvents[key];
      }
    }
    const redeemed = Object.create(null);
    const savedRedemptions = objectValues(value.redeemed);
    for (const { id, period } of rewards) {
      if (!own(savedRedemptions, id) || !Array.isArray(savedRedemptions[id])) continue;
      const pattern = period === 'month' ? monthKey : dayKey;
      redeemed[id] = [...new Set(savedRedemptions[id].filter((key) => typeof key === 'string' && pattern.test(key)))];
    }
    return {
      grade: gradeIsValid(value.grade) ? value.grade : 0,
      balance: Number.isSafeInteger(value.balance) && value.balance > 0 ? value.balance : 0,
      earned, firstEvents, redeemed,
    };
  }

  function gradeForBook(bookId) {
    if (bookId === 'upper' || bookId === 'lower') return 6;
    const match = typeof bookId === 'string' && /^g([1-9])[ab]$/.exec(bookId);
    return match ? Number(match[1]) : 0;
  }

  function setGrade(state, grade) {
    if (!gradeIsValid(grade)) return false;
    if (grade < state.grade && Object.keys(state.earned).length > 0) return false;
    state.grade = grade;
    return true;
  }

  function award(state, bookId, attempts, minGrade = state.grade) {
    if (!gradeIsValid(state.grade) || !gradeIsValid(minGrade) || !Array.isArray(attempts)) return 0;
    const threshold = Math.max(1, state.grade - 1, minGrade - 1);
    if (gradeForBook(bookId) < threshold) return 0;
    const seen = new Set();
    let awarded = 0;
    for (const attempt of attempts) {
      const { key, correct, eventId } = attempt || {};
      if (correct !== true || typeof key !== 'string' || !key || seen.has(key)) continue;
      const count = own(state.earned, key) ? state.earned[key] : 0;
      if (count >= 2 || (eventId && own(state.firstEvents, key) && state.firstEvents[key] === eventId)) continue;
      if (!Number.isSafeInteger(state.balance + awarded + 1)) break;
      seen.add(key);
      state.earned[key] = count + 1;
      if (count === 0 && typeof eventId === 'string' && eventId) state.firstEvents[key] = eventId;
      if (count === 1) delete state.firstEvents[key];
      awarded++;
    }
    state.balance += awarded;
    return awarded;
  }

  function localMonth(date) {
    return String(date.getFullYear()).padStart(4, '0') + '-' + String(date.getMonth() + 1).padStart(2, '0');
  }

  function periodKey(period, now) {
    if (!now || typeof now.getTime !== 'function' || !Number.isFinite(now.getTime())) return '';
    if (period === 'month') return localMonth(now);
    const date = new Date(now.getTime());
    if (period === 'week') date.setDate(date.getDate() - (date.getDay() + 6) % 7);
    return localMonth(date) + '-' + String(date.getDate()).padStart(2, '0');
  }

  function rewardStatus(state, id, now = new Date()) {
    const reward = rewardById.get(id);
    const key = reward && periodKey(reward.period, now);
    if (!key) return { available: false, shortfall: 0, used: 0, remaining: 0 };
    const used = Number((state.redeemed[id] || []).includes(key));
    const shortfall = Math.max(0, reward.cost - state.balance);
    return { available: !used && shortfall === 0, shortfall, used, remaining: 1 - used };
  }

  function redeem(state, id, now = new Date()) {
    if (!rewardStatus(state, id, now).available) return false;
    const { cost, period } = rewardById.get(id);
    if (!state.redeemed[id]) state.redeemed[id] = [];
    state.redeemed[id].push(periodKey(period, now));
    state.balance -= cost;
    return true;
  }

  function redeemedMinutesToday(state, now = new Date()) {
    return gameRewards.reduce((total, { id, minutes }) => total + rewardStatus(state, id, now).used * minutes, 0);
  }

  return { readState, gradeLabels, gradeForBook, setGrade, award, rewards, dailyMinuteLimit, rewardStatus, redeem, redeemedMinutesToday };
})();
