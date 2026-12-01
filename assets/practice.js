'use strict';

window.islandPractice = (() => {
  const modes = {
    spell: { title: '看中文写英文', icon: 'pencil', color: 'mint', description: '每组 10 题，优先练没考过和最近拼错的词。' },
    dictation: { title: '听音拼写', icon: 'volume', color: 'blue', description: '听单词或短语的发音，默写你听到的内容。' },
    forms: { title: '拼写与词形', icon: 'bookSpark', color: 'orange', description: '按本册内容练字母拼写、单词形式和常见变化。' },
    grammar: { title: '语法与易错点', icon: 'book', color: 'pink', description: '在本册的句子里练选词、搭配和问答。' },
    sentence: { title: '句型练习', icon: 'map', color: 'purple', description: '根据本册句型练习词序、问句和回答。' },
    listening: { title: '句子与对话听力', icon: 'volume', color: 'teal', description: '从句子和短对话中听出关键信息。' },
    reading: { title: '阅读与完形', icon: 'clipboard', color: 'mint', description: '读短文找细节，联系上下文补全句子。' },
    exam: { title: '限时模拟', icon: 'timer', color: 'orange', description: '词汇、语法、句型、听力和阅读混合出题，交卷后统一判分。' },
  };
  const examMinutes = 20;
  const examPlan = { spell: 5, dictation: 3, forms: 3, grammar: 3, sentence: 2, listening: 2, reading: 2 };
  const examSize = Object.values(examPlan).reduce((total, count) => total + count, 0);
  const practiceRoundSize = 10;
  const unseenRoundSlots = 5;
  const challengeKinds = [
    (entry) => entry.question.type === 'listen',
    (entry) => entry.skill === 'reading' || Boolean(entry.question.passage),
    (entry) => entry.question.type === 'order' || entry.question.type === 'write',
  ];
  const legacySkills = ['meaning', 'grammar', 'listening', 'sentence', 'sentence', 'listening', 'reading'];

  function normalize(text) {
    return text.normalize('NFKC').trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ');
  }

  function unitEntries(unit) {
    return unit.questions.map((question, index) => ({
      key: question.id || `${unit.id}:${index}`, unit, question, skill: question.skill || legacySkills[index],
    }));
  }

  function buildEntries(units, examBank) {
    const originals = units.flatMap(unitEntries);
    const vocabulary = units.flatMap((unit) => unit.words.flatMap((word) => {
      const cue = word.cue || word.meaning;
      const vocab = normalize(word.word);
      return ['spell', 'dictation'].map((skill) => ({
        key: `${unit.id}:${skill}:${vocab}`, unit, skill, vocab, cue,
        question: {
          type: 'write',
          prompt: skill === 'spell' ? '根据中文写出英文' : '听音并写出单词或短语',
          answer: word.word,
          alternatives: word.alternatives,
          audio: skill === 'dictation' ? word.word : undefined,
          explanation: word.meaning,
          example: word.example,
          exampleTranslation: word.translation,
        },
      }));
    }));
    const authored = examBank.map((question) => ({
      key: `exam:${question.id}`,
      unit: units.find((unit) => unit.id === question.unitId),
      question, skill: question.skill,
    }));
    return [...originals, ...vocabulary, ...authored];
  }

  function shuffle(options) {
    const shuffled = [...options];
    for (let index = shuffled.length - 1; index > 0; index--) {
      const swap = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
    }
    return shuffled;
  }

  function chooseWeighted(options) {
    let ticket = Math.random() * options.reduce((total, option) => total + option.weight, 0);
    for (const option of options) {
      ticket -= option.weight;
      if (ticket < 0) return option.entry;
    }
    return options[options.length - 1].entry;
  }

  function sampleWeighted(pool, history, { limit = practiceRoundSize, unseenSlots = unseenRoundSlots, preferences = [] } = {}) {
    let remaining = pool.map((entry) => {
      const result = history[entry.key];
      return { entry, unseen: result === undefined, weight: result === true ? 1 : result === false ? 8 : 6 };
    });
    const chosen = [];
    let reserved = unseenSlots;
    while (chosen.length < limit && remaining.length) {
      const preference = preferences[chosen.length];
      const matching = preference ? remaining.filter((option) => preference(option.entry)) : remaining;
      const eligible = matching.length ? matching : remaining;
      // Reserve places for unseen questions even when there are many mistakes to revisit.
      const unseen = reserved > 0 ? eligible.filter((option) => option.unseen) : [];
      const entry = chooseWeighted(unseen.length ? unseen : eligible);
      chosen.push(entry);
      if (history[entry.key] === undefined) reserved--;
      remaining = remaining.filter((option) => option.entry.key !== entry.key
        && (!entry.vocab || option.entry.vocab !== entry.vocab));
    }
    return shuffle(chosen);
  }

  function samplePractice(pool, history = {}) {
    return sampleWeighted(pool, history);
  }

  function sampleChallenge(pool, history = {}) {
    return sampleWeighted(pool, history, { preferences: challengeKinds });
  }

  function sampleExam(entries, history = {}) {
    const written = new Set();
    return Object.entries(examPlan).flatMap(([skill, limit]) => {
      const pool = entries.filter((entry) => entry.skill === skill && !written.has(entry.vocab));
      const chosen = sampleWeighted(pool, history, { limit, unseenSlots: Math.ceil(limit / 2) });
      for (const entry of chosen) {
        if (entry.vocab) written.add(entry.vocab);
      }
      return chosen;
    });
  }

  function pointLabel(entry) {
    return entry.question.point || modes[entry.skill]?.title || '词义辨认';
  }

  return {
    modes,
    examMinutes,
    examSize,
    normalize,
    unitEntries,
    buildEntries,
    shuffle,
    sampleSpelling: samplePractice,
    samplePractice,
    sampleChallenge,
    sampleExam,
    pointLabel,
  };
})();
