import { h } from 'preact'
import { useEffect, useLayoutEffect, useRef } from 'preact/hooks'
import { Link } from 'preact-router/match'

/**
 * Scale a single line of text so it spans its container exactly,
 * like a poster wordmark.
 */
export const FitText = ({ text, class: className = '' }) => {
  const wrap = useRef(null)
  const inner = useRef(null)

  useLayoutEffect(() => {
    const fit = () => {
      const el = inner.current
      const box = wrap.current
      if (!el || !box) return
      el.style.fontSize = '100px'
      const natural = el.getBoundingClientRect().width
      if (natural) el.style.fontSize = `${(100 * box.clientWidth) / natural}px`
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(wrap.current)
    document.fonts?.ready.then(fit)
    return () => ro.disconnect()
  }, [text])

  return (
    <div ref={wrap} class={`fit ${className}`}>
      <span ref={inner} key={text} class="fit__text" aria-hidden="true">{text}</span>
      <span class="sr-only">{text}</span>
    </div>
  )
}

/**
 * Drives the --h custom property (where the colour bands sit) on an element.
 * The bands ease toward `base`, lean toward the pointer, and breathe slowly
 * when the pointer is away. Reduced motion pins them to `base`.
 */
function useHorizon(ref, base) {
  const baseRef = useRef(base)
  baseRef.current = base

  useEffect(() => {
    const el = ref.current
    const set = value => el.style.setProperty('--h', `${(value * 100).toFixed(2)}%`)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return set(baseRef.current)

    let current = baseRef.current
    let pointer = null
    let frame

    const onMove = e => { pointer = (e.clientY / window.innerHeight) * 2 - 1 }
    const onLeave = () => { pointer = null }
    const tick = t => {
      const lean = pointer === null ? Math.sin(t / 3400) * 0.025 : pointer * 0.07
      current += (baseRef.current + lean - current) * 0.045
      set(current)
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove)
    document.documentElement.addEventListener('pointerleave', onLeave)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  // Reduced motion: still follow base changes, just without easing.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      ref.current.style.setProperty('--h', `${base * 100}%`)
    }
  }, [base])
}

const Nav = () => (
  <nav class="meta meta--nav" aria-label="Main">
    <Link href="/">The Cheese Rules</Link>
    <Link href="/questions" activeClassName="is-active">Check a cheese</Link>
    <Link href="/rules" activeClassName="is-active">The rules</Link>
  </nav>
)

/**
 * The poster: a grainy colour field fading into paper, a full-width
 * wordmark, and two rows of small type underneath.
 *
 * tone: 'idle' | 2 | 1 | 0 | 'unknown' — picks the colour bands.
 * horizon: 0..1 — roughly where the bright band sits in the field.
 */
const Poster = ({ tone = 'idle', horizon = 0.8, word, top = [], bottom, full = false }) => {
  const field = useRef(null)
  useHorizon(field, horizon)

  return (
    <aside class={`poster${full ? ' poster--full' : ''}`} data-tone={tone}>
      <div class="poster__field" ref={field}>
        <Nav />
      </div>
      <div class="poster__paper">
        <FitText text={word} class="poster__word" />
        <div class="meta">
          {top.map((item, i) => <span key={i}>{item}</span>)}
        </div>
        {bottom && <div class="meta meta--lg">{bottom}</div>}
      </div>
    </aside>
  )
}

/** "JAN 23 ———— FEB 02": two items joined by a rule that fills the gap. */
export const Span = ({ from, to }) => (
  <span class="span">
    {from}
    <span class="span__rule" aria-hidden="true" />
    {to}
  </span>
)

export default Poster
