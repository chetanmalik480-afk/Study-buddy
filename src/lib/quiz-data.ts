export type QuizOption = {
  value: string;
  label: string;
};

export type QuizQuestion = {
  id: string;
  questionText: string;
  options: QuizOption[];
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    questionText: "On a typical weekend, you'd rather be...",
    options: [
      { value: 'a', label: 'Organizing a social event with friends.' },
      { value: 'b', label: 'Working on a creative project, like painting or writing.' },
      { value: 'c', label: 'Tinkering with electronics or building something.' },
      { value: 'd', label: 'Out in nature, hiking or exploring.' },
    ],
  },
  {
    id: 'q2',
    questionText: 'When faced with a complex problem, your first instinct is to:',
    options: [
      { value: 'a', label: 'Break it down into smaller, logical steps.' },
      { value: 'b', label: 'Brainstorm out-of-the-box solutions.' },
      { value: 'c', label: 'Empathize with the people involved and consider their feelings.' },
      { value: 'd', label: 'Jump into action and learn by doing.' },
    ],
  },
  {
    id: 'q3',
    questionText: 'Which work environment sounds most appealing?',
    options: [
      { value: 'a', label: 'A bustling, collaborative office.' },
      { value: 'b', label: 'A quiet, independent studio or home office.' },
      { value: 'c', label: 'A dynamic, hands-on workshop or lab.' },
      { value: 'd', label: 'The great outdoors or a variety of field locations.' },
    ],
  },
  {
    id: 'q4',
    questionText: 'You feel most fulfilled when you:',
    options: [
      { value: 'a', label: 'Help others and make a positive impact on society.' },
      { value: 'b', label: 'Create something beautiful and new.' },
      { value: 'c', label: 'Solve a challenging puzzle or mystery.' },
      { value: 'd', label: 'Achieve a difficult physical or strategic goal.' },
    ],
  },
  {
    id: 'q5',
    questionText: 'What are you most drawn to?',
    options: [
      { value: 'a', label: 'Facts, figures, and data analysis.' },
      { value: 'b', label: 'Stories, emotions, and human connection.' },
      { value: 'c', label: 'Systems, processes, and how things work.' },
      { value: 'd', label: 'Strategy, competition, and leadership.' },
    ],
  },
];
