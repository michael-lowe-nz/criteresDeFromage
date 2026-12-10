import { h } from 'preact'
import { LEVELS } from '../rules.js'

const Verdict = ({ result }) => {
  if (!result) {
    return (
      <div class="verdict pending">
        <p class="is-size-5">Answer the questions to get a ruling.</p>
      </div>
    )
  }

  if (result.level === null) {
    return (
      <div class="verdict level-unknown">
        <p class="title is-4">Not covered by the rules</p>
        <p>This situation needs a ruling from Michael directly. Ask first.</p>
      </div>
    )
  }

  const { label, short } = LEVELS[result.level]
  return (
    <div class={`verdict level-${result.level}`}>
      <p class="is-size-1 has-text-weight-bold">{result.level}</p>
      <p class="title is-4">{label}</p>
      <p class="mb-3">{short}.</p>
      <p class="is-size-7">Applicable rule: “{result.rule.text}”</p>
    </div>
  )
}

export default Verdict
