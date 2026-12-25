export default function ProgressBar({ answers, current }) {
  const total = answers.length
  const answered = answers.filter((a) => a !== null).length
  const percent = Math.round((answered / total) * 100)
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm font-bold text-violet-500">
        <span>
          Câu {current + 1}/{total}
        </span>
        <span>
          Đã trả lời {answered}/{total} · {percent}%
        </span>
      </div>
      <div
        className="h-4 w-full overflow-hidden rounded-full bg-white/80 shadow-inner"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={answered}
        aria-label="Tiến trình làm bài"
      >
        <div
          className="relative h-full rounded-full bg-gradient-to-r from-pink-400 via-violet-400 to-sky-400 transition-all duration-500"
          style={{ width: `${Math.max(percent, 3)}%` }}
        >
          <span className="absolute -right-1 top-1/2 -translate-y-1/2 text-base">🚀</span>
        </div>
      </div>
      {/* Chấm nhỏ cho từng câu */}
      <div className="mt-3 flex flex-wrap justify-center gap-1.5" aria-hidden="true">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={`h-2.5 w-2.5 rounded-full transition ${
              i === current ? 'scale-125 bg-pink-400' : answers[i] !== null ? 'bg-violet-300' : 'bg-white'
            }`}
          />
        ))}
      </div>
    </div>
  )
}