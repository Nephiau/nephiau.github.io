/* A two-key piano switch: white key = light, black key = dark. */
export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <button
      type='button'
      role='switch'
      aria-checked={isDark}
      aria-label={label}
      title={label}
      onClick={onToggle}
      className='group relative inline-flex h-7 w-[52px] shrink-0 items-stretch overflow-hidden border border-ink/60 bg-[#fbf8f0]'
    >
      {/* white key */}
      <span
        aria-hidden='true'
        className={`relative flex-1 transition-colors ${
          isDark ? 'bg-[#3a3226]' : 'bg-gradient-to-b from-white to-[#efe9dc]'
        }`}
      >
        <span
          className={`absolute inset-x-1 bottom-1 h-px transition-opacity ${
            isDark ? 'opacity-0' : 'bg-ink/40 opacity-100'
          }`}
        />
      </span>

      {/* black key */}
      <span
        aria-hidden='true'
        className={`relative w-[22px] transition-colors ${
          isDark ? 'bg-gradient-to-b from-[#2a2620] to-black' : 'bg-ink'
        }`}
      >
        <span
          className={`absolute inset-x-1 bottom-1 h-px transition-colors ${
            isDark ? 'bg-accent' : 'bg-white/50'
          }`}
        />
      </span>

      {/* brass marker that slides between the keys */}
      <span
        aria-hidden='true'
        className={`absolute bottom-0 h-[3px] w-[calc(50%-2px)] bg-accent-deep transition-all duration-300 ease-out ${
          isDark ? 'left-[calc(50%+1px)]' : 'left-[1px]'
        }`}
      />
    </button>
  )
}
