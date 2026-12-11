import { h } from 'preact'
import { useState } from 'preact/hooks'
import { Link } from 'preact-router/match'
import Poster, { Span } from '../../components/poster.jsx'

// Hovering a way in previews where it leads: Begin glows like a yes.
const Home = () => {
  const [tone, setTone] = useState('idle')
  const preview = next => ({
    onPointerEnter: () => setTone(next),
    onPointerLeave: () => setTone('idle'),
    onFocus: () => setTone(next),
    onBlur: () => setTone('idle'),
  })

  return (
    <Poster
      full
      tone={tone}
      horizon={0.78}
      word="CHEESE"
      top={['Michael Lowe', 'Preference', 'Project']}
      bottom={[
        <span key="a">The Cheese Rules</span>,
        <Span
          key="b"
          from={<Link href="/questions" class="cta" {...preview(2)}>Begin</Link>}
          to={<Link href="/rules" class="cta" {...preview(0)}>The rules</Link>}
        />,
      ]}
    />
  )
}

export default Home
