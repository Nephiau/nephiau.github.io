import { useState } from 'react'
import { PROJECTS } from '../content'
import { Datum, Meta, SectionHead } from './ui'

function Chevron({ open }) {
  return (
    <span
      aria-hidden='true'
      className={`inline-block text-[15px] leading-none text-ink-soft transition-transform duration-300 ${
        open ? 'rotate-45' : ''
      }`}
    >
      +
    </span>
  )
}

const NOTE_POOL = ['♪', '♫', '♩', '♬', '♭', '♯', '♮', '𝄞']

/* Letters that jump in turn on hover; each jump releases a note. */
function JumpingTitle({ text }) {
  const chars = [...text]
  return (
    <span className='work-letters'>
      {chars.map((char, i) => {
        if (char === ' ') {
          return (
            <span key={i} className='work-letter work-letter--space' aria-hidden='true'>
              &nbsp;
            </span>
          )
        }
        return (
          <span key={i} className='work-letter' style={{ '--i': i }} aria-hidden='true'>
            {char}
            <span className='work-letter-note' aria-hidden='true' style={{ '--i': i }}>
              {NOTE_POOL[(i * 3 + (char.charCodeAt(0) || 0)) % NOTE_POOL.length]}
            </span>
          </span>
        )
      })}
      <span className='sr-only'>{text}</span>
    </span>
  )
}

function Entry({ project, last, index, open, onToggle }) {
  const panelId = `project-panel-${project.id}`

  return (
    <li className='border-b border-rule'>
      <button
        type='button'
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className='work-row group relative flex w-full items-baseline justify-between gap-x-6 gap-y-2 py-5 text-left transition-colors hover:bg-sheet/60'
      >
        <span className='relative z-10 flex min-w-0 items-baseline gap-4 md:gap-7'>
          <Datum className='shrink-0 text-ink-soft'>
            {project.index}/{last}
          </Datum>
          <span className='whitespace-nowrap font-serif text-[1.35rem] leading-none text-ink md:text-[1.5rem]'>
            <JumpingTitle text={project.title} />
          </span>
        </span>

        <span className='relative z-10 flex shrink-0 items-baseline gap-4 md:gap-8'>
          <span className='hidden text-[13px] text-ink-soft sm:inline'>
            {project.stack.join(' · ')}
          </span>
          <Datum className='text-ink-soft'>{project.year}</Datum>
          <Chevron open={open} />
        </span>
      </button>

      <div
        id={panelId}
        className={`work-panel ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div>
          <div className='grid grid-cols-1 gap-x-10 gap-y-6 pb-9 md:grid-cols-12'>
            <div className='flex flex-col gap-5 md:col-span-4'>
              <p className='max-w-[46ch] text-[16px] leading-[1.6] text-ink-soft'>
                {project.summary}
              </p>

              <div>
                <div className='flex items-baseline justify-between gap-4 border-t border-rule pt-2.5'>
                  <Meta>Year</Meta>
                  <Datum className='text-ink'>{project.year}</Datum>
                </div>
                <div className='flex items-baseline justify-between gap-4 border-t border-rule pt-2.5'>
                  <Meta>Stack</Meta>
                  <Datum className='text-ink'>{project.stack.join(' · ')}</Datum>
                </div>
              </div>

              <div className='flex flex-wrap items-center gap-x-6 gap-y-3'>
                <a href={project.live} target='_blank' rel='noreferrer' className='entry-link'>
                  Open live build
                </a>
                <a href={project.source} target='_blank' rel='noreferrer' className='entry-link'>
                  Source
                </a>
              </div>
            </div>

            <div className='md:col-span-8'>
              <a
                href={project.live}
                target='_blank'
                rel='noreferrer'
                aria-label={`Open ${project.title} live`}
                className='block overflow-hidden border border-rule bg-sheet'
              >
                <img
                  src={project.image}
                  alt={`Screenshot of ${project.title}`}
                  width='1600'
                  height='1000'
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className='aspect-[16/10] w-full object-cover object-top'
                />
              </a>
              <p className='mt-3 text-[13px] text-ink-soft'>{project.title}, as it runs</p>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}

export default function Work() {
  const [openId, setOpenId] = useState(null)
  const last = PROJECTS.length.toString().padStart(2, '0')

  return (
    <section id='work' className='mt-16 md:mt-24'>
      <div className='mx-auto max-w-[1180px] px-5 md:px-8'>
        <SectionHead title='Work' figure={`${last} pieces`} />

        <ol className='border-t border-rule'>
          {PROJECTS.map((project, i) => (
            <Entry
              key={project.id}
              project={project}
              index={i}
              last={last}
              open={openId === project.id}
              onToggle={() => setOpenId((cur) => (cur === project.id ? null : project.id))}
            />
          ))}
        </ol>

        <p className='flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-rule py-5'>
          <Meta className='text-ink'>More to come</Meta>
          <span className='text-[13px] text-ink-soft'>the page is still being written</span>
        </p>
      </div>
    </section>
  )
}
