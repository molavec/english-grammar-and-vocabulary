import type { Sentence } from '@/types/sentence'

export const affirmativeSentences: Sentence[] = [
  {
    parts: [
      { type: 'subject', text: 'I' },
      { type: 'main-verb', text: 'went' },
      { type: 'complement', text: 'to the store' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'You' },
      { type: 'main-verb', text: 'studied' },
      { type: 'complement', text: 'for the exam' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'He' },
      { type: 'main-verb', text: 'played' },
      { type: 'complement', text: 'football' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'She' },
      { type: 'main-verb', text: 'cooked' },
      { type: 'complement', text: 'dinner' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'It' },
      { type: 'main-verb', text: 'rained' },
      { type: 'complement', text: 'yesterday' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'We' },
      { type: 'main-verb', text: 'watched' },
      { type: 'complement', text: 'a movie' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'They' },
      { type: 'main-verb', text: 'visited' },
      { type: 'complement', text: 'the museum' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The dog' },
      { type: 'main-verb', text: 'barked' },
      { type: 'complement', text: 'loudly' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The children' },
      { type: 'main-verb', text: 'playing' },
      { type: 'complement', text: 'in the park' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'My friend' },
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
      { type: 'auxiliary', text: "didn't" },
      { type: 'main-verb', text: 'go' },
      { type: 'complement', text: 'to the store' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'You' },
      { type: 'auxiliary', text: 'did' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'study' },
      { type: 'complement', text: 'for the exam' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'He' },
      { type: 'auxiliary', text: "didn't" },
      { type: 'main-verb', text: 'play' },
      { type: 'complement', text: 'football' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'She' },
      { type: 'auxiliary', text: 'did' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'cook' },
      { type: 'complement', text: 'dinner' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'It' },
      { type: 'auxiliary', text: "didn't" },
      { type: 'main-verb', text: 'rain' },
      { type: 'complement', text: 'yesterday' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'We' },
      { type: 'auxiliary', text: 'did' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'watch' },
      { type: 'complement', text: 'a movie' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'They' },
      { type: 'auxiliary', text: "didn't" },
      { type: 'main-verb', text: 'visit' },
      { type: 'complement', text: 'the museum' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The dog' },
      { type: 'auxiliary', text: 'did' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'bark' },
      { type: 'complement', text: 'loudly' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'The children' },
      { type: 'auxiliary', text: "didn't" },
      { type: 'main-verb', text: 'play' },
      { type: 'complement', text: 'in the park' }
    ],
    punctuation: '.'
  },
  {
    parts: [
      { type: 'subject', text: 'My friend' },
      { type: 'auxiliary', text: 'did' },
      { type: 'not', text: 'not' },
      { type: 'main-verb', text: 'call' },
      { type: 'complement', text: 'me' }
    ],
    punctuation: '.'
  }
]

export const yesNoSentences: Sentence[] = [
  {
    parts: [
      { type: 'auxiliary', text: 'Did' },
      { type: 'subject', text: 'I' },
      { type: 'main-verb', text: 'go' },
      { type: 'complement', text: 'to the store' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Did' },
      { type: 'subject', text: 'you' },
      { type: 'main-verb', text: 'study' },
      { type: 'complement', text: 'for the exam' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Did' },
      { type: 'subject', text: 'he' },
      { type: 'main-verb', text: 'play' },
      { type: 'complement', text: 'football' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Did' },
      { type: 'subject', text: 'she' },
      { type: 'main-verb', text: 'cook' },
      { type: 'complement', text: 'dinner' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Did' },
      { type: 'subject', text: 'it' },
      { type: 'main-verb', text: 'rain' },
      { type: 'complement', text: 'yesterday' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Did' },
      { type: 'subject', text: 'we' },
      { type: 'main-verb', text: 'watch' },
      { type: 'complement', text: 'a movie' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Did' },
      { type: 'subject', text: 'they' },
      { type: 'main-verb', text: 'visit' },
      { type: 'complement', text: 'the museum' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Did' },
      { type: 'subject', text: 'the dog' },
      { type: 'main-verb', text: 'bark' },
      { type: 'complement', text: 'loudly' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Did' },
      { type: 'subject', text: 'the children' },
      { type: 'main-verb', text: 'play' },
      { type: 'complement', text: 'in the park' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'auxiliary', text: 'Did' },
      { type: 'subject', text: 'my friend' },
      { type: 'main-verb', text: 'call' },
      { type: 'complement', text: 'me' }
    ],
    punctuation: '?'
  }
]

export const questionWordsSentences: Sentence[] = [
  {
    parts: [
      { type: 'question-word', text: 'What' },
      { type: 'auxiliary', text: 'did' },
      { type: 'subject', text: 'I' },
      { type: 'main-verb', text: 'do' },
      { type: 'complement', text: 'yesterday' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Where' },
      { type: 'auxiliary', text: 'did' },
      { type: 'subject', text: 'you' },
      { type: 'main-verb', text: 'go' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Why' },
      { type: 'auxiliary', text: 'did' },
      { type: 'subject', text: 'he' },
      { type: 'main-verb', text: 'play' },
      { type: 'complement', text: 'football' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Who' },
      { type: 'auxiliary', text: 'did' },
      { type: 'subject', text: 'she' },
      { type: 'main-verb', text: 'call' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'When' },
      { type: 'auxiliary', text: 'did' },
      { type: 'subject', text: 'it' },
      { type: 'main-verb', text: 'rain' },
      { type: 'complement', text: 'yesterday' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'How' },
      { type: 'auxiliary', text: 'did' },
      { type: 'subject', text: 'we' },
      { type: 'main-verb', text: 'manage' },
      { type: 'complement', text: 'this' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'What' },
      { type: 'auxiliary', text: 'did' },
      { type: 'subject', text: 'they' },
      { type: 'main-verb', text: 'watch' },
      { type: 'complement', text: 'on TV' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Where' },
      { type: 'auxiliary', text: 'did' },
      { type: 'subject', text: 'the dog' },
      { type: 'main-verb', text: 'run' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Why' },
      { type: 'auxiliary', text: 'did' },
      { type: 'subject', text: 'the children' },
      { type: 'main-verb', text: 'shout' },
      { type: 'complement', text: 'so loudly' }
    ],
    punctuation: '?'
  },
  {
    parts: [
      { type: 'question-word', text: 'Who' },
      { type: 'auxiliary', text: 'did' },
      { type: 'subject', text: 'my friend' },
      { type: 'main-verb', text: 'call' }
    ],
    punctuation: '?'
  }
]
