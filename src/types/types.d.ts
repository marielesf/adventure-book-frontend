interface Book {
  title: string;
  author: string;
  difficulty: string;
  type: string;
}

export interface BookSummary extends Book {
  summary: string;
  duration: string;
  chapters: number;
  tags: string[];
  path: string;
}

export interface BookDetail extends Book {
  sections: Sections[];
}

export interface Options {
  description: string;
  gotoId: number;
  consequence: Consequence;
}

export interface Sections {
  id: number;
  text: string;
  type: string;
  options: Options[];
}

export interface Consequence {
  type: string;
  value: number;
  text: string;
}

type ModalType = 'NONE' | 'LIVES' | 'GAME_OVER';

export interface ModalState {
  type: ModalType;
  message: string;
  hasError?: boolean;
}