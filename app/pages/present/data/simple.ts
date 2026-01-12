import type { Sentence } from '@/types/sentence'

export const affirmativeSentences: Sentence[] = [
  {
    parts: [
      { type: 'subject', text: 'I' },
      { type: 'main-verb', text: 'work' },
      { type: 'complement', text: 'from home' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'You' },
      { type: 'main-verb', text: 'read' },
      { type: 'complement', text: 'books' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'We' },
      { type: 'main-verb', text: 'play' },
      { type: 'complement', text: 'tennis' },
      { type: 'complement', text: 'on Sundays' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'They' },
      { type: 'main-verb', text: 'live' },
      { type: 'complement', text: 'in Madrid' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'He' },
      { type: 'main-verb', text: 'watches' },
      { type: 'complement', text: 'movies' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'She' },
      { type: 'main-verb', text: 'teaches' },
      { type: 'complement', text: 'English' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'It' },
      { type: 'main-verb', text: 'rains' },
      { type: 'complement', text: 'a lot here' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'Maria' },
      { type: 'main-verb', text: 'speaks' },
      { type: 'complement', text: 'Spanish' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The cat' },
      { type: 'main-verb', text: 'sleeps' },
      { type: 'complement', text: 'on the couch' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'Birds' },
      { type: 'main-verb', text: 'fly' },
      { type: 'complement', text: 'south' }
    ],
    punctuation: '.'
  }
]

export const negativeSentences: Sentence[] = [
  {
    parts: [
      { type: 'subject', text: 'I' },
      { type: 'auxiliary', text: 'do' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'like' },
      { type: 'complement', text: 'coffee' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'You' },
      { type: 'auxiliary', text: 'do' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'drive' },
      { type: 'complement', text: 'to work' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'He' },
      { type: 'auxiliary', text: 'does' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'eat' },
      { type: 'complement', text: 'meat' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'She' },
      { type: 'auxiliary', text: 'does' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'call' },
      { type: 'complement', text: 'often' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The dog' },
      { type: 'auxiliary', text: 'does' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'bark' },
      { type: 'complement', text: 'at night' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'I' },
      { type: 'auxiliary', text: "don't" },
      { type: 'main-verb', text: 'drink' },
      { type: 'complement', text: 'tea' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'You' },
      { type: 'auxiliary', text: "don't" },
      { type: 'main-verb', text: 'study' },
      { type: 'complement', text: 'French' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'He' },
      { type: 'auxiliary', text: "doesn't" },
      { type: 'main-verb', text: 'swim' },
      { type: 'complement', text: 'well' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'She' },
      { type: 'auxiliary', text: "doesn't" },
      { type: 'main-verb', text: 'play' },
      { type: 'complement', text: 'the piano' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The children' },
      { type: 'auxiliary', text: "don't" },
      { type: 'main-verb', text: 'watch' },
      { type: 'complement', text: 'TV' },
      { type: 'complement', text: 'after dinner' }
    ],
    punctuation: '.'
  }
]

export const yesNoSentences: Sentence[] = [
  {
    parts: [
      { type: 'auxiliary', text: 'Do' },
      { type: 'subject', text: 'I' },
      { type: 'main-verb', text: 'need' },
      { type: 'complement', text: 'a ticket' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Do' },
      { type: 'subject', text: 'you' },
      { type: 'main-verb', text: 'know' },
      { type: 'complement', text: 'the answer' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Does' },
      { type: 'subject', text: 'he' },
      { type: 'main-verb', text: 'play' },
      { type: 'complement', text: 'guitar' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Does' },
      { type: 'subject', text: 'she' },
      { type: 'main-verb', text: 'work' },
      { type: 'complement', text: 'here' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Do' },
      { type: 'subject', text: 'they' },
      { type: 'main-verb', text: 'speak' },
      { type: 'complement', text: 'English' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Do' },
      { type: 'subject', text: 'we' },
      { type: 'main-verb', text: 'have' },
      { type: 'complement', text: 'time' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Does' },
      { type: 'subject', text: 'it' },
      { type: 'main-verb', text: 'open' },
      { type: 'complement', text: 'today' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Do' },
      { type: 'subject', text: 'birds' },
      { type: 'main-verb', text: 'migrate' },
      { type: 'complement', text: 'in autumn' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Do' },
      { type: 'subject', text: 'students' },
      { type: 'main-verb', text: 'study' },
      { type: 'complement', text: 'hard' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Does' },
      { type: 'subject', text: 'your brother' },
      { type: 'main-verb', text: 'live' },
      { type: 'complement', text: 'nearby' }
    ],
    punctuation: '?'
  }
]

export const questionWordsSentences: Sentence[] = [
  {
    parts: [
      { type: 'question-word', text: 'Where' },
      { type: 'auxiliary', text: 'do' },
      { type: 'subject', text: 'you' },
      { type: 'main-verb', text: 'work' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'What' },
      { type: 'auxiliary', text: 'do' },
      { type: 'subject', text: 'they' },
      { type: 'main-verb', text: 'eat' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'When' },
      { type: 'auxiliary', text: 'do' },
      { type: 'subject', text: 'classes' },
      { type: 'main-verb', text: 'start' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Why' },
      { type: 'auxiliary', text: 'does' },
      { type: 'subject', text: 'she' },
      { type: 'main-verb', text: 'smile' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'How' },
      { type: 'auxiliary', text: 'do' },
      { type: 'subject', text: 'you' },
      { type: 'main-verb', text: 'make' },
      { type: 'complement', text: 'coffee' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Which' },
      { type: 'complement', text: 'book' },
      { type: 'auxiliary', text: 'do' },
      { type: 'subject', text: 'you' },
      { type: 'main-verb', text: 'recommend' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Who' },
      { type: 'auxiliary', text: 'teaches' },
      { type: 'subject', text: 'this class' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Who' },
      { type: 'auxiliary', text: 'do' },
      { type: 'subject', text: 'you' },
      { type: 'main-verb', text: 'see' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'How often' },
      { type: 'auxiliary', text: 'do' },
      { type: 'subject', text: 'they' },
      { type: 'main-verb', text: 'visit' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'What time' },
      { type: 'auxiliary', text: 'does' },
      { type: 'subject', text: 'the train' },
      { type: 'main-verb', text: 'leave' }
    ],
    punctuation: '?'
  }
]
