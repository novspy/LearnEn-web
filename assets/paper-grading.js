'use strict';

window.islandPaperGrading = (() => {
  const { normalize } = window.islandPractice;
  const orderWord = (value) => value.replace(/[.,!?;:…。！？、，；：]+$/u, '');

  function isAnswered(item, response) {
    if (item.type === 'order') {
      return Array.isArray(response) && response.length === item.answer.length
        && response.every((word) => typeof word === 'string' && word.trim());
    }
    if (typeof response !== 'string' || !response.trim()) return false;
    return item.type === 'write' || item.options.includes(response);
  }

  function isCorrect(item, response) {
    if (!isAnswered(item, response)) return false;
    if (item.type === 'order') {
      return item.answer.every((word, index) => normalize(orderWord(word)) === normalize(orderWord(response[index])));
    }
    if (item.type === 'write') {
      return [item.answer, ...(item.alternatives || [])].some((answer) => normalize(answer) === normalize(response));
    }
    return item.answer === response;
  }

  function formatAnswer(item) {
    return Array.isArray(item.answer) ? item.answer.join(' ') : item.answer;
  }

  function scorePaper(paper, responses = []) {
    const sections = paper.sections.map(({ id, label, count, points }) => ({
      id, label, count, maxPoints: points, score: 0, correct: 0, incorrect: 0, unanswered: 0,
    }));
    const byId = new Map(sections.map((section) => [section.id, section]));
    const summary = { score: 0, totalPoints: paper.totalPoints, correct: 0, incorrect: 0, unanswered: 0, sections };
    const results = paper.items.map((item, index) => {
      const answered = isAnswered(item, responses[index]);
      const correct = answered && isCorrect(item, responses[index]);
      const points = correct ? item.points : 0;
      const section = byId.get(item.section);
      const outcome = correct ? 'correct' : answered ? 'incorrect' : 'unanswered';
      section[outcome] += 1;
      summary[outcome] += 1;
      section.score += points;
      summary.score += points;
      return { answered, correct, points, maxPoints: item.points };
    });
    return { ...summary, results };
  }

  return { orderWord, isAnswered, isCorrect, formatAnswer, scorePaper };
})();
