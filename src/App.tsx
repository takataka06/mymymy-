import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

type Experience = {
  period: string
  name: string
  description?: string
  programs?: { name: string; duration: string }[]
}

const experiences: Experience[] = [
  { period: '2006.01.10', name: '誕生' },
  { period: '2024.04', name: '東北学院大学 入学' },
  { period: '2025.12 — 2026.07', name: 'yoake株式会社', description: '長期インターン' },
  { period: '2026.02 — 03', name: '株式会社サイバーエージェント', description: 'Go College / 短期インターン' },
  { period: '2026.07 — 現在', name: '株式会社ギフティ', description: '長期インターン' },
  {
    period: '2026年夏',
    name: 'サマーインターン',
    programs: [
      { name: '株式会社SmartHR', duration: '1週間' },
      { name: 'GMOメディア株式会社', duration: '1週間' },
      { name: '株式会社kubell', duration: '2週間' },
      { name: '株式会社オプティム', duration: '1週間' },
    ],
  },
]

function ProfilePhoto() {
  return <img className="profile-photo" src="/IMG_1907.png" alt="髙木空河のプロフィール写真" decoding="async" />
}

function AboutPage() {
  return (
    <div className="page-content about-page">
      <h2>About</h2>
      <div className="mobile-profile"><ProfilePhoto /></div>
      <p>東北学院大学<br />情報学部<br />データサイエンス学科 3年</p>
    </div>
  )
}

function ExperiencePage({ items, continued = false }: { items: Experience[]; continued?: boolean }) {
  return (
    <div className="page-content experience-page">
      <h2>Experience{continued && <span className="page-continued"> / continued</span>}</h2>
      <ol className="experience-list">
        {items.map((experience) => (
          <li key={`${experience.period}-${experience.name}`}>
            <span className="experience-period">{experience.period}</span>
            <h3>{experience.name}</h3>
            {experience.description && <p>{experience.description}</p>}
            {experience.programs && (
              <ul className="summer-programs">
                {experience.programs.map((program) => (
                  <li key={program.name}>{program.name}<span> / {program.duration}</span></li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

function WorksPage() {
  return (
    <div className="page-content works-page">
      <h2>Works</h2>
      <img className="tgline-logo" src="/favicon.png" alt="TGline のロゴ" decoding="async" />
      <article>
        <h3>TGline</h3>
        <p>東北学院大生向けの情報共有アプリ。</p>
        <a href="https://tgline.dev/" target="_blank" rel="noopener noreferrer">サイトを見る <span aria-hidden="true">↗</span></a>
      </article>
    </div>
  )
}

function App() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const media = gsap.matchMedia()
    media.add('(min-width: 641px) and (prefers-reduced-motion: no-preference)', () => {
      const book = section.querySelector('.book')
      const cover = section.querySelector('.book-cover')
      const about = section.querySelector('.book-about-leaf')
      const experience = section.querySelector('.book-experience-leaf')
      const base = section.querySelector<HTMLElement>('.book-base')
      if (!book || !cover || !about || !experience || !base) return
      base.inert = true

      gsap.timeline({ scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.35, onUpdate: (self) => { base.inert = self.progress < 0.9 } } })
        .fromTo(book, { xPercent: -25, scale: 0.86 }, { xPercent: 0, scale: 1, duration: 1, ease: 'none' }, 0)
        .fromTo(cover, { rotateY: 0 }, { rotateY: -180, duration: 1, ease: 'none' }, 0)
        .set(cover, { zIndex: 1 }, 1.35)
        .fromTo(about, { rotateY: 0 }, { rotateY: -180, duration: 1, ease: 'none' }, 1.35)
        .set(experience, { zIndex: 4 }, 2.7)
        .fromTo(experience, { rotateY: 0 }, { rotateY: -180, duration: 1, ease: 'none' }, 2.7)
        .set({}, {}, 3.9)
    })

    media.add('(max-width: 640px) and (prefers-reduced-motion: no-preference)', () => {
      const cover = section.querySelector('.book-cover')
      const about = section.querySelector('.book-about-leaf')
      const earlyExperience = section.querySelector('.book-mobile-experience-leaf')
      const lateExperience = section.querySelector('.book-experience-leaf')
      const base = section.querySelector<HTMLElement>('.book-base')
      if (!cover || !about || !earlyExperience || !lateExperience || !base) return
      base.inert = true

      gsap.timeline({ scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.35, onUpdate: (self) => { base.inert = self.progress < 0.95 } } })
        .fromTo(cover, { rotateY: 0 }, { rotateY: -180, duration: 1, ease: 'none' }, 0)
        .fromTo(about, { rotateY: 0 }, { rotateY: -180, duration: 1, ease: 'none' }, 1.35)
        .fromTo(earlyExperience, { rotateY: 0 }, { rotateY: -180, duration: 1, ease: 'none' }, 2.7)
        .fromTo(lateExperience, { rotateY: 0 }, { rotateY: -180, duration: 1, ease: 'none' }, 4.05)
        .set({}, {}, 5.25)
    })

    return () => media.revert()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">本文へスキップ</a>
      <main id="main">
        <section className="book-section" ref={sectionRef} aria-label="髙木空河のポートフォリオ">
          <div className="book-stage">
            <div className="book">
              <div className="book-base book-face"><WorksPage /></div>

              <div className="book-leaf book-experience-leaf">
                <div className="book-face book-face-front"><ExperiencePage items={experiences.slice(4)} continued /></div>
                <div className="book-face book-face-back works-title-page"><h2>Works</h2></div>
              </div>

              <div className="book-leaf book-mobile-experience-leaf">
                <div className="book-face book-face-front"><ExperiencePage items={experiences.slice(0, 4)} /></div>
              </div>

              <div className="book-leaf book-about-leaf">
                <div className="book-face book-face-front"><AboutPage /></div>
                <div className="book-face book-face-back"><ExperiencePage items={experiences.slice(0, 4)} /></div>
              </div>

              <div className="book-leaf book-cover">
                <div className="book-face book-face-front cover-front">
                  <h1 aria-label="髙木空河"><span aria-hidden="true">Ku</span><span aria-hidden="true">ga</span><span aria-hidden="true">Taka</span><span aria-hidden="true">gi</span></h1>
                </div>
                <div className="book-face book-face-back cover-back"><ProfilePhoto /><span>髙木空河</span></div>
              </div>
            </div>
          </div>
        </section>

        <div className="static-book">
          <section><h1>髙木空河</h1><AboutPage /></section>
          <section><ExperiencePage items={experiences} /></section>
          <section><WorksPage /></section>
        </div>
      </main>
    </>
  )
}

export default App
