import { Bar } from './ornaments'

export default function Footer() {
  return (
    <footer className="px-[6vw] pb-10">
      <div className="flex flex-col items-center gap-3">
        <Bar className="h-1 w-full max-w-3xl" />
        <p className="text-center text-xs tracking-[0.2em] text-gold/60">
          © [year] Nephia — crafted with React, Three.js &amp; anime.js
        </p>
        <Bar className="h-1 w-40" />
      </div>
    </footer>
  )
}
