// Các hình trang trí bay nhẹ phía sau nền
const ITEMS = [
  { e: '⭐', cls: 'left-[4%] top-[12%] text-2xl animate-float' },
  { e: '☁️', cls: 'right-[6%] top-[8%] text-4xl animate-float-slow' },
  { e: '✏️', cls: 'left-[8%] bottom-[18%] text-2xl animate-float-slow' },
  { e: '📚', cls: 'right-[5%] bottom-[22%] text-3xl animate-float' },
  { e: '💡', cls: 'left-[46%] top-[4%] text-xl animate-float hidden md:block' },
  { e: '🎈', cls: 'right-[30%] bottom-[6%] text-2xl animate-float-slow hidden md:block' },
]

export default function BackgroundDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-pink-200/50 blur-3xl" />
      <div className="absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-sky-200/50 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-lime-100/60 blur-3xl" />
      <div className="absolute right-1/4 -top-10 h-56 w-56 rounded-full bg-violet-200/40 blur-3xl" />
      {ITEMS.map((it, i) => (
        <span key={i} className={`absolute opacity-60 ${it.cls}`}>
          {it.e}
        </span>
      ))}
    </div>
  )
}