import { PERSONALITIES } from '../data/personalities'
import { imgUrl } from '../utils/assets'

export default function ResultScreen({ results, onExplore, onFuture }) {
  const top = PERSONALITIES[results[0].id]
  const runnersUp = results.slice(1, 3).map((r) => PERSONALITIES[r.id])

  return (
    <section className="py-4 sm:py-8">
      <div className="text-center">
        <p className="inline-block animate-pop-in rounded-full bg-white/80 px-4 py-1 text-sm font-bold text-violet-500 shadow-sm">
          🔮 Giải mã tính cách
        </p>
        <h2 className="mt-3 font-display text-3xl font-extrabold text-slate-700 sm:text-4xl">Tính cách nổi bật của bạn là…</h2>
      </div>

      {/* Thẻ kết quả chính */}
      <div className={`card-glass mt-6 grid gap-6 overflow-hidden p-5 sm:p-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]`}>
        <div className="relative">
          <div className={`absolute inset-4 rounded-full blur-2xl ${top.color.bg}`} />
          <img
            src={imgUrl(top.image)}
            alt={`Nhân vật chibi đại diện cho nhóm ${top.name}`}
            className="relative mx-auto w-full max-w-xs animate-pop-in rounded-[2rem] border-4 border-white shadow-lg"
          />
          <p className="relative mt-3 text-center text-5xl" aria-hidden="true">
            {top.emoji}
          </p>
        </div>

        <div>
          <h3 className={`font-display text-4xl font-extrabold sm:text-5xl ${top.color.text}`}>{top.name}</h3>
          <p className="mt-1 font-display text-lg font-bold italic text-slate-500">“{top.slogan}”</p>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">{top.description}</p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className={`rounded-3xl p-4 ${top.color.soft}`}>
              <h4 className="font-display text-lg font-bold text-slate-700">💪 Điểm mạnh</h4>
              <ul className="mt-2 space-y-1.5">
                {top.strengths.map((s) => (
                  <li key={s} className="flex gap-2 text-slate-600">
                    <span>⭐</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-violet-50 p-4">
              <h4 className="font-display text-lg font-bold text-slate-700">🌱 Kỹ năng nên phát triển</h4>
              <ul className="mt-2 space-y-1.5">
                {top.growth.map((s) => (
                  <li key={s} className="flex gap-2 text-slate-600">
                    <span>🌿</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Biểu đồ điểm 6 nhóm */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="card-glass p-5 sm:p-7">
          <h3 className="font-display text-2xl font-bold text-slate-700">📊 Bức tranh tính cách của bạn</h3>
          <p className="mt-1 text-sm text-slate-500">Ai cũng có một chút của mỗi nhóm – thanh càng dài, nét tính cách đó càng rõ.</p>
          <ul className="mt-5 space-y-3.5">
            {results.map((r, i) => {
              const p = PERSONALITIES[r.id]
              return (
                <li key={r.id}>
                  <div className="mb-1 flex items-center justify-between text-sm font-bold">
                    <span className={p.color.text}>
                      {p.emoji} {p.name} {i === 0 && <span className="ml-1 rounded-full bg-yellow-200 px-2 py-0.5 text-xs text-amber-700">Nổi bật nhất</span>}
                    </span>
                    <span className="text-slate-500">{r.percent}%</span>
                  </div>
                  <div className="h-3.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${p.color.bar} transition-all duration-1000`}
                      style={{ width: `${Math.max(r.percent, 2)}%` }}
                    />
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="card-glass p-5 sm:p-7">
          <h3 className="font-display text-2xl font-bold text-slate-700">🌟 Bạn cũng có nét của…</h3>
          <div className="mt-4 space-y-3">
            {runnersUp.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onExplore(p.id)}
                className={`flex w-full items-center gap-3 rounded-3xl border-2 bg-white/80 p-3 text-left transition hover:-translate-y-0.5 hover:shadow-md ${p.color.border}`}
              >
                <img src={imgUrl(p.image)} alt="" className="h-16 w-16 rounded-2xl object-cover" />
                <span>
                  <span className={`block font-display text-lg font-bold ${p.color.text}`}>
                    {p.emoji} {p.name}
                  </span>
                  <span className="text-sm text-slate-500">Xem nghề nghiệp của nhóm này →</span>
                </span>
              </button>
            ))}
          </div>
          <p className="mt-4 rounded-2xl bg-amber-50 p-3 text-sm text-amber-700">
            💡 Kết quả chỉ mang tính tham khảo. Sở thích và khả năng của bạn sẽ còn thay đổi khi bạn lớn lên!
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <button type="button" onClick={() => onExplore(results[0].id)} className={`btn-candy ${top.color.btn} px-8 py-4 text-xl`}>
          💼 Khám phá nghề nghiệp phù hợp
        </button>
        <button type="button" onClick={onFuture} className="btn-soft">
          🌈 Thông điệp tương lai
        </button>
      </div>
    </section>
  )
}