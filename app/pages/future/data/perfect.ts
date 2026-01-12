import type { Sentence } from '@/types/sentence'

export const affirmativeSentences: Sentence[] = [
  {
    parts: [
      { type: 'subject', text: 'I' },
      { type: 'auxiliary', text: 'will have' },
      { type: 'main-verb', text: 'finished' },
      { type: 'complement', text: 'my work' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'You' },
      { type: 'auxiliary', text: 'will have' },
      { type: 'main-verb', text: 'studied' },
      { type: 'complement', text: 'for the exam' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'He' },
      { type: 'auxiliary', text: 'will have' },
      { type: 'main-verb', text: 'played' },
      { type: 'complement', text: 'football' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'She' },
      { type: 'auxiliary', text: 'will have' },
      { type: 'main-verb', text: 'cooked' },
      { type: 'complement', text: 'dinner' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'It' },
      { type: 'auxiliary', text: 'will have' },
      { type: 'main-verb', text: 'rained' },
      { type: 'complement', text: 'all night' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'We' },
      { type: 'auxiliary', text: 'will have' },
      { type: 'main-verb', text: 'watched' },
      { type: 'complement', text: 'a movie' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'They' },
      { type: 'auxiliary', text: 'will have' },
      { type: 'main-verb', text: 'visited' },
      { type: 'complement', text: 'the museum' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The dog' },
      { type: 'auxiliary', text: 'will have' },
      { type: 'main-verb', text: 'barked' },
      { type: 'complement', text: 'loudly' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The children' },
      { type: 'auxiliary', text: 'will have' },
      { type: 'main-verb', text: 'played' },
      { type: 'complement', text: 'in the park' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'My friend' },
      { type: 'auxiliary', text: 'will have' },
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
      { type: 'auxiliary', text: "won't have" },
      { type: 'main-verb', text: 'finished' },
      { type: 'complement', text: 'my work' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'You' },
      { type: 'auxiliary', text: 'will' },
      { type: 'not', text: 'not' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'studied' },
      { type: 'complement', text: 'for the exam' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'He' },
      { type: 'auxiliary', text: "won't have" },
      { type: 'main-verb', text: 'played' },
      { type: 'complement', text: 'football' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'She' },
      { type: 'auxiliary', text: 'will' },
      { type: 'not', text: 'not' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'cooked' },
      { type: 'complement', text: 'dinner' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'It' },
      { type: 'auxiliary', text: "won't have" },
      { type: 'main-verb', text: 'rained' },
      { type: 'complement', text: 'all night' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'We' },
      { type: 'auxiliary', text: 'will' },
      { type: 'not', text: 'not' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'watched' },
      { type: 'complement', text: 'a movie' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'They' },
      { type: 'auxiliary', text: "won't have" },
      { type: 'main-verb', text: 'visited' },
      { type: 'complement', text: 'the museum' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The dog' },
      { type: 'auxiliary', text: 'will' },
      { type: 'not', text: 'not' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'barked' },
      { type: 'complement', text: 'loudly' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The children' },
      { type: 'auxiliary', text: "won't have" },
      { type: 'main-verb', text: 'played' },
      { type: 'complement', text: 'in the park' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'My friend' },
      { type: 'auxiliary', text: 'will' },
      { type: 'not', text: 'not' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'called' },
      { type: 'complement', text: 'me' }
    ],
    punctuation: '.'
  }
]

export const yesNoSentences: Sentence[] = [
  {
    parts: [
      { type: 'auxiliary', text: 'Will' },
      { type: 'subject', text: 'I' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'finished' },
      { type: 'complement', text: 'my work' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Will' },
      { type: 'subject', text: 'you' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'studied' },
      { type: 'complement', text: 'for the exam' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Will' },
      { type: 'subject', text: 'he' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'played' },
      { type: 'complement', text: 'football' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Will' },
      { type: 'subject', text: 'she' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'cooked' },
      { type: 'complement', text: 'dinner' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Will' },
      { type: 'subject', text: 'it' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'rained' },
      { type: 'complement', text: 'all night' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Will' },
      { type: 'subject', text: 'we' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'watched' },
      { type: 'complement', text: 'a movie' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Will' },
      { type: 'subject', text: 'they' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'visited' },
      { type: 'complement', text: 'the museum' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Will' },
      { type: 'subject', text: 'the dog' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'barked' },
      { type: 'complement', text: 'loudly' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Will' },
      { type: 'subject', text: 'the children' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'played' },
      { type: 'complement', text: 'in the park' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Will' },
      { type: 'subject', text: 'my friend' },
      { type: 'auxiliary', text: 'have' },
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
      { type: 'auxiliary', text: 'will' },
      { type: 'subject', text: 'I' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'done' },
      { type: 'complement', text: 'by tomorrow' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Where' },
      { type: 'auxiliary', text: 'will' },
      { type: 'subject', text: 'you' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'gone' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Why' },
      { type: 'auxiliary', text: 'will' },
      { type: 'subject', text: 'he' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'played' },
      { type: 'complement', text: 'football' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Who' },
      { type: 'auxiliary', text: 'will' },
      { type: 'subject', text: 'she' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'called' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'When' },
      { type: 'auxiliary', text: 'will' },
      { type: 'subject', text: 'it' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'rained' },
      { type: 'complement', text: 'all night' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'How' },
      { type: 'auxiliary', text: 'will' },
      { type: 'subject', text: 'we' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'managed' },
      { type: 'complement', text: 'this' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'What' },
      { type: 'auxiliary', text: 'will' },
      { type: 'subject', text: 'they' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'watched' },
      { type: 'complement', text: 'on TV' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Where' },
      { type: 'auxiliary', text: 'will' },
      { type: 'subject', text: 'the dog' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'run' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Why' },
      { type: 'auxiliary', text: 'will' },
      { type: 'subject', text: 'the children' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'shouted' },
      { type: 'complement', text: 'so loudly' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Who' },
      { type: 'auxiliary', text: 'will' },
      { type: 'subject', text: 'my friend' },
      { type: 'auxiliary', text: 'have' },
      { type: 'main-verb', text: 'called' }
    ],
    punctuation: '?'
  }
]
