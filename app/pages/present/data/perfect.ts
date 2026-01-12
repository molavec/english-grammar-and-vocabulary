import type { Sentence } from '@/types/sentence'

export const affirmativeSentences: Sentence[] = [
  {
    parts: [
      { type: 'subject', text: 'I' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'finished' },
      { type: 'complement', text: 'my homework' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'You' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'read' },
      { type: 'complement', text: 'this book' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'He' },
      { type: 'auxiliary', text: 'has' },
      { type: 'main-verb', text: 'eaten' },
      { type: 'complement', text: 'lunch' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'She' },
      { type: 'auxiliary', text: 'has' },
      { type: 'main-verb', text: 'visited' },
      { type: 'complement', text: 'Paris' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'It' },
      { type: 'auxiliary', text: 'has' },
      { type: 'main-verb', text: 'stopped' },
      { type: 'complement', text: 'raining' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'We' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'won' },
      { type: 'complement', text: 'the game' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'They' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'started' },
      { type: 'complement', text: 'a new project' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The dog' },
      { type: 'auxiliary', text: 'has' },
      { type: 'main-verb', text: 'barked' },
      { type: 'complement', text: 'all night' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The children' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'played' },
      { type: 'complement', text: 'in the park' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'My friend' },
      { type: 'auxiliary', text: 'has' },
      { type: 'main-verb', text: 'called' },
      { type: 'complement', text: 'me' }
    ],
    punctuation: '.'
  }
]

export const negativeSentences: Sentence[] = [
  {
    parts: [
      { type: 'subject', text: 'I' },
      { type: 'auxiliary', text: "haven't" },
      { type: 'main-verb', text: 'finished' },
      { type: 'complement', text: 'my homework' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'You' },
      { type: 'auxiliary', text: 'have' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'read' },
      { type: 'complement', text: 'this book' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'He' },
      { type: 'auxiliary', text: "hasn't" },
      { type: 'main-verb', text: 'eaten' },
      { type: 'complement', text: 'lunch' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'She' },
      { type: 'auxiliary', text: "hasn't" },
      { type: 'main-verb', text: 'visited' },
      { type: 'complement', text: 'Paris' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'It' },
      { type: 'auxiliary', text: "hasn't" },
      { type: 'main-verb', text: 'stopped' },
      { type: 'complement', text: 'raining' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'We' },
      { type: 'auxiliary', text: "haven't" },
      { type: 'main-verb', text: 'won' },
      { type: 'complement', text: 'the game' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'They' },
      { type: 'auxiliary', text: "haven't" },
      { type: 'main-verb', text: 'started' },
      { type: 'complement', text: 'a new project' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The dog' },
      { type: 'auxiliary', text: 'has' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'barked' },
      { type: 'complement', text: 'all night' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The children' },
      { type: 'auxiliary', text: "haven't" },
      { type: 'main-verb', text: 'played' },
      { type: 'complement', text: 'in the park' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'My friend' },
      { type: 'auxiliary', text: "hasn't" },
      { type: 'main-verb', text: 'called' },
      { type: 'complement', text: 'me' }
    ],
    punctuation: '.'
  }
]

export const yesNoSentences: Sentence[] = [
  {
    parts: [
      { type: 'auxiliary', text: 'Have' },
      { type: 'subject', text: 'I' },
      { type: 'main-verb', text: 'finished' },
      { type: 'complement', text: 'my homework' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Have' },
      { type: 'subject', text: 'you' },
      { type: 'main-verb', text: 'read' },
      { type: 'complement', text: 'this book' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Has' },
      { type: 'subject', text: 'he' },
      { type: 'main-verb', text: 'eaten' },
      { type: 'complement', text: 'lunch' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Has' },
      { type: 'subject', text: 'she' },
      { type: 'main-verb', text: 'visited' },
      { type: 'complement', text: 'Paris' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Has' },
      { type: 'subject', text: 'it' },
      { type: 'main-verb', text: 'stopped' },
      { type: 'complement', text: 'raining' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Have' },
      { type: 'subject', text: 'we' },
      { type: 'main-verb', text: 'won' },
      { type: 'complement', text: 'the game' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Have' },
      { type: 'subject', text: 'they' },
      { type: 'main-verb', text: 'started' },
      { type: 'complement', text: 'a new project' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Has' },
      { type: 'subject', text: 'the dog' },
      { type: 'main-verb', text: 'barked' },
      { type: 'complement', text: 'all night' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Have' },
      { type: 'subject', text: 'the children' },
      { type: 'main-verb', text: 'played' },
      { type: 'complement', text: 'in the park' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Has' },
      { type: 'subject', text: 'my friend' },
      { type: 'main-verb', text: 'called' },
      { type: 'complement', text: 'me' }
    ],
    punctuation: '?'
  }
]

export const questionWordsSentences: Sentence[] = [
  {
    parts: [
      { type: 'question-word', text: 'What' },
      { type: 'auxiliary', text: 'have' },
      { type: 'subject', text: 'I' },
      { type: 'main-verb', text: 'done' },
      { type: 'complement', text: 'today' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Where' },
      { type: 'auxiliary', text: 'have' },
      { type: 'subject', text: 'you' },
      { type: 'main-verb', text: 'been' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Why' },
      { type: 'auxiliary', text: 'has' },
      { type: 'subject', text: 'he' },
      { type: 'main-verb', text: 'left' },
      { type: 'complement', text: 'early' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Who' },
      { type: 'auxiliary', text: 'has' },
      { type: 'subject', text: 'she' },
      { type: 'main-verb', text: 'called' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'When' },
      { type: 'auxiliary', text: 'has' },
      { type: 'subject', text: 'it' },
      { type: 'main-verb', text: 'happened' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'How' },
      { type: 'auxiliary', text: 'have' },
      { type: 'subject', text: 'we' },
      { type: 'main-verb', text: 'managed' },
      { type: 'complement', text: 'this' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'What' },
      { type: 'auxiliary', text: 'have' },
      { type: 'subject', text: 'they' },
      { type: 'main-verb', text: 'done' },
      { type: 'complement', text: 'so far' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Where' },
      { type: 'auxiliary', text: 'has' },
      { type: 'subject', text: 'the dog' },
      { type: 'main-verb', text: 'gone' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Why' },
      { type: 'auxiliary', text: 'have' },
      { type: 'subject', text: 'the children' },
      { type: 'main-verb', text: 'stopped' },
      { type: 'complement', text: 'playing' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Who' },
      { type: 'auxiliary', text: 'has' },
      { type: 'subject', text: 'my friend' },
      { type: 'main-verb', text: 'invited' }
    ],
    punctuation: '?'
  }
]
