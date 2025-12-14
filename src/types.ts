export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Lesson {
  id: string;
  title: string;
  ideaKey: {
    title: string;
    content: string;
  };
  tool: {
    name: string;
    description: string;
    iconType: 'audio' | 'video' | 'design' | 'planning';
  };
  activity: {
    title: string;
    instructions: string[];
  };
  quiz: QuizQuestion;
}

export interface Unit {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: 'christmas' | 'party' | 'book';
  colorTheme: {
    primary: string; // Tailwind class, e.g., 'bg-red-500'
    secondary: string; // Tailwind class
    text: string;
    accent: string;
  };
  lessons: Lesson[];
  metacognition: boolean; // Does it have the final form?
}

export type ViewState = 'dashboard' | 'unit';