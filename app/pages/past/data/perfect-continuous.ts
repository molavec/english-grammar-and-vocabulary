import type { Sentence } from '@/types/sentence'

export const affirmativeSentences: Sentence[] = [
  {
    parts: [
      { type: 'subject', text: 'I' },
      { type: 'auxiliary', text: 'had been' },
      { type: 'main-verb', text: 'working' },
      { type: 'complement', text: 'all day' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'You' },
      { type: 'auxiliary', text: 'had been' },
      { type: 'main-verb', text: 'reading' },
      { type: 'complement', text: 'a book' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'He' },
      { type: 'auxiliary', text: 'had been' },
      { type: 'main-verb', text: 'playing' },
      { type: 'complement', text: 'football' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'She' },
      { type: 'auxiliary', text: 'had been' },
      { type: 'main-verb', text: 'cooking' },
      { type: 'complement', text: 'dinner' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'It' },
      { type: 'auxiliary', text: 'had been' },
      { type: 'main-verb', text: 'raining' },
      { type: 'complement', text: 'since morning' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'We' },
      { type: 'auxiliary', text: 'had been' },
      { type: 'main-verb', text: 'studying' },
      { type: 'complement', text: 'together' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'They' },
      { type: 'auxiliary', text: 'had been' },
      { type: 'main-verb', text: 'watching' },
      { type: 'complement', text: 'a movie' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The dog' },
      { type: 'auxiliary', text: 'had been' },
      { type: 'main-verb', text: 'barking' },
      { type: 'complement', text: 'loudly' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The children' },
      { type: 'auxiliary', text: 'had been' },
      { type: 'main-verb', text: 'playing' },
      { type: 'complement', text: 'in the park' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'My friend' },
      { type: 'auxiliary', text: 'had been' },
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
      { type: 'auxiliary', text: "hadn't" },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'working' },
      { type: 'complement', text: 'all day' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'You' },
      { type: 'auxiliary', text: 'had' },
      { type: 'not', text: 'not' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'reading' },
      { type: 'complement', text: 'a book' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'He' },
      { type: 'auxiliary', text: "hadn't" },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'playing' },
      { type: 'complement', text: 'football' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'She' },
      { type: 'auxiliary', text: 'had' },
      { type: 'not', text: 'not' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'cooking' },
      { type: 'complement', text: 'dinner' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'It' },
      { type: 'auxiliary', text: "hadn't" },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'raining' },
      { type: 'complement', text: 'since morning' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'We' },
      { type: 'auxiliary', text: 'had' },
      { type: 'not', text: 'not' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'studying' },
      { type: 'complement', text: 'together' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'They' },
      { type: 'auxiliary', text: "hadn't" },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'watching' },
      { type: 'complement', text: 'a movie' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The dog' },
      { type: 'auxiliary', text: 'had' },
      { type: 'not', text: 'not' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'barking' },
      { type: 'complement', text: 'loudly' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The children' },
      { type: 'auxiliary', text: "hadn't" },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'playing' },
      { type: 'complement', text: 'in the park' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'My friend' },
      { type: 'auxiliary', text: 'had' },
      { type: 'not', text: 'not' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'calling' },
      { type: 'complement', text: 'me' }
    ],
    punctuation: '.'
  }
]

export const yesNoSentences: Sentence[] = [
  {
    parts: [
      { type: 'auxiliary', text: 'Had' },
      { type: 'subject', text: 'I' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'working' },
      { type: 'complement', text: 'all day' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Had' },
      { type: 'subject', text: 'you' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'reading' },
      { type: 'complement', text: 'a book' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Had' },
      { type: 'subject', text: 'he' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'playing' },
      { type: 'complement', text: 'football' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Had' },
      { type: 'subject', text: 'she' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'cooking' },
      { type: 'complement', text: 'dinner' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Had' },
      { type: 'subject', text: 'it' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'raining' },
      { type: 'complement', text: 'since morning' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Had' },
      { type: 'subject', text: 'we' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'studying' },
      { type: 'complement', text: 'together' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Had' },
      { type: 'subject', text: 'they' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'watching' },
      { type: 'complement', text: 'a movie' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Had' },
      { type: 'subject', text: 'the dog' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'barking' },
      { type: 'complement', text: 'loudly' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Had' },
      { type: 'subject', text: 'the children' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'playing' },
      { type: 'complement', text: 'in the park' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Had' },
      { type: 'subject', text: 'my friend' },
      { type: 'auxiliary', text: 'been' },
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
      { type: 'auxiliary', text: 'had' },
      { type: 'subject', text: 'I' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'doing' },
      { type: 'complement', text: 'all day' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Where' },
      { type: 'auxiliary', text: 'had' },
      { type: 'subject', text: 'you' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'going' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Why' },
      { type: 'auxiliary', text: 'had' },
      { type: 'subject', text: 'he' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'playing' },
      { type: 'complement', text: 'football' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Who' },
      { type: 'auxiliary', text: 'had' },
      { type: 'subject', text: 'she' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'calling' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'When' },
      { type: 'auxiliary', text: 'had' },
      { type: 'subject', text: 'it' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'raining' },
      { type: 'complement', text: 'since morning' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'How' },
      { type: 'auxiliary', text: 'had' },
      { type: 'subject', text: 'we' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'managing' },
      { type: 'complement', text: 'this' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'What' },
      { type: 'auxiliary', text: 'had' },
      { type: 'subject', text: 'they' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'watching' },
      { type: 'complement', text: 'on TV' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Where' },
      { type: 'auxiliary', text: 'had' },
      { type: 'subject', text: 'the dog' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'running' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Why' },
      { type: 'auxiliary', text: 'had' },
      { type: 'subject', text: 'the children' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'shouting' },
      { type: 'complement', text: 'so loudly' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Who' },
      { type: 'auxiliary', text: 'had' },
      { type: 'subject', text: 'my friend' },
      { type: 'auxiliary', text: 'been' },
      { type: 'main-verb', text: 'calling' }
    ],
    punctuation: '?'
  }
]
