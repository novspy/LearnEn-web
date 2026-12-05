'use strict';

window.primaryPractice = (() => {
  function choice([prompt, options, answer, explanation]) {
    return { type: 'choice', prompt, options, answer, explanation };
  }

  function comprehension(type, [text, ...task]) {
    const question = choice(task);
    return type === 'listen'
      ? { ...question, type, audio: text }
      : { ...question, passage: text };
  }

  function makeUnit({ id, label, title, zh, topic, color, words, patterns, tasks }) {
    const cards = words.map(([word, meaning, example, translation, cue = meaning, alternatives = []]) =>
      ({ word, meaning, example, translation, cue, alternatives }));
    const models = patterns.map(([sentence, translation, tip]) => ({ sentence, translation, tip }));
    const questions = [];
    const examQuestions = [];
    function entry(skill, key, question) {
      return { id: id + '-' + skill + '-' + key, unitId: id, skill, ...question };
    }

    for (const task of tasks.grammar) {
      const question = choice(task);
      examQuestions.push(entry('grammar', question.prompt + '-' + question.answer, question));
    }
    for (const [prompt, answer, explanation] of tasks.forms) {
      examQuestions.push(entry('forms', prompt, { type: 'write', prompt, answer, explanation }));
    }
    examQuestions.push(entry('listening', 'conversation', comprehension('listen', tasks.listening)));
    examQuestions.push(entry('reading', 'story', comprehension('reading', tasks.reading)));

    for (const model of models) {
      const tokens = model.sentence.trim().split(/\s+/);
      if (tokens.length < 2) continue;
      questions.push(entry('sentence', model.sentence, {
        type: 'order', prompt: '连词成句：' + model.translation, options: tokens, answer: tokens,
        explanation: model.tip,
      }));
    }
    for (const [index, card] of cards.entries()) {
      const others = [...cards.slice(index + 1), ...cards.slice(0, index)];
      const meanings = [...new Set([card.meaning, ...others.map((item) => item.meaning)])].slice(0, 4);
      questions.push(entry('meaning', card.word, {
        type: 'choice', prompt: '选出 ' + card.word + ' 的中文意思。', options: meanings,
        answer: card.meaning, explanation: card.example + ' ' + card.translation,
      }));
    }
    // Use complete example sentences for listening and reading alongside each authored passage.
    for (const [skill, index] of [['listening', 0], ['reading', 1]]) {
      const card = cards[index];
      const others = cards.filter((item) => item.example !== card.example);
      const options = [...new Set([card.translation, ...others.map((item) => item.translation)])].slice(0, 4);
      const isListening = skill === 'listening';
      examQuestions.push(entry(skill, 'example-' + card.word, comprehension(isListening ? 'listen' : 'reading', [
        card.example, isListening ? '听句子，选出相符的意思。' : '读句子，选出相符的意思。',
        options, card.translation, card.example + ' ' + card.translation,
      ])));
    }
    return { id, label, title, zh, topic, color, words: cards, patterns: models, questions, examQuestions };
  }

  function register(code, units, sources) {
    window['CURRICULUM_' + code] = { units, sources };
    window['EXAM_BANK_' + code] = units.flatMap((unit) => unit.examQuestions);
  }

  return { makeUnit, register };
})();
