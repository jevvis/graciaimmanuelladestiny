'use client'

import TypewriterTitle from './TypewriterTitle'
import { useLanguage } from '@/contexts/LanguageContext'

export default function Contact() {
  const { t } = useLanguage()

  const contactChannels = [
    {
      id: '01',
      label: 'EMAIL',
      value: 'gracianaharia@gmail.com',
      href: 'mailto:gracianaharia@gmail.com?subject=Peluang%20Kerja%20Sama%20-%20Gracia%20Immanuella',
      isLink: true,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
    },
    {
      id: '02',
      label: t('contact.phone'),
      value: '+62 821-8911-8012',
      href: 'https://wa.me/6282189118012?text=Halo%20Gracia,%20saya%20melihat%20portofolio%20Anda',
      isLink: true,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
    },
    {
      id: '03',
      label: t('contact.linkedin'),
      value: 'linkedin.com/in/graciadestiny',
      href: 'https://www.linkedin.com/in/graciadestiny',
      isLink: true,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      id: '04',
      label: t('contact.location'),
      value: t('contact.city'),
      href: '#',
      isLink: false,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
  ]

  return (
    <section id="contact" className="py-24 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side */}
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--muted)] mb-4 font-semibold">{t('contact.label')}</p>

            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] mb-8 tracking-tight">
              <TypewriterTitle
                text={t('contact.title')}
                className="whitespace-pre-line"
              />
            </h2>
            <p className="text-lg md:text-xl font-bold mb-3 text-[var(--foreground)]">
              {t('contact.tagline')}
            </p>
            <p className="text-[var(--muted)] text-sm md:text-base leading-relaxed mb-10 max-w-lg">
              {t('contact.subtitle')}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="mailto:gracianaharia@gmail.com"
                className="inline-flex max-w-full items-center gap-2 px-5 sm:px-6 py-4 rounded-full [overflow-wrap:anywhere] border border-[var(--card-border)] bg-[var(--card-bg)] text-sm font-semibold hover:border-[var(--muted)] hover:bg-[var(--foreground)]/5 transition-all"
              >
                gracianaharia@gmail.com
              </a>
            </div>
          </div>

          {/* Right side - Contact channels (4 balanced cards) */}
          <div className="space-y-4">
            {contactChannels.map((item) => {
              const CardContent = (
                <div className="relative p-4 sm:p-6 rounded-2xl bg-[var(--card-bg)] border border-[var(--card-border)] flex items-center gap-3 sm:gap-5 hover:border-blue-500/40 hover:shadow-lg hover:scale-[1.01] transition-all duration-200 group">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[var(--background)] border border-[var(--card-border)] flex items-center justify-center shrink-0 text-[var(--foreground)] group-hover:text-blue-500 group-hover:border-blue-500/30 transition-colors shadow-sm">
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0 pr-3 sm:pr-8">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--muted)] mb-1 font-semibold">
                      {item.label}
                    </p>
                    <p className="text-[13px] sm:text-base font-bold text-[var(--foreground)] leading-snug [overflow-wrap:anywhere] group-hover:text-blue-500 transition-colors">
                      {item.value}
                    </p>
                  </div>

                  {item.isLink && (
                    <div className="text-[var(--muted)] group-hover:text-blue-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17l9.2-9.2M17 17V8H8" />
                      </svg>
                    </div>
                  )}

                  <span className="absolute top-3.5 right-4 text-xs font-mono font-bold text-blue-500/80">
                    {item.id}
                  </span>
                </div>
              )

              return item.isLink ? (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="block focus:outline-none"
                >
                  {CardContent}
                </a>
              ) : (
                <div key={item.id}>
                  {CardContent}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
