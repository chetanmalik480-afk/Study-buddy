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
    questionText: "You find a mysterious, ancient map. What's your first move?",
    options: [
      { value: 'a', label: 'Analyze the symbols and language to decode its meaning.' },
      { value: 'b', label: 'Gather a team to plan an expedition.' },
      { value: 'c', label: 'Imagine the stories of who made it and why.' },
      { value: 'd', label: 'Follow the dotted line immediately—adventure awaits!' },
    ],
  },
  {
    id: 'q2',
    questionText: 'If you could have a superpower, which would you choose?',
    options: [
      { value: 'a', label: 'The ability to build anything with your mind.' },
      { value: 'b', label: 'The power to heal others instantly.' },
      { value: 'c', label: 'The ability to understand and influence people\'s thoughts.' },
      { value: 'd', label: 'The power to bring your creative visions to life.' },
    ],
  },
  {
    id: 'q3',
    questionText: 'You\'re building a dream team for a project. You pick people who are...',
    options: [
      { value: 'a', label: 'Creative thinkers who brainstorm wild ideas.' },
      { value: 'b', label: 'Strategic and organized planners.' },
      { value: 'c', label: 'Experts with deep technical knowledge.' },
      { value: 'd', label: 'Empathetic and great at communicating.' },
    ],
  },
  {
    id: 'q4',
    questionText: 'Which world would you rather live in?',
    options: [
      { value: 'a', label: 'A high-tech city of the future with flying cars.' },
      { value: 'b', 'label': 'A vibrant world where art and culture are everything.' },
      { value: 'c', 'label': 'A peaceful society focused on health and well-being.' },
      { value: 'd', 'label': 'A bustling world of commerce and innovation.' },
    ],
  },
];
