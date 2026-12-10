import { h, Component } from 'preact'
import { Link } from 'preact-router/match'
import Guy from '../../components/guy.jsx'
import Verdict from '../../components/verdict.jsx'
import { evaluate, visibleQuestions } from '../../rules.js'
import style from './style.module.scss'

export default class Questions extends Component {
  state = { answers: {} }

  handleAnswer = (questionId, value) => {
    this.setState(({ answers }) => {
      const next = { ...answers, [questionId]: value }
      // Drop answers to questions that are no longer shown.
      const visible = new Set(visibleQuestions(next).map(q => q.id))
      Object.keys(next).forEach(id => { if (!visible.has(id)) delete next[id] })
      return { answers: next }
    })
  }

  reset = () => this.setState({ answers: {} })

  render(_, { answers }) {
    const result = evaluate(answers)

    return (
      <div class={`container ${style.layout}`}>
        <div class={style.questions}>
          <h1 class="title has-text-white">Is this cheese OK?</h1>
          {visibleQuestions(answers).map(question => (
            <div class="field" key={question.id}>
              <label class="label">{question.text}</label>
              <div class={`buttons ${style.answers}`}>
                {question.answers.map(answer => (
                  <button
                    type="button"
                    class={`button ${answers[question.id] === answer.value ? `is-dark ${style.selected}` : 'is-dark is-outlined'}`}
                    aria-pressed={answers[question.id] === answer.value}
                    onClick={() => this.handleAnswer(question.id, answer.value)}
                  >
                    {answer.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div class="buttons">
            <button type="button" class="button is-light is-outlined" onClick={this.reset}>Start again</button>
            <Link href="/rules" class="button is-light is-outlined">Read the rules</Link>
          </div>
        </div>
        <div class={style.result}>
          <Guy mood={result?.level} />
          <Verdict result={result} />
        </div>
      </div>
    )
  }
}
