export type Module = {
  slug: string;
  title: string;
  description: string;
  image: string; // id from placeholder-images.json
  videoUrl?: string;
  content: {
    before: string[];
    during: string[];
    after: string[];
  };
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
};

export type Quiz = {
  [key: string]: QuizQuestion[];
};

export type Resource = {
  name: string;
  type: 'Government' | 'Medical' | 'Shelter' | 'Info';
  contact: string;
  location: string;
};
