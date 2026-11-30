export type ToolTab = 'dashboard' | 'past-papers' | 'revision-ai' | 'quizzes' | 'flashcards' | 'videos';

export type SubjectId = 
  | 'german'
  | 'rs'
  | 'maths'
  | 'cs'
  | 'further-maths'
  | 'science-bio'
  | 'science-chem'
  | 'science-phys'
  | 'history'
  | 'english-lang'
  | 'english-lit'
  | 'english';

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  category: 'Languages' | 'Humanities' | 'STEM' | 'English';
  examBoard: 'Edexcel' | 'AQA' | 'OCR';
  specCode: string;
  color: string;
  glowColor: string;
  icon: string;
  topics: string[];
  gradeBoundaries: {
    grade9: number;
    grade8: number;
    grade7: number;
    grade6: number;
    grade5: number;
    grade4: number;
    grade3: number;
  };
}

export interface PastPaper {
  id: string;
  subjectId: SubjectId;
  year: number;
  season: 'June' | 'November' | 'Specimen' | 'Mock';
  paperName: string;
  paperCode: string;
  tier?: 'Higher' | 'Foundation' | 'Untiered';
  maxMarks: number;
  durationMinutes: number;
  completed: boolean;
  score?: number; // raw marks
  percentage?: number;
  grade?: string; // 9 to 1, or U
  completedDate?: string;
  notes?: string;
  markSchemeAvailable: boolean;
  pmtUrl?: string; // Physics & Maths Tutor link
  resourceProvider?: 'Physics & Maths Tutor' | 'AQA Assessment' | 'OCR Assessment' | 'Mathsaurus';
}

export interface GradeHistoryPoint {
  date: string;
  paperName: string;
  percentage: number;
  grade: number; // 9 down to 1
  subjectId: SubjectId;
}

export interface Question {
  id: string;
  subjectId: SubjectId;
  topic: string;
  subtopic?: string;
  paper?: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  markSchemeKeywords?: string[];
  markschemeKeywords?: string[];
  difficulty: 'Foundation' | 'Standard' | 'Challenging (Grade 8-9)';
  marks?: number;
}

export interface QuizAttempt {
  id: string;
  date: string;
  subjectId: SubjectId;
  topics: string[];
  score: number;
  total: number;
  percentage: number;
  grade: string;
  mode: 'study' | 'timed';
  durationSeconds?: number;
  topicBreakdown?: Record<string, { correct: number; total: number }>;
}

export interface TopicKnowledge {
  id: string;
  subjectId: SubjectId;
  topic: string;
  paper: string;
  tierFocus: 'Higher Only' | 'Core + Higher' | 'Untiered Spec' | 'Grade 7–9 Push';
  subtopics: string[];
  summary: string;
  keyPoints: string[];
  formulasOrQuotes: string[];
  workedExample: {
    title: string;
    question: string;
    solution: string;
  };
  examinerPitfalls: string[];
  requiredPracticalOrText?: string;
  keywords: string[];
}

export interface Flashcard {
  id: string;
  subjectId: SubjectId;
  topic: string;
  front: string; // Question or concept
  back: string;  // Detailed answer / key facts
  mastered: boolean;
  timesReviewed: number;
  lastReviewed?: string;
  notes?: string;
}

export interface VideoResource {
  id: string;
  subjectId: SubjectId;
  title: string;
  channel: string;
  topic: string;
  duration: string;
  youtubeId: string;
  description: string;
  keyExamTips: string[];
}

export interface AIMarkingResult {
  paperTitle: string;
  subjectId: SubjectId;
  totalMarksAwarded: number;
  maxMarks: number;
  percentage: number;
  awardedGrade: string;
  feedbackSummary: string;
  shortcomings: {
    category: string;
    description: string;
    marksLost: number;
    markschemeClause: string;
    severity: 'High' | 'Medium' | 'Low';
  }[];
  strengths: string[];
  recommendedFocusAreas: string[];
  questionBreakdown: {
    questionNumber: string;
    topic: string;
    marksAwarded: number;
    maxMarks: number;
    studentWorkingOCR: string;
    examinerComment: string;
    markschemeCriteriaMatched: string[];
  }[];
}
