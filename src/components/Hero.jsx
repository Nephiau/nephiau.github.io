import { useEffect, useRef } from 'react'
import { FACTS, INTRO, SITE, STATUS } from '../content'
import { Datum, Meta, Stamp, StaffDivider } from './ui'
import MusicNotes from './MusicNotes'
import { animate, reduceMotion, stagger, EASE } from '../lib/motion'

export default function Hero() {
  const revealRef = useRef(null)

  useEffect(() => {
    const root = revealRef.current
    if (!root || reduceMotion()) return
    const nodes = root.querySelectorAll('[data-reveal]')
    if (!nodes.length) return
    const anim = animate(nodes, {
      opacity: [0, 1],
      translateY: [16, 0],
      delay: stagger(110),
      duration: 720,
      ease: EASE,
    })
    return () => anim.revert()
  }, [])

  return (
    <section id='top' className='relative'>
      <div className='mx-auto max-w-[1180px] px-5 md:px-8'>
        <div className='flex items-baseline justify-between gap-6 border-b border-ink pb-2.5'>
          <span className='text-[13px] text-ink-soft'>{SITE.name} — portfolio</span>
          <Datum className='text-ink'>{SITE.year}</Datum>
        </div>

        <div ref={revealRef} className='grid grid-cols-1 gap-x-10 gap-y-10 pt-12 md:grid-cols-12 md:pt-16'>
          <div className='md:col-span-7'>
            <h1
              data-reveal
              className='font-brand text-[clamp(3rem,7.5vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-ink'
            >
              {SITE.name}
            </h1>
            <p
              data-reveal
              className='mt-6 max-w-[42ch] text-[19px] font-medium leading-[1.45] tracking-[-0.005em] text-ink'
            >
              {SITE.statement}
            </p>
            <p data-reveal className='mt-5 max-w-[62ch] text-[16px] leading-[1.6] text-ink-soft'>
              {INTRO}
            </p>

            <dl data-reveal className='mt-5 max-w-[440px]'>
              {FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className='flex items-baseline justify-between gap-6 border-b border-rule py-2.5'
                >
                  <dt className='meta'>{fact.label}</dt>
                  <dd className='datum text-ink'>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div data-reveal className='mt-7 flex flex-wrap items-center gap-4'>
              <Stamp>{STATUS}</Stamp>
              <Meta className='text-ink-soft'>{SITE.year}</Meta>
            </div>
          </div>

          <div className='md:col-span-5'>
            <figure data-reveal>
              <MusicNotes
                count={30}
                className='aspect-[4/5] w-full md:-rotate-[0.5deg]'
              />
              <figcaption className='mt-3 flex items-baseline justify-between gap-4'>
                <Meta>notes in motion</Meta>
                <span className='text-[13px] text-ink-soft'>{SITE.year}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className='mt-10'>
          <StaffDivider />
        </div>
      </div>
    </section>
  )
}
