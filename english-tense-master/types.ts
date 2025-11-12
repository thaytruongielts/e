
export interface Question {
  id: number;
  sentence: string;
  verb?: string; // for fill-in-the-blank
  options?: string[]; // for multiple-choice
  answer: string;
}

export interface Quiz {
  title: string;
  type: 'fill-in-the-blank' | 'multiple-choice';
  questions: Question[];
}

export interface Tense {
  id: string;
  name: string;
  englishName: string;
  description: string;
  usage: string[];
  structure?: {
    type: string;
    regular: string;
    toBe?: string;
  }[];
  structureSimple?: {
    positive: string;
    negative: string;
    question: string;
  };
  examples: {
    sentence: string;
    translation: string;
  }[];
  quiz: Quiz;
}

export interface GrammarCategory {
  category: string;
  tenses: Tense[];
}
