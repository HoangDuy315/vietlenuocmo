import { imgUrl } from '../utils/assets'
import { PERSONALITIES, PERSONALITY_ORDER } from '../data/personalities'
import { QUESTIONS } from '../data/questions'

export default function WelcomeScreen({ onStart, hasProgress, finished, onSeeResult }) {
  return (
    <section className="grid items-center gap-8 py-6 lg:grid-cols-2 lg:py-12">
      <div className="order-2 text-center lg:order-1 lg:text-left">
        <span className="inline-block animate-pop-in rounded-full bg-white/80 px-4 py-1 text-sm font-bold text-pink-500 shadow-sm">
          ✨ Dành cho học sinh lớp 9
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
          <span className="bg-gradient-to-r from-violet-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
            VIẾT LÊN ƯỚC MƠ
          </span>
        </h1>
        <p className="mt-2 font-display text-2xl font-bold text-violet-500 sm:text-3xl">Bạn sẽ là ai? 🤔</p>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-600 lg:mx-0">
          Bạn đã bao giờ tự hỏi mình sẽ làm nghề gì khi trưởng thành chưa? Hãy cùng khám phá bản thân và tìm ra những
          nghề nghiệp thú vị dành cho bạn!
        </p>

        <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
          <button type="button" onClick={onStart} className="btn-candy bg-gradient-to-r from-violet-500 to-pink-500 px-8 py-4 text-xl">
            🚀 {hasProgress && !finished ? 'TIẾP TỤC KHÁM PHÁ' : 'BẮT ĐẦU KHÁM PHÁ'}
          </button>
          {finished && (
            <button type="button" onClick={onSeeResult} className="btn-soft">
              🔮 Xem kết quả của tôi
            </button>
          )}
        </div>

        <ul className="mt-6 flex flex-wrap justify-center gap-2 text-sm font-semibold text-slate-500 lg:justify-start">
          <li className="rounded-full bg-white/70 px-3 py-1">⏱️ Khoảng 5 phút</li>
          <li className="rounded-full bg-white/70 px-3 py-1">📝 {QUESTIONS.length} câu hỏi vui</li>
          <li className="rounded-full bg-white/70 px-3 py-1">🔒 Không cần đăng nhập</li>
        </ul>
      </div>

      <div className="order-1 lg:order-2">
        <div className="relative mx-auto max-w-lg">
          <div className="absolute -inset-3 -rotate-3 rounded-[2.5rem] bg-gradient-to-br from-pink-200 via-violet-200 to-sky-200" />
          <img
            src={imgUrl('hero.webp')}
            alt="Các bạn học sinh chibi trước cổng trường, mơ về nhiều nghề nghiệp khác nhau"
            className="relative w-full animate-float-slow rounded-[2rem] border-4 border-white shadow-xl"
          />
        </div>
      </div>

      <div className="order-3 lg:col-span-2">
        <p className="mb-4 text-center font-display text-xl font-bold text-violet-500">6 nhóm tính cách đang chờ bạn khám phá</p>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {PERSONALITY_ORDER.map((id, i) => {
            const p = PERSONALITIES[id]
            return (
              <div
                key={id}
                style={{ animationDelay: `${i * 80}ms` }}
                className={`animate-pop-in rounded-3xl border-2 bg-white/80 p-2 text-center shadow-sm transition hover:-translate-y-1 ${p.color.border}`}
              >
                <img src={imgUrl(p.image)} alt="" loading="lazy" className="mx-auto aspect-square w-full rounded-2xl object-cover" />
                <p className={`mt-2 font-display text-sm font-bold sm:text-base ${p.color.text}`}>
                  {p.emoji} {p.name}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}