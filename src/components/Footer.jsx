import { Bar } from './ornaments'

export default function Footer() {
  return (
    <footer className="px-[6vw] pb-10">
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-2">
          <Bar tone="cyan" className="h-1 w-24" />
          <Bar tone="yellow" className="h-1 w-24" />
          <Bar tone="pink" className="h-1 w-24" />
        </div>
        <p className="text-center text-xs tracking-[0.2em] text-ink/60">
          © [year] Nephia — crafted with React, Three.js &amp; anime.js
        </p>
      </div>
    </footer>
  )
}
