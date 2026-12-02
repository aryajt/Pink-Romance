export interface Question {
  id: number;
  text: string;
  emoji: string;
}

export const questions: Question[] = [
  {
    id: 1,
    text: '[NAME]، منو دوست داری؟ 🥺💗',
    emoji: '💗',
  },
  {
    id: 2,
    text: '[NAME]، اگه الان پیشم بودی، بغلم می‌کردی؟ 🥺💕',
    emoji: '🤗',
  },
  {
    id: 3,
    text: '[NAME]، قبول داری من یکی از قشنگ‌ترین اتفاقای زندگیت هستم؟ 🎀',
    emoji: '✨',
  },
  {
    id: 4,
    text: '[NAME]، اگه یه روز دلت گرفت، اجازه می‌دی من همون کسی باشم که لبخند رو به لبت میاره؟ 🥹💗',
    emoji: '😊',
  },
];

export function getQuestionText(questionNumber: number, visitorName: string): string {
  if (questionNumber < 0 || questionNumber >= questions.length) {
    return '';
  }
  
  return questions[questionNumber].text.replace('[NAME]', visitorName);
}
