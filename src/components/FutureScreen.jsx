import { PERSONALITIES } from '../data/personalities'
import { ALL_CAREERS, CAREERS } from '../data/careers'
import { imgUrl } from '../utils/assets'

export default function FutureScreen({ results, favorites, onReview, onExploreOther, onRestart }) {
  const top3 = results.slice(0, 3)
  const top = PERSONALITIES[top3[0].id]
  const favCareers = ALL_CAREERS.filter((c) => favorites.includes(c.id))
  // Nếu chưa thả tim nghề nào, gợi ý các nghề của nhóm nổi bật nhất
  const shownCareers = favCareers.length ? favCareers : CAREERS[top.id].map((c) => ({ ...c, group: top.id }))

  return (
    <section className="py-4 sm:py-8">
      <div className="card-glass relative overflow-hidden p-6 text-center sm:p-10">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-pink-200/60 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-sky-200/60 blur-2xl" />

        <p className="relative text-5xl" aria-hidden="true">
          🌈✨🚀
        </p>
        <h2 className="relative mt-3 font-display text-3xl font-extrabold text-slate-700 sm:text-4xl">Thông điệp tương lai</h2>

        {/* Tóm tắt kết quả */}
        <div className="relative mx-auto mt-6 grid max-w-3xl gap-3 sm:grid-cols-3">
          {top3.map((r, i) => {
            const p = PERSONALITIES[r.id]
            return (
              <div key={r.id} className={`rounded-3xl border-2 bg-white/90 p-3 ${p.color.border} ${i === 0 ? `ring-4 ${p.color.ring}` : ''}`}>
                <img src={imgUrl(p.image)} alt="" className="mx-auto h-20 w-20 rounded-2xl object-cover" />
                <p className={`mt-2 font-display text-lg font-bold ${p.color.text}`}>
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'} {p.name}
                </p>
                <p className="text-sm font-semibold text-slate-500">{r.percent}%</p>
              </div>
            )
          })}
        </div>

        <div className="relative mx-auto mt-6 max-w-3xl text-left">
          <h3 className="text-center font-display text-xl font-bold text-slate-700">
            {favCareers.length ? '💖 Những nghề bạn yêu thích' : `💡 Gợi ý nghề cho ${top.name}`}
          </h3>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {shownCareers.map((c) => {
              const g = PERSONALITIES[c.group]
              return (
                <span key={c.id} className={`flex items-center gap-2 rounded-full border-2 bg-white py-1 pl-1 pr-3 text-sm font-bold ${g.color.border} ${g.color.text}`}>
                  <img src={imgUrl(c.image)} alt="" className="h-8 w-8 rounded-full object-cover" />
                  {c.name}
                </span>
              )
            })}
          </div>
        </div>

        <blockquote className="relative mx-auto mt-8 max-w-3xl rounded-[2rem] bg-gradient-to-r from-violet-100 via-pink-100 to-amber-100 p-6 font-display text-xl font-bold leading-relaxed text-violet-700 sm:text-2xl">
          “Không có nghề nghiệp nào là hoàn hảo cho tất cả mọi người. Điều quan trọng là hiểu bản thân, khám phá khả năng và
          không ngừng học hỏi. Tương lai nằm trong tay bạn!”
        </blockquote>

        <p className="relative mx-auto mt-4 max-w-2xl text-sm text-slate-500">
          📌 Kết quả trắc nghiệm chỉ mang tính tham khảo, không phải kết luận khoa học hay quyết định nghề nghiệp. Hãy trò
          chuyện thêm với bố mẹ, thầy cô và tiếp tục trải nghiệm nhé!
        </p>

        <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button type="button" onClick={onReview} className="btn-candy bg-gradient-to-r from-sky-400 to-indigo-400">
            🔮 Xem lại kết quả
          </button>
          <button type="button" onClick={onExploreOther} className="btn-candy bg-gradient-to-r from-emerald-400 to-teal-400">
            💼 Khám phá nghề khác
          </button>
          <button type="button" onClick={onRestart} className="btn-candy bg-gradient-to-r from-orange-400 to-pink-400">
            🔄 Làm lại bài trắc nghiệm
          </button>
        </div>
      </div>
    </section>
  )
}