const STEPS = [
  { id: 'quiz', label: 'Trắc nghiệm', icon: '📝' },
  { id: 'result', label: 'Tính cách', icon: '🔮' },
  { id: 'careers', label: 'Nghề nghiệp', icon: '💼' },
  { id: 'future', label: 'Tương lai', icon: '🌈' },
]

export default function Header({ screen, finished, onHome, onNavigate }) {
  const activeIdx = STEPS.findIndex((s) => s.id === screen)
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 pt-4 sm:px-6">
      <button
        type="button"
        onClick={onHome}
        className="flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 font-display text-base font-extrabold text-violet-600 shadow-sm transition hover:bg-white focus-visible:outline-4 focus-visible:outline-violet-300 sm:text-lg"
        aria-label="Về trang chào mừng"
      >
        <span className="text-xl">🚀</span>
        <span>Nghề Tương Lai</span>
      </button>

      {screen !== 'welcome' && (
        <nav aria-label="Các bước" className="flex items-center gap-1 rounded-full bg-white/70 p-1 shadow-sm">
          {STEPS.map((s, i) => {
            const enabled = s.id === 'quiz' || finished
            const active = i === activeIdx
            return (
              <button
                key={s.id}
                type="button"
                disabled={!enabled}
                onClick={() => onNavigate(s.id)}
                aria-current={active ? 'step' : undefined}
                title={s.label}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1.5 text-sm font-bold transition sm:px-3 ${
                  active
                    ? 'bg-gradient-to-r from-violet-400 to-pink-400 text-white shadow'
                    : 'text-violet-500 hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent'
                }`}
              >
                <span>{s.icon}</span>
                <span className="hidden md:inline">{s.label}</span>
              </button>
            )
          })}
        </nav>
      )}
    </header>
  )
}