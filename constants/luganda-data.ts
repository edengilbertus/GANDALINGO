// Luganda Language Learning Data

export interface Lesson {
  id: string;
  title: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  icon: string;
  vocabulary: VocabularyItem[];
  phrases?: Phrase[];
}

export interface VocabularyItem {
  luganda: string;
  english: string;
  pronunciation: string;
  audioUrl?: string;
}

export interface Phrase {
  luganda: string;
  english: string;
  pronunciation: string;
  context?: string;
}

export interface Quiz {
  id: string;
  lessonId: string;
  questions: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  type: 'multiple-choice' | 'translation' | 'listening';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation?: string;
}

export const LESSONS: Lesson[] = [
  {
    id: 'beginner-0',
    title: 'Letters',
    category: 'Basics',
    level: 'beginner',
    icon: 'beginner-0',
    vocabulary: [
      { luganda: 'A', english: 'A', pronunciation: 'ah' },
      { luganda: 'B', english: 'B', pronunciation: 'beh' },
      { luganda: 'C', english: 'C', pronunciation: 'cheh' },
      { luganda: 'D', english: 'D', pronunciation: 'deh' },
      { luganda: 'E', english: 'E', pronunciation: 'eh' },
      { luganda: 'F', english: 'F', pronunciation: 'feh' },
      { luganda: 'G', english: 'G', pronunciation: 'geh' },
      { luganda: 'H', english: 'H', pronunciation: 'hah' },
    ]
  },
  {
    id: 'beginner-2',
    title: 'Numbers',
    category: 'Basics',
    level: 'beginner',
    icon: 'beginner-2',
    vocabulary: [
      { luganda: 'Emu', english: 'One', pronunciation: 'eh-moo' },
      { luganda: 'Bbiri', english: 'Two', pronunciation: 'bee-ree' },
      { luganda: 'Ssatu', english: 'Three', pronunciation: 'sah-too' },
      { luganda: 'Nnya', english: 'Four', pronunciation: 'nn-yah' },
      { luganda: 'Ttaano', english: 'Five', pronunciation: 'tah-noh' },
      { luganda: 'Mukaaga', english: 'Six', pronunciation: 'moo-kah-gah' },
      { luganda: 'Musanvu', english: 'Seven', pronunciation: 'moo-sahn-voo' },
      { luganda: 'Munaana', english: 'Eight', pronunciation: 'moo-nah-nah' },
      { luganda: 'Mwenda', english: 'Nine', pronunciation: 'mwen-dah' },
      { luganda: 'Kkumi', english: 'Ten', pronunciation: 'koo-mi' },
    ]
  },
  {
    id: 'beginner-1',
    title: 'Greetings',
    category: 'Basics',
    level: 'beginner',
    icon: 'beginner-1',
    vocabulary: [
      { luganda: 'Wasuze otya nno', english: 'Good morning', pronunciation: 'wah-soo-zeh oh-tyah nn-oh' },
      { luganda: 'Osiibye otya', english: 'Good afternoon', pronunciation: 'oh-see-bee-yeh oh-tyah' },
      { luganda: 'Sula bulungi', english: 'Good night', pronunciation: 'soo-lah boo-loon-gi' },
      { luganda: 'Gyebale', english: 'Thank you', pronunciation: 'jeh-bah-leh' },
      { luganda: 'Nkusaba', english: 'Please', pronunciation: 'n-koo-sah-bah' },
    ],
    phrases: [
      { luganda: 'Nange bulungi', english: 'I am fine', pronunciation: 'nan-geh boo-loon-gi' },
      { luganda: 'Erinnya lyange...', english: 'My name is...', pronunciation: 'eh-reen-yah lyan-geh' },
    ]
  },
  {
    id: 'beginner-3',
    title: 'Family',
    category: 'People',
    level: 'beginner',
    icon: 'beginner-3',
    vocabulary: [
      { luganda: 'Taata', english: 'Father', pronunciation: 'tah-tah' },
      { luganda: 'Maama', english: 'Mother', pronunciation: 'mah-mah' },
      { luganda: 'Mwana', english: 'Child', pronunciation: 'mwah-nah' },
      { luganda: 'Muganda', english: 'Sibling', pronunciation: 'moo-gahn-dah' },
      { luganda: 'Jjajja', english: 'Grandparent', pronunciation: 'jah-jah' },
      { luganda: 'Ssalongo', english: 'Father of twins', pronunciation: 'sah-lon-goh' },
      { luganda: 'Nnalongo', english: 'Mother of twins', pronunciation: 'nah-lon-goh' },
    ]
  },
  {
    id: 'intermediate-1',
    title: 'Food & Dining',
    category: 'Daily Life',
    level: 'intermediate',
    icon: 'intermediate-1',
    vocabulary: [
      { luganda: 'Emmere', english: 'Food', pronunciation: 'em-meh-reh' },
      { luganda: 'Matooke', english: 'Plantain (staple food)', pronunciation: 'mah-toh-keh' },
      { luganda: 'Posho', english: 'Maize meal', pronunciation: 'poh-shoh' },
      { luganda: 'Nyama', english: 'Meat', pronunciation: 'nyah-mah' },
      { luganda: 'Ebijanjaalo', english: 'Vegetables', pronunciation: 'eh-bee-jahn-jah-loh' },
      { luganda: 'Amazzi', english: 'Water', pronunciation: 'ah-mah-zee' },
      { luganda: 'Chai', english: 'Tea', pronunciation: 'chai' },
    ],
    phrases: [
      { luganda: 'Njala ennuma', english: 'I am hungry', pronunciation: 'njah-lah en-noo-mah' },
      { luganda: 'Nnywa amazzi', english: 'I want water', pronunciation: 'nn-ywah ah-mah-zee' },
      { luganda: 'Emmere eno elungi', english: 'This food is good', pronunciation: 'em-meh-reh eh-noh eh-loon-gi' },
    ]
  },
  {
    id: 'intermediate-2',
    title: 'Common Verbs',
    category: 'Grammar',
    level: 'intermediate',
    icon: 'intermediate-2',
    vocabulary: [
      { luganda: 'Okugenda', english: 'To go', pronunciation: 'oh-koo-gehn-dah' },
      { luganda: 'Okujja', english: 'To come', pronunciation: 'oh-koo-jah' },
      { luganda: 'Okulya', english: 'To eat', pronunciation: 'oh-koo-lyah' },
      { luganda: 'Okunywa', english: 'To drink', pronunciation: 'oh-koo-nywah' },
      { luganda: 'Okuyimba', english: 'To sing', pronunciation: 'oh-koo-yeem-bah' },
      { luganda: 'Okuzina', english: 'To dance', pronunciation: 'oh-koo-zee-nah' },
      { luganda: 'Okusoma', english: 'To read', pronunciation: 'oh-koo-soh-mah' },
      { luganda: 'Okuwandika', english: 'To write', pronunciation: 'oh-koo-wahn-dee-kah' },
    ]
  },
  {
    id: 'advanced-1',
    title: 'Cultural Expressions',
    category: 'Culture',
    level: 'advanced',
    icon: 'advanced-1',
    vocabulary: [
      { luganda: 'Obuwangwa', english: 'Culture', pronunciation: 'oh-boo-wahng-wah' },
      { luganda: 'Enkoko', english: 'Chicken', pronunciation: 'en-koh-koh' },
      { luganda: 'Oluganda', english: 'Luganda language', pronunciation: 'oh-loo-gahn-dah' },
      { luganda: 'Buganda', english: 'Kingdom of Buganda', pronunciation: 'boo-gahn-dah' },
    ],
    phrases: [
      { luganda: 'Tewali kyenvaamu', english: 'It does not matter', pronunciation: 'teh-wah-lee kyen-vah-moo' },
      { luganda: 'Sirina musango', english: 'I have no problem', pronunciation: 'see-ree-nah moo-sahn-goh' },
      { luganda: 'Webale nnyo', english: 'Thank you very much', pronunciation: 'weh-bah-leh nn-yoh' },
    ]
  }
];

export const QUIZZES: Quiz[] = [
  {
    id: 'quiz-beginner-1',
    lessonId: 'beginner-1',
    questions: [
      {
        id: 'q1',
        type: 'multiple-choice',
        question: 'What does "Wasuze otya nno" mean?',
        options: ['Good morning', 'Good afternoon', 'Good night', 'Thank you'],
        correctAnswer: 'Good morning',
        explanation: 'This is the standard morning greeting in Luganda.'
      },
      {
        id: 'q2',
        type: 'translation',
        question: 'Translate "Thank you" to Luganda',
        correctAnswer: 'Gyebale',
        explanation: 'Gyebale is how you say thank you in Luganda.'
      },
      {
        id: 'q3',
        type: 'multiple-choice',
        question: 'How do you say "Good night"?',
        options: ['Wasuze otya nno', 'Sula bulungi', 'Osiibye otya', 'Gyebale'],
        correctAnswer: 'Sula bulungi'
      }
    ]
  }
];

export const CATEGORIES = [
  { id: 'basics', name: 'Basics', icon: 'book.fill' },
  { id: 'people', name: 'People', icon: 'person.2.fill' },
  { id: 'daily-life', name: 'Daily Life', icon: 'house.fill' },
  { id: 'grammar', name: 'Grammar', icon: 'text.book.closed.fill' },
  { id: 'culture', name: 'Culture', icon: 'flag.fill' },
];
