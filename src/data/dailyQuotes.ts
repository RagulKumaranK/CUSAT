export interface DailyQuote {
  text: string;
  author: string;
}

export const DAILY_QUOTES: DailyQuote[] = [
  {
    text: 'Small, steady revision every day beats last-minute cramming. One topic today is one step closer to CUSAT.',
    author: 'Daily Study Note',
  },
  {
    text: 'Success is the sum of small efforts, repeated day in and day out.',
    author: 'Robert Collier',
  },
  {
    text: 'Every previous-year question you review today saves you precious seconds in the exam hall.',
    author: 'Exam Prep Reminder',
  },
  {
    text: 'Do not worry about finishing all 13 modules at once. Focus on mastering the one topic in front of you.',
    author: 'Daily Study Note',
  },
  {
    text: 'It always seems impossible until it is done.',
    author: 'Nelson Mandela',
  },
  {
    text: 'Mistakes during practice are your best teachers—each wrong answer reviewed now is a mark earned on exam day.',
    author: 'Exam Prep Reminder',
  },
  {
    text: 'Discipline is choosing between what you want now and what you want most.',
    author: 'Abraham Lincoln',
  },
  {
    text: 'Scientific names and formulas feel hard only on the first read. Revise them twice, and they stay.',
    author: 'Daily Study Note',
  },
  {
    text: 'Believe you can and you are halfway there.',
    author: 'Theodore Roosevelt',
  },
  {
    text: 'Consistency turns average preparation into top-rank confidence.',
    author: 'Exam Prep Reminder',
  },
  {
    text: 'Start where you are. Use what you have. Do what you can.',
    author: 'Arthur Ashe',
  },
  {
    text: 'Twenty focused minutes today is far better than two hours of worrying about tomorrow.',
    author: 'Daily Study Note',
  },
  {
    text: 'The secret of getting ahead is getting started.',
    author: 'Mark Twain',
  },
  {
    text: 'A calm mind remembers more. Read the question carefully, eliminate the wrong options, and trust your preparation.',
    author: 'Exam Prep Reminder',
  },
  {
    text: 'Hard work beats talent when talent does not work hard.',
    author: 'Tim Notke',
  },
  {
    text: 'Even on busy days, solving 10 questions keeps your momentum and streak alive.',
    author: 'Daily Study Note',
  },
  {
    text: 'Quality is not an act, it is a habit.',
    author: 'Aristotle',
  },
  {
    text: 'Your future self at CUSAT will thank you for the quiet hours you are putting in right now.',
    author: 'Daily Study Note',
  },
  {
    text: 'Little by little, one travels far.',
    author: 'J.R.R. Tolkien',
  },
  {
    text: 'High-priority modules carry you far, and quick revision notes keep everything fresh.',
    author: 'Exam Prep Reminder',
  },
  {
    text: 'Push yourself, because no one else is going to do it for you.',
    author: 'Daily Study Note',
  },
  {
    text: 'The expert in anything was once a beginner.',
    author: 'Helen Hayes',
  },
  {
    text: 'Focus on progress, not perfection. Every completed topic builds real confidence.',
    author: 'Daily Study Note',
  },
  {
    text: 'Dream big, start small, act now.',
    author: 'Robin Sharma',
  },
  {
    text: 'Repeated previous-year concepts are gold—master the core idea behind each one.',
    author: 'Exam Prep Reminder',
  },
  {
    text: 'Stay patient and trust your journey. Consistency compounds.',
    author: 'Daily Study Note',
  },
  {
    text: 'Action is the foundational key to all success.',
    author: 'Pablo Picasso',
  },
  {
    text: 'Reviewing your weak topics is the fastest way to jump your score.',
    author: 'Exam Prep Reminder',
  },
  {
    text: 'Do something today that your future self will thank you for.',
    author: 'Sean Patrick Flanery',
  },
  {
    text: 'You do not have to be fast today—just do not stop.',
    author: 'Daily Study Note',
  },
];

export function getLocalDateString(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDailyQuote(date = new Date()): DailyQuote {
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - startOfYear.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  const index = Math.abs(dayOfYear + date.getFullYear()) % DAILY_QUOTES.length;
  return DAILY_QUOTES[index];
}
