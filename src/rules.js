// Michael's Cheese Rules, encoded.
//
// Verdict levels:
//   2 - Liked (Section 1)
//   1 - Tolerated only under extreme circumstances (Section 2)
//   0 - Will not be tolerated; prepare the food without the offending cheese (Section 3)
//
// Precedence: Section 3 beats everything, then Section 1, then Section 2.
// So a mozzarella burger is liked, but cold mozzarella is not tolerated.

export const LEVELS = {
  2: { label: 'Liked', short: 'Cheese is welcome' },
  1: { label: 'Tolerated under extreme circumstances', short: 'Not preferable' },
  0: { label: 'Will not be tolerated', short: 'Prepare the food without the offending cheese' },
};

export const SECTIONS = [
  {
    level: 2,
    title: 'Section 1: When cheese is liked',
    rules: [
      { id: 'mozzarella', text: 'When cheese is mozzarella' },
      {
        id: 'pizza',
        text: 'When cheese is on top of pizza. Includes mozzarella, brie and camembert, but does not include intense cheeses such as parmesan, blue cheese etc.',
      },
      {
        id: 'baked-hard',
        text: 'When cheese has been baked hard in an oven or kiln, where the cheese’s surface is exposed and not covered by bread, pastry etc.',
      },
    ],
  },
  {
    level: 1,
    title: 'Section 2: When cheese is not preferable but could still be tolerated under extreme circumstances',
    rules: [
      { id: 'burger', text: 'Cheese in a burger' },
      {
        id: 'toastie',
        text: 'Cheese in a toastie, as it is melted, yet has not been baked hard due to presence of bread',
      },
    ],
  },
  {
    level: 0,
    title: 'Section 3: When cheese will not be tolerated',
    rules: [
      { id: 'cold', text: 'Cold cheese, e.g. on a cracker, in a lunchbox sandwich' },
      { id: 'smelly', text: 'Smelly cheeses, e.g. blue cheese, parmesan' },
    ],
  },
];

const RULES = Object.fromEntries(
  SECTIONS.flatMap(section => section.rules.map(rule => [rule.id, { ...rule, level: section.level }]))
);

export const QUESTIONS = [
  {
    id: 'type',
    text: 'What cheese is it?',
    answers: [
      { value: 'mozzarella', label: 'Mozzarella' },
      { value: 'brie', label: 'Brie or camembert' },
      { value: 'mild', label: 'Cheddar or another mild cheese' },
      { value: 'parmesan', label: 'Parmesan' },
      { value: 'blue', label: 'Blue cheese' },
      { value: 'smelly', label: 'Some other smelly cheese' },
    ],
  },
  {
    id: 'temperature',
    text: 'Is it hot or cold?',
    answers: [
      { value: 'hot', label: 'Hot / melted' },
      { value: 'cold', label: 'Cold' },
    ],
  },
  {
    id: 'situation',
    text: 'Where is the cheese?',
    // Only relevant for hot cheese; cold cheese is already decided.
    showIf: answers => answers.temperature === 'hot',
    answers: [
      { value: 'pizza', label: 'On top of a pizza' },
      { value: 'baked-exposed', label: 'Baked hard in the oven, surface exposed' },
      { value: 'burger', label: 'In a burger' },
      { value: 'toastie', label: 'In a toastie' },
      { value: 'covered', label: 'Baked under bread or pastry' },
      { value: 'other', label: 'Somewhere else' },
    ],
  },
];

const SMELLY = new Set(['parmesan', 'blue', 'smelly']);

/** Questions that should currently be shown, given the answers so far. */
export function visibleQuestions(answers) {
  return QUESTIONS.filter(q => !q.showIf || q.showIf(answers));
}

/**
 * Evaluate the rules against the answers given so far.
 *
 * Returns null while there isn't enough information to decide, otherwise
 * { level, rule } where rule is the rule that decided it (or null when the
 * situation isn't covered by any rule).
 */
export function evaluate(answers) {
  const { type, temperature, situation } = answers;
  const verdict = ruleId => ({ level: RULES[ruleId].level, rule: RULES[ruleId] });

  // Section 3 — decided as soon as we know, whatever else is going on.
  if (SMELLY.has(type)) return verdict('smelly');
  if (temperature === 'cold') return verdict('cold');

  if (!type || !temperature) return null;

  // Section 1
  if (type === 'mozzarella') return verdict('mozzarella');
  if (!situation) return null;
  if (situation === 'pizza') return verdict('pizza');
  if (situation === 'baked-exposed') return verdict('baked-hard');

  // Section 2
  if (situation === 'burger') return verdict('burger');
  if (situation === 'toastie') return verdict('toastie');
  // Baked under bread/pastry: melted but not baked hard because of the bread,
  // the same reasoning as the toastie rule.
  if (situation === 'covered') return verdict('toastie');

  // Not covered by the rules.
  return { level: null, rule: null };
}
