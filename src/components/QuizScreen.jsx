import { useEffect, useState } from "react";
import ProgressBar from "./ProgressBar";

// Nhãn hiển thị theo vị trí (đáp án đã được trộn nên không dùng opt.key làm nhãn)
const LETTERS = ["A", "B", "C"];

const OPTION_STYLES = [
  {
    circle: "from-pink-100 to-rose-200",
    active: "border-pink-400 bg-pink-50 ring-pink-200",
    badge: "bg-pink-400",
  },
  {
    circle: "from-sky-100 to-indigo-200",
    active: "border-sky-400 bg-sky-50 ring-sky-200",
    badge: "bg-sky-400",
  },
  {
    circle: "from-emerald-100 to-teal-200",
    active: "border-emerald-400 bg-emerald-50 ring-emerald-200",
    badge: "bg-emerald-400",
  },
];

export default function QuizScreen({
  questions,
  answers,
  current,
  setCurrent,
  onSelect,
  onFinish,
}) {
  const [warn, setWarn] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const q = questions[current];
  const selected = answers[current];
  const isLast = current === questions.length - 1;

  useEffect(() => setWarn(false), [current]);

  const next = () => {
    if (selected === null) {
      // Không cho bỏ qua câu hỏi
      setWarn(true);
      setShakeKey((k) => k + 1);
      return;
    }
    if (isLast) {
      const firstMissing = answers.findIndex((a) => a === null);
      if (firstMissing !== -1) {
        setCurrent(firstMissing);
        return;
      }
      onFinish();
    } else {
      setCurrent(current + 1);
    }
  };

  const prev = () => current > 0 && setCurrent(current - 1);

  // Phím tắt: 1/2/3 hoặc A/B/C để chọn, Enter để tiếp tục
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.("input, textarea")) return;
      const map = { 1: 0, 2: 1, 3: 2, a: 0, b: 1, c: 2 };
      const k = e.key.toLowerCase();
      if (k in map) onSelect(current, map[k]);
      else if (e.key === "Enter" && !e.target.closest?.("button")) next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Phòng trường hợp đề chưa sẵn sàng
  if (!q) return null;

  return (
    <section className="mx-auto max-w-4xl py-4 sm:py-8">
      <div className="card-glass p-4 sm:p-6">
        <ProgressBar answers={answers} current={current} />
      </div>

      <div key={current} className="card-glass mt-5 animate-fade-up p-5 sm:p-8">
        <div className="flex items-start gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-400 to-pink-400 font-display text-xl font-extrabold text-white shadow">
            {current + 1}
          </span>
          <h2 className="font-display text-2xl font-bold leading-snug text-slate-700 sm:text-3xl">
            {q.text}
          </h2>
        </div>

        <div
          role="radiogroup"
          aria-label={q.text}
          className="mt-6 grid gap-4 sm:grid-cols-3"
        >
          {q.options.map((opt, i) => {
            const st = OPTION_STYLES[i];
            const isSel = selected === i;
            return (
              <button
                key={opt.key}
                type="button"
                role="radio"
                aria-checked={isSel}
                onClick={() => {
                  onSelect(current, i);
                  setWarn(false);
                }}
                style={{ animationDelay: `${i * 90}ms` }}
                className={`group relative flex animate-pop-in flex-row items-center gap-4 rounded-3xl border-[3px] p-4 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-violet-300 sm:flex-col sm:p-5 sm:text-center ${
                  isSel
                    ? `${st.active} shadow-lg ring-4`
                    : "border-white bg-white/90"
                }`}
              >
                <span
                  className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-4xl shadow-inner transition-transform duration-300 group-hover:scale-110 sm:h-24 sm:w-24 sm:text-5xl ${st.circle} ${
                    isSel ? "animate-wiggle" : ""
                  }`}
                  aria-hidden="true"
                >
                  {opt.emoji}
                </span>
                <span className="flex-1">
                  <span
                    className={`mb-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-extrabold text-white ${st.badge}`}
                  >
                    {LETTERS[i]}
                  </span>
                  <span className="block text-base font-semibold leading-snug text-slate-700 sm:text-lg">
                    {opt.text}
                  </span>
                </span>
                {isSel && (
                  <span className="absolute right-3 top-3 flex h-7 w-7 animate-pop-in items-center justify-center rounded-full bg-white text-lg shadow">
                    ✅
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <p
          key={shakeKey}
          role="alert"
          aria-live="assertive"
          className={`mt-5 min-h-6 text-center font-bold text-rose-500 ${warn ? "animate-shake" : ""}`}
        >
          {warn ? "🙋 Bạn hãy chọn một đáp án trước khi đi tiếp nhé!" : ""}
        </p>

        <div className="mt-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={prev}
            disabled={current === 0}
            className="btn-soft"
            aria-label="Câu trước"
          >
            ⬅️ <span className="hidden sm:inline">Câu trước</span>
          </button>
          <span className="hidden text-xs text-slate-400 md:block">
            Mẹo: bấm phím 1, 2, 3 để chọn nhanh
          </span>
          <button
            type="button"
            onClick={next}
            aria-disabled={selected === null}
            className={`btn-candy ${isLast ? "bg-gradient-to-r from-orange-400 to-pink-500" : "bg-gradient-to-r from-violet-500 to-pink-500"} ${
              selected === null ? "opacity-60" : ""
            }`}
          >
            {isLast ? "🎉 Xem kết quả" : "Câu tiếp theo ➡️"}
          </button>
        </div>
      </div>
    </section>
  );
}