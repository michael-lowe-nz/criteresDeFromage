import { h } from 'preact'
import { useState } from 'preact/hooks'
import Poster, { Span } from '../../components/poster.jsx'
import { evaluate, visibleQuestions, LEVELS, SECTIONS } from '../../rules.js'

const WORDS = { 2: 'YES', 1: 'MEH', 0: 'NO' }
const SHORT = { 2: 'Liked', 1: 'Tolerated', 0: 'Refused' }

/** "Section 1" / "Rule 1.2" for the rule that decided the verdict. */
function ruleRef(rule) {
  const s = SECTIONS.findIndex(section => section.rules.some(r => r.id === rule.id))
  const r = SECTIONS[s].rules.findIndex(x => x.id === rule.id)
  return { section: `Section ${s + 1}`, rule: `Rule ${s + 1}.${r + 1}` }
}

const Questions = () => {
  const [answers, setAnswers] = useState({})

  const answer = (questionId, value) => {
    const next = { ...answers, [questionId]: value }
    // Drop answers to questions that are no longer shown.
    const visible = new Set(visibleQuestions(next).map(q => q.id))
    Object.keys(next).forEach(id => { if (!visible.has(id)) delete next[id] })
    setAnswers(next)
  }

  const questions = visibleQuestions(answers)
  const answered = questions.filter(q => answers[q.id] !== undefined).length
  const result = evaluate(answers)
  const decided = result && result.level !== null
  const ref = decided ? ruleRef(result.rule) : null

  // The bright band climbs as questions are answered and settles on a verdict.
  const horizon = result ? 0.7 : 0.88 - answered * 0.05
  const tone = !result ? 'idle' : decided ? result.level : 'unknown'
  const word = !result ? 'CHEESE?' : decided ? WORDS[result.level] : 'ASK'

  return (
    <div class="split">
      <Poster
        tone={tone}
        horizon={horizon}
        word={word}
        top={['Is this', 'cheese', decided ? `OK? ${result.level}/2` : 'OK?']}
        bottom={[
          <span key="a">{!result ? 'Pending' : decided ? SHORT[result.level] : 'Not covered'}</span>,
          ref
            ? <Span key="b" from={ref.section} to={ref.rule} />
            : <Span key="b" from={`${answered} answered`} to={`${questions.length - answered} to go`} />,
        ]}
      />

      <main class="panel">
        <header class="meta panel__head">
          <span>Questions</span>
          <span>{String(answered).padStart(2, '0')} / {String(questions.length).padStart(2, '0')}</span>
          <button type="button" class="link" onClick={() => setAnswers({})} disabled={!answered}>
            Start again
          </button>
        </header>
        <h1 class="panel__title">Is this cheese OK?</h1>

        {questions.map((q, i) => (
          <fieldset class="question" key={q.id}>
            <legend class="meta-label">
              <span class="question__num">{String(i + 1).padStart(2, '0')}</span>
              {q.text}
            </legend>
            <ul class="answers">
              {q.answers.map(a => (
                <li key={a.value}>
                  <button
                    type="button"
                    class="answer"
                    aria-pressed={answers[q.id] === a.value}
                    onClick={() => answer(q.id, a.value)}
                  >
                    <span>{a.label}</span>
                    <span class="answer__rule" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </fieldset>
        ))}

        <section class={`ruling${result ? ' is-in' : ''}`} aria-live="polite">
          {!result && <p class="meta-label">Answer the questions to get a ruling.</p>}
          {result && !decided && (
            <div>
              <p class="meta-label">Ruling</p>
              <p class="ruling__label">Not covered by the rules</p>
              <p>This situation needs a ruling from Michael directly. Ask first.</p>
            </div>
          )}
          {decided && (
            <div>
              <p class="meta-label">Ruling · {ref.rule}</p>
              <p class="ruling__label">
                <span class="ruling__level">{result.level}</span>
                {LEVELS[result.level].label}
              </p>
              <p>{LEVELS[result.level].short}.</p>
              <blockquote>“{result.rule.text}”</blockquote>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default Questions
