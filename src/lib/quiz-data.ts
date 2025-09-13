export type QuizOption = {
  value: string;
  label: string;
};

export type QuizQuestion = {
  id: string;
  questionText: string;
  options: QuizOption[];
};

export const quizQuestions: Record<string, QuizQuestion[]> = {
  general: [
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
  ],
  tech: [
    {
      id: 't1',
      questionText: 'A new programming language is released. You...',
      options: [
        { value: 'a', label: 'Build a small project with it over the weekend.' },
        { value: 'b', label: 'Read the documentation from start to finish.' },
        { value: 'c', label: 'Wait to see if it becomes popular before learning it.' },
        { value: 'd', label: 'Figure out how it could solve a problem you\'re currently facing.' },
      ],
    },
    {
      id: 't2',
      questionText: 'What aspect of a new gadget excites you the most?',
      options: [
        { value: 'a', label: 'The sleek, futuristic design and user interface.' },
        { value: 'b', label: 'The raw processing power and technical specifications.' },
        { value: 'c', label: 'The potential it has to change daily life or solve a problem.' },
        { value: 'd', label: 'Taking it apart to see how it works.' },
      ],
    },
  ],
  business: [
    {
      id: 'b1',
      questionText: 'You\'re given $10,000 to start a new venture. What do you do first?',
      options: [
        { value: 'a', label: 'Develop a detailed business plan and 5-year forecast.' },
        { value: 'b', label: 'Network and find a co-founder with complementary skills.' },
        { value: 'c', label: 'Create a minimum viable product (MVP) to test the market.' },
        { value: 'd', label: 'Launch a flashy marketing campaign to build hype.' },
      ],
    },
    {
      id: 'b2',
      questionText: 'A negotiation is getting tense. Your strategy is to:',
      options: [
        { value: 'a', label: 'Focus on the data and numbers to make a logical case.' },
        { value: 'b', label: 'Find a creative, win-win compromise nobody has thought of.' },
        { value: 'c', label: 'Build personal rapport and find common ground.' },
        { value: 'd', label: 'Hold firm on your position to show strength.' },
      ],
    },
  ],
  arts: [
    {
      id: 'a1',
      questionText: 'You\'re at a modern art museum. What are you most likely to be doing?',
      options: [
        { value: 'a', label: 'Discussing the artist\'s intention and the piece\'s meaning.' },
        { value: 'b', label: 'Feeling the emotions the artwork evokes.' },
        { value: 'c', label: 'Analyzing the technique, color theory, and composition.' },
        { value: 'd', label: 'Taking photos for your social media feed.' },
      ],
    },
    {
      id: 'a2',
      questionText: 'When you have a creative block, you...',
      options: [
        { value: 'a', label: 'Go for a walk in nature to clear your head.' },
        { value: 'b', label: 'Consume other art forms (music, film, books) for inspiration.' },
        { value: 'c', label: 'Force yourself to sit and work through it, step-by-step.' },
        { value: 'd', label: 'Collaborate with a friend to spark new ideas.' },
      ],
    },
  ],
  medicine: [
    {
      id: 'm1',
      questionText: 'You\'re faced with a complex puzzle. Your strength is in...',
      options: [
        { value: 'a', label: 'Methodical, step-by-step problem-solving.' },
        { value: 'b', label: 'Staying calm and making clear decisions under pressure.' },
        { value: 'c', label: 'Empathizing with the people affected by the puzzle\'s outcome.' },
        { value: 'd', label: 'Conducting deep research to understand every facet of the problem.' },
      ],
    },
    {
      id: 'm2',
      questionText: 'What part of helping someone is most rewarding for you?',
      options: [
        { value: 'a', label: 'Figuring out the "why" behind their problem.' },
        { value: 'b', label: 'Seeing their immediate relief and gratitude.' },
        { value: 'c', label: 'Knowing you used your skills to make a tangible difference.' },
        { value: 'd', 'label': 'Teaching them how to avoid the problem in the future.' },
      ],
    },
  ]
};
