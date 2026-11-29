import { INSTRUMENTS, METHODS } from '../content'
import { Meta, SectionHead, PianoRule } from './ui'

export default function Capabilities() {
  return (
    <section id='skills' className='mt-16 md:mt-24'>
      <div className='mx-auto max-w-[1180px] px-5 md:px-8'>
        <SectionHead title='Skills' figure='three practices' />

        <div>
          {METHODS.map((method) => (
            <div
              key={method.title}
              className='grid grid-cols-1 gap-x-10 gap-y-2 border-b border-rule py-6 md:grid-cols-12'
            >
              <div className='md:col-span-4'>
                <h3 className='font-serif text-[1.45rem] leading-[1.15] text-ink'>{method.title}</h3>
              </div>
              <p className='max-w-[50ch] text-[16px] leading-[1.6] text-ink-soft md:col-span-5'>
                {method.note}
              </p>
              <div className='text-[13px] text-ink-soft md:col-span-3 md:text-right'>
                {method.items.join(' · ')}
              </div>
            </div>
          ))}
        </div>

        <div className='flex flex-wrap items-baseline justify-between gap-4 py-6'>
          <Meta className='text-ink'>Tools at hand</Meta>
          <span className='text-[13px] text-ink-soft'>{INSTRUMENTS.join(' · ')}</span>
        </div>

        <PianoRule octaves={4} />
      </div>
    </section>
  )
}
