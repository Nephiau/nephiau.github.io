import { CHANNELS, SITE, CONTACT_HEADLINE } from '../content'
import { Datum, Meta, SectionHead } from './ui'

export default function Contact() {
  return (
    <section id='contact' className='mt-16 md:mt-24 pb-16'>
      <div className='mx-auto max-w-[1180px] px-5 md:px-8'>
        <SectionHead title='Contact' figure={`${CHANNELS.length} ways in`} />

        <div className='grid grid-cols-1 gap-x-10 gap-y-10 py-8 md:grid-cols-12'>
          <div className='md:col-span-6'>
            <p className='font-serif text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.1] text-ink'>
              {CONTACT_HEADLINE[0]}
              <br />
              <span className='text-ink-soft'>{CONTACT_HEADLINE[1]}</span>
            </p>
          </div>

          <div className='md:col-span-5 md:col-start-8'>
            {CHANNELS.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target={channel.external ? '_blank' : undefined}
                rel={channel.external ? 'noreferrer' : undefined}
                className='group flex items-baseline justify-between gap-4 border-b border-rule py-4 transition-colors hover:border-accent-deep'
              >
                <Meta>{channel.label}</Meta>
                <span className='flex items-baseline gap-2'>
                  <Datum className='text-ink'>{channel.handle}</Datum>
                  <span
                    aria-hidden='true'
                    className='text-[14px] text-ink-soft transition-transform group-hover:-translate-y-0.5 group-hover:text-accent-deep'
                  >
                    ↗
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className='flex flex-wrap items-baseline justify-between gap-4 border-t border-ink py-3.5'>
          <Datum className='text-ink'>{SITE.copyright}</Datum>
          <a
            href='#top'
            className='text-[13px] font-medium text-ink-soft underline decoration-rule underline-offset-4 transition-colors hover:text-ink hover:decoration-accent-deep'
          >
            Back to the top
          </a>
        </div>
      </div>
    </section>
  )
}
