import { h } from 'preact'
import { Link } from 'preact-router/match'
import { SECTIONS, LEVELS } from '../../rules.js'

const Rules = () => (
  <div class="container" style={{ padding: '3rem 1rem', maxWidth: '48rem' }}>
    <h1 class="title has-text-white">Michael’s Cheese Rules</h1>
    {SECTIONS.map(section => (
      <div class="box" key={section.title}>
        <h2 class="title is-5">{section.title}</h2>
        <p class="subtitle is-6">Rating {section.level}: {LEVELS[section.level].label}</p>
        <div class="content">
          <ul>
            {section.rules.map(rule => <li key={rule.id}>{rule.text}</li>)}
          </ul>
        </div>
      </div>
    ))}
    <p class="has-text-white mb-4">
      Section 3 overrides everything. Otherwise Section 1 beats Section 2, so a mozzarella burger is liked.
    </p>
    <Link href="/questions" class="button is-light">Check a cheese</Link>
  </div>
)

export default Rules
