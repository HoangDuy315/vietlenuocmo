import { QUESTIONS } from "../data/questions";

// Trộn ngẫu nhiên một mảng (thuật toán Fisher–Yates), không làm thay đổi mảng gốc
export function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Tạo một đề mới: trộn thứ tự câu hỏi và trộn đáp án trong từng câu
export function buildQuiz() {
  return shuffle(QUESTIONS).map((q) => ({
    ...q,
    options: shuffle(q.options),
  }));
}