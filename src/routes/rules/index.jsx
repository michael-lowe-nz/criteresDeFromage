import { h } from 'preact'
import { useEffect, useRef, useState } from 'preact/hooks'
import { Link } from 'preact-router/match'
import Poster, { Span } from '../../components/poster.jsx'
import { SECTIONS } from '../../rules.js'

const WORDS = { 2: 'LIKED', 1: 'MEH', 0: 'NEVER' }
const LABELS = { 2: 'Liked', 1: 'Tolerated', 0: 'Refused' }
const RULE_COUNT = SECTIONS.reduce((n, s) => n + s.rules.length, 0)

const Rules = () => {
  const [active, setActive] = useState(null)
  const list = useRef(null)

  // Once the visitor scrolls, whichever section crosses the middle of the
  // screen tints the poster. Waiting for a scroll keeps "RULES" up on arrival.
  useEffect(() => {
    let io
    const start = () => {
      io = new IntersectionObserver(
        entries => entries.forEach(e => e.isIntersecting && setActive(Number(e.target.dataset.level))),
        { rootMargin: '-45% 0px -45% 0px' }
      )
      list.current.querySelectorAll('[data-level]').forEach(el => io.observe(el))
    }
    window.addEventListener('scroll', start, { once: true, passive: true })
    return () => {
      window.removeEventListener('scroll', start)
      io?.disconnect()
    }
  }, [])

  const section = SECTIONS.find(s => s.level === active)

  return (
    <div class="split">
      <Poster
        tone={active ?? 'idle'}
        horizon={active === null ? 0.84 : 0.7}
        word={active === null ? 'RULES' : WORDS[active]}
        top={['Michael’s', 'Cheese', 'Rules']}
        bottom={[
          <span key="a">{section ? section.title.split(':')[0] : `${RULE_COUNT} rules`}</span>,
          section
            ? <Span key="b" from={`Rating ${section.level}`} to={LABELS[section.level]} />
            : <Span key="b" from="Liked" to="Refused" />,
        ]}
      />
      <main class="panel" ref={list}>
        <header class="meta panel__head">
          <span>Index</span>
          <span>{SECTIONS.length} sections</span>
          <Link href="/questions">Check a cheese →</Link>
        </header>
        <h1 class="panel__title">Michael’s Cheese Rules</h1>
        <p class="panel__lede">
          Section 3 overrides everything. Otherwise Section 1 beats Section 2, so a mozzarella burger is liked.
        </p>

        {SECTIONS.map((s, i) => {
          const [name, heading] = s.title.split(': ')
          return (
            <section
              key={s.title}
              class={`rule-section${active === s.level ? ' is-active' : ''}`}
              data-level={s.level}
              onPointerEnter={() => setActive(s.level)}
            >
              <div class="rule-section__level" aria-hidden="true">{s.level}</div>
              <div>
                <h2 class="meta-label">{name} · Rating {s.level}</h2>
                <p class="rule-section__heading">{heading}</p>
                <ol class="rule-list">
                  {s.rules.map((rule, j) => (
                    <li key={rule.id}>
                      <span class="rule-list__num">{i + 1}.{j + 1}</span>
                      <span>{rule.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          )
        })}
      </main>
    </div>
  )
}

export default Rules
