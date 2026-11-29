import { ABOUT_NOTE, DRIVES, INSTRUMENTS } from '../content'
import { Meta, SectionHead, StaffDivider } from './ui'

export default function About() {
  return (
    <section id='about' className='mt-16 md:mt-24'>
      <div className='mx-auto max-w-[1180px] px-5 md:px-8'>
        <SectionHead title='About' figure='a note on the method' />

        <div className='grid grid-cols-1 gap-x-10 gap-y-10 py-8 md:grid-cols-12'>
          <p className='text-[clamp(1.35rem,2.1vw,1.8rem)] font-medium leading-[1.35] tracking-[-0.01em] text-ink md:col-span-7'>
            {DRIVES}
          </p>
          <div className='md:col-span-4 md:col-start-9'>
            <Meta className='text-ink'>How it reads</Meta>
            <p className='mt-2 max-w-[52ch] text-[15px] leading-[1.6] text-ink-soft'>{ABOUT_NOTE}</p>
          </div>
        </div>

        <div className='border-t border-ink pt-4'>
          <Meta className='text-ink'>What I work with</Meta>
        </div>
        <div className='flex flex-wrap items-baseline justify-between gap-4 border-b border-rule py-5'>
          <span className='text-[13px] text-ink-soft'>Daily instruments</span>
          <span className='text-[13px] text-ink'>{INSTRUMENTS.join(' · ')}</span>
        </div>

        <div className='mt-12'>
          <StaffDivider />
        </div>
      </div>
    </section>
  )
}
