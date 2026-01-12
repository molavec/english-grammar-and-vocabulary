import type { Sentence } from '@/types/sentence'

export const affirmativeSentences: Sentence[] = [
  {
    parts: [
      { type: 'subject', text: 'I' },
      { type: 'auxiliary', text: 'am' },
      { type: 'main-verb', text: 'working' },
      { type: 'complement', text: 'now' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'You' },
      { type: 'auxiliary', text: 'are' },
      { type: 'main-verb', text: 'reading' },
      { type: 'complement', text: 'a book' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'He' },
      { type: 'auxiliary', text: 'is' },
      { type: 'main-verb', text: 'playing' },
      { type: 'complement', text: 'football' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'She' },
      { type: 'auxiliary', text: 'is' },
      { type: 'main-verb', text: 'cooking' },
      { type: 'complement', text: 'dinner' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'It' },
      { type: 'auxiliary', text: 'is' },
      { type: 'main-verb', text: 'raining' },
      { type: 'complement', text: 'outside' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'We' },
      { type: 'auxiliary', text: 'are' },
      { type: 'main-verb', text: 'studying' },
      { type: 'complement', text: 'together' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'They' },
      { type: 'auxiliary', text: 'are' },
      { type: 'main-verb', text: 'watching' },
      { type: 'complement', text: 'a movie' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The dog' },
      { type: 'auxiliary', text: 'is' },
      { type: 'main-verb', text: 'barking' },
      { type: 'complement', text: 'loudly' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The children' },
      { type: 'auxiliary', text: 'are' },
      { type: 'main-verb', text: 'playing' },
      { type: 'complement', text: 'in the park' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'My friend' },
      { type: 'auxiliary', text: 'is' },
      { type: 'main-verb', text: 'calling' },
      { type: 'complement', text: 'me' }
    ],
    punctuation: '.'
  }
]

export const negativeSentences: Sentence[] = [
  {
    parts: [
      { type: 'subject', text: 'I' },
      { type: 'auxiliary', text: 'am' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'working' },
      { type: 'complement', text: 'now' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'You' },
      { type: 'auxiliary', text: 'are' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'reading' },
      { type: 'complement', text: 'a book' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'He' },
      { type: 'auxiliary', text: 'is' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'playing' },
      { type: 'complement', text: 'football' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: "I'm" },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'working' },
      { type: 'complement', text: 'today' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'You' },
      { type: 'auxiliary', text: 'are' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'listening' },
      { type: 'complement', text: 'to me' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'He' },
      { type: 'auxiliary', text: "isn't" },
      { type: 'main-verb', text: 'sleeping' },
      { type: 'complement', text: 'now' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'She' },
      { type: 'auxiliary', text: 'is' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'watching' },
      { type: 'complement', text: 'TV' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'It' },
      { type: 'auxiliary', text: "isn't" },
      { type: 'main-verb', text: 'working' },
      { type: 'complement', text: 'properly' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: "We're" },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'going' },
      { type: 'complement', text: 'out' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'They' },
      { type: 'auxiliary', text: "aren't" },
      { type: 'main-verb', text: 'playing' },
      { type: 'complement', text: 'football' }
    ],
    punctuation: '.'
  }
]

export const yesNoSentences: Sentence[] = [
  {
    parts: [
      { type: 'auxiliary', text: 'Am' },
      { type: 'subject', text: 'I' },
      { type: 'main-verb', text: 'working' },
      { type: 'complement', text: 'now' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Are' },
      { type: 'subject', text: 'you' },
      { type: 'main-verb', text: 'reading' },
      { type: 'complement', text: 'a book' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Is' },
      { type: 'subject', text: 'he' },
      { type: 'main-verb', text: 'playing' },
      { type: 'complement', text: 'football' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Is' },
      { type: 'subject', text: 'she' },
      { type: 'main-verb', text: 'cooking' },
      { type: 'complement', text: 'dinner' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Is' },
      { type: 'subject', text: 'it' },
      { type: 'main-verb', text: 'raining' },
      { type: 'complement', text: 'outside' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Are' },
      { type: 'subject', text: 'we' },
      { type: 'main-verb', text: 'studying' },
      { type: 'complement', text: 'together' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Are' },
      { type: 'subject', text: 'they' },
      { type: 'main-verb', text: 'watching' },
      { type: 'complement', text: 'a movie' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Is' },
      { type: 'subject', text: 'the dog' },
      { type: 'main-verb', text: 'barking' },
      { type: 'complement', text: 'loudly' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Are' },
      { type: 'subject', text: 'the children' },
      { type: 'main-verb', text: 'playing' },
      { type: 'complement', text: 'in the park' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Is' },
      { type: 'subject', text: 'my friend' },
      { type: 'main-verb', text: 'calling' },
      { type: 'complement', text: 'me' }
    ],
    punctuation: '?'
  }
]

export const questionWordsSentences: Sentence[] = [
  {
    parts: [
      { type: 'question-word', text: 'What' },
      { type: 'auxiliary', text: 'am' },
      { type: 'subject', text: 'I' },
      { type: 'main-verb', text: 'doing' },
      { type: 'complement', text: 'now' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Where' },
      { type: 'auxiliary', text: 'are' },
      { type: 'subject', text: 'you' },
      { type: 'main-verb', text: 'going' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Why' },
      { type: 'auxiliary', text: 'is' },
      { type: 'subject', text: 'he' },
      { type: 'main-verb', text: 'laughing' },
      { type: 'complement', text: 'so much' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Who' },
      { type: 'auxiliary', text: 'is' },
      { type: 'subject', text: 'she' },
      { type: 'main-verb', text: 'talking' },
      { type: 'complement', text: 'to' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'When' },
      { type: 'auxiliary', text: 'is' },
      { type: 'subject', text: 'it' },
      { type: 'main-verb', text: 'happening' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'How' },
      { type: 'auxiliary', text: 'are' },
      { type: 'subject', text: 'we' },
      { type: 'main-verb', text: 'managing' },
      { type: 'complement', text: 'this' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'What' },
      { type: 'auxiliary', text: 'are' },
      { type: 'subject', text: 'they' },
      { type: 'main-verb', text: 'watching' },
      { type: 'complement', text: 'on TV' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Where' },
      { type: 'auxiliary', text: 'is' },
      { type: 'subject', text: 'the dog' },
      { type: 'main-verb', text: 'running' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Why' },
      { type: 'auxiliary', text: 'are' },
      { type: 'subject', text: 'the children' },
      { type: 'main-verb', text: 'shouting' },
      { type: 'complement', text: 'so loudly' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Who' },
      { type: 'auxiliary', text: 'is' },
      { type: 'subject', text: 'my friend' },
      { type: 'main-verb', text: 'calling' }
    ],
    punctuation: '?'
  }
]
