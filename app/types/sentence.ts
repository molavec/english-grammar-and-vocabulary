export type PartType = 'subject' | 'auxiliary' | 'not' | 'main-verb' | 'complement' | 'second-verb' | 'question-word'

export interface SentencePartItem {
  type: PartType;
  text: string;
}

export interface Sentence {
  parts: SentencePartItem[];
  punctuation: string;
}
