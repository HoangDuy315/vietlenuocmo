import { QUESTIONS } from "../data/questions";
import { PERSONALITY_ORDER } from "../data/personalities";

// Điểm tối đa mỗi nhóm có thể đạt (để quy ra % công bằng giữa các nhóm)
export const MAX_SCORES = PERSONALITY_ORDER.reduce((acc, id) => {
  acc[id] = QUESTIONS.reduce(
    (sum, q) => sum + Math.max(0, ...q.options.map((o) => o.scores[id] || 0)),
    0,
  );
  return acc;
}, {});

/**
 * Tính điểm từ danh sách câu trả lời.
 * @param {Array<number|null>} answers – chỉ số phương án đã chọn cho từng câu (0,1,2)
 * @returns {Array<{id, score, max, percent}>} – đã sắp xếp từ cao đến thấp
 */
export function calculateResults(answers, questions = QUESTIONS) {
  const raw = Object.fromEntries(PERSONALITY_ORDER.map((id) => [id, 0]));
  answers.forEach((optIndex, qIndex) => {
    if (optIndex === null || optIndex === undefined) return;
    const option = questions[qIndex]?.options[optIndex];
    if (!option) return;
    Object.entries(option.scores).forEach(([id, pts]) => {
      raw[id] += pts;
    });
  });

  return PERSONALITY_ORDER.map((id, order) => ({
    id,
    order,
    score: raw[id],
    max: MAX_SCORES[id],
    percent: MAX_SCORES[id] ? Math.round((raw[id] / MAX_SCORES[id]) * 100) : 0,
  })).sort(
    (a, b) => b.percent - a.percent || b.score - a.score || a.order - b.order,
  );
}