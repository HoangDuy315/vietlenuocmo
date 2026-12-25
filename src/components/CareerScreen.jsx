import { useCallback, useState } from 'react'
import { PERSONALITIES } from '../data/personalities'
import { CAREERS, ALL_CAREERS } from '../data/careers'
import { imgUrl } from '../utils/assets'
import CareerModal from './CareerModal'

export default function CareerScreen({ results, tab, setTab, favorites, toggleFavorite, onFuture }) {
  const [openId, setOpenId] = useState(null)
  const closeModal = useCallback(() => setOpenId(null), [])
  const p = PERSONALITIES[tab]
  const rankOf = (id) => results.findIndex((r) => r.id === id)
  const openCareer = ALL_CAREERS.find((c) => c.id === openId)

  return (
    <section className="py-4 sm:py-8">
      <div className="text-center">
        <p className="inline-block rounded-full bg-white/80 px-4 py-1 text-sm font-bold text-violet-500 shadow-sm">💼 Khám phá nghề nghiệp</p>
        <h2 className="mt-3 font-display text-3xl font-extrabold text-slate-700 sm:text-4xl">Thế giới nghề nghiệp muôn màu</h2>
        <p className="mx-auto mt-2 max-w-2xl text-slate-600">
          Bấm vào từng nghề để xem chi tiết. Bạn có thể khám phá <b>tất cả các nhóm</b> và thả 💖 cho <b>bao nhiêu nghề tùy thích</b>!
        </p>
      </div>

      {/* Tab nhóm tính cách – sắp xếp theo mức độ phù hợp */}
      <div role="tablist" aria-label="Nhóm tính cách" className="mt-6 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center">
        {results.map((r, i) => {
          const g = PERSONALITIES[r.id]
          const active = r.id === tab
          return (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(r.id)}
              className={`relative flex shrink-0 items-center gap-1.5 rounded-full border-2 px-4 py-2 font-display font-bold transition ${
                active
                  ? `${g.color.btn} border-white text-white shadow-md`
                  : `bg-white/80 ${g.color.border} ${g.color.text} hover:bg-white`
              }`}
            >
              {g.emoji} {g.name}
              {i === 0 && <span className="ml-1 rounded-full bg-yellow-300 px-1.5 text-[10px] font-extrabold text-amber-800">TOP</span>}
            </button>
          )
        })}
      </div>

      <div key={tab} className="card-glass mt-5 animate-fade-up p-5 sm:p-7">
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <img src={imgUrl(p.image)} alt="" className="h-20 w-20 rounded-2xl object-cover shadow" />
          <div className="text-center sm:text-left">
            <h3 className={`font-display text-2xl font-extrabold ${p.color.text}`}>
              {p.emoji} Nghề nghiệp cho {p.name}
            </h3>
            <p className="text-sm text-slate-500">
              {rankOf(tab) === 0
                ? 'Đây là nhóm tính cách nổi bật nhất của bạn!'
                : `Nhóm này xếp thứ ${rankOf(tab) + 1} trong bức tranh tính cách của bạn.`}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAREERS[tab].map((c, i) => {
            const fav = favorites.includes(c.id)
            return (
              <article
                key={c.id}
                style={{ animationDelay: `${i * 100}ms` }}
                className="group relative flex animate-pop-in flex-col overflow-hidden rounded-3xl border-2 border-white bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <button
                  type="button"
                  onClick={() => toggleFavorite(c.id)}
                  aria-pressed={fav}
                  aria-label={fav ? `Bỏ yêu thích ${c.name}` : `Yêu thích ${c.name}`}
                  className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl shadow transition hover:scale-110"
                >
                  {fav ? '💖' : '🤍'}
                </button>
                <button type="button" onClick={() => setOpenId(c.id)} className="flex flex-1 flex-col text-left focus-visible:outline-4 focus-visible:outline-violet-300">
                  <div className="overflow-hidden">
                    <img
                      src={imgUrl(c.image)}
                      alt={`Minh họa nghề ${c.name}`}
                      loading="lazy"
                      className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h4 className="font-display text-xl font-bold text-slate-700">{c.name}</h4>
                    <p className="mt-1 line-clamp-3 text-sm text-slate-500">{c.description}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {c.subjects.slice(0, 3).map((s) => (
                        <span key={s} className={`rounded-full px-2 py-0.5 text-xs font-semibold ${p.color.soft} ${p.color.text}`}>
                          📘 {s}
                        </span>
                      ))}
                    </div>
                    <span className={`mt-auto pt-3 text-sm font-bold ${p.color.text}`}>Xem chi tiết →</span>
                  </div>
                </button>
              </article>
            )
          })}
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <span className="rounded-full bg-white/80 px-4 py-2 font-bold text-pink-500 shadow-sm" aria-live="polite">
          💖 Nghề yêu thích: {favorites.length}
        </span>
        <button type="button" onClick={onFuture} className="btn-candy bg-gradient-to-r from-violet-500 to-pink-500 px-8 py-4 text-xl">
          🌈 Xem thông điệp tương lai
        </button>
      </div>

      {openCareer && (
        <CareerModal
          career={openCareer}
          onClose={closeModal}
          isFavorite={favorites.includes(openCareer.id)}
          onToggleFavorite={toggleFavorite}
        />
      )}
    </section>
  )
}