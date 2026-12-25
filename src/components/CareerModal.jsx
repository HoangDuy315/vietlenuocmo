import { useEffect, useRef } from 'react'
import { PERSONALITIES } from '../data/personalities'
import { imgUrl } from '../utils/assets'

function InfoBlock({ icon, title, items, tone }) {
  return (
    <div className={`rounded-3xl p-4 ${tone}`}>
      <h4 className="font-display text-lg font-bold text-slate-700">
        {icon} {title}
      </h4>
      <ul className="mt-2 space-y-1">
        {items.map((it) => (
          <li key={it} className="flex gap-2 text-slate-600">
            <span aria-hidden="true">•</span>
            {it}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function CareerModal({ career, onClose, isFavorite, onToggleFavorite }) {
  const closeRef = useRef(null)
  const p = PERSONALITIES[career.group]

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-violet-900/30 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="career-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-3xl animate-pop-in overflow-y-auto rounded-t-[2rem] bg-white p-5 shadow-2xl sm:rounded-[2rem] sm:p-8"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-xl transition hover:bg-slate-200 focus-visible:outline-4 focus-visible:outline-violet-300"
        >
          ✖
        </button>

        <div className="grid gap-5 sm:grid-cols-[200px_minmax(0,1fr)]">
          <img src={imgUrl(career.image)} alt={`Minh họa nghề ${career.name}`} className="mx-auto w-48 rounded-3xl border-4 border-white shadow-md sm:w-full" />
          <div>
            <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${p.color.bg} ${p.color.text}`}>
              {p.emoji} {p.name}
            </span>
            <h3 id="career-title" className="mt-2 pr-10 font-display text-3xl font-extrabold text-slate-700">
              {career.name}
            </h3>
            <p className="mt-2 leading-relaxed text-slate-600">{career.description}</p>
            <button
              type="button"
              onClick={() => onToggleFavorite(career.id)}
              aria-pressed={isFavorite}
              className={`mt-4 ${isFavorite ? 'btn-candy bg-gradient-to-r from-pink-400 to-rose-400 py-2 text-base' : 'btn-soft'}`}
            >
              {isFavorite ? '💖 Đã thêm vào nghề yêu thích' : '🤍 Thêm vào nghề yêu thích'}
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <InfoBlock icon="🛠️" title="Kỹ năng cần thiết" items={career.skills} tone="bg-sky-50" />
          <InfoBlock icon="📚" title="Môn học nên chú trọng" items={career.subjects} tone="bg-violet-50" />
          <InfoBlock icon="👍" title="Ưu điểm của nghề" items={career.pros} tone="bg-emerald-50" />
          <InfoBlock icon="⛰️" title="Thách thức" items={career.challenges} tone="bg-orange-50" />
        </div>
        <div className="mt-4 rounded-3xl bg-gradient-to-r from-pink-50 via-violet-50 to-sky-50 p-4">
          <h4 className="font-display text-lg font-bold text-slate-700">🔭 Cơ hội phát triển trong tương lai</h4>
          <p className="mt-1 text-slate-600">{career.future}</p>
        </div>
      </div>
    </div>
  )
}