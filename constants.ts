
import { Quote, QuestionStep } from './types';

export const ROMANTIC_QUOTES: Quote[] = [
  { text: "Are you sure? My heart belongs to you! ❤️", intensity: 1 },
  { text: "But we're like milk and cookies! Please reconsider? 🍪🥛", intensity: 2 },
  { text: "Every beat of my heart whispers your name... 🌹", intensity: 3 },
  { text: "I'll be the best Valentine you've ever had! Pretty please? ✨", intensity: 4 },
  { text: "Without you, my world is black and white. Add some color? 🌈", intensity: 5 },
  { text: "I'll give you all the cuddles in the world! 🧸", intensity: 6 },
  { text: "Is that your final answer? My soul is crying! 🥺", intensity: 7 },
  { text: "I'll bake you a thousand cakes! Please? 🎂", intensity: 8 },
  { text: "Just one 'Yes' and I'll be the happiest person alive! 💖", intensity: 9 },
  { text: "Pretty please with a cherry on top? 🍒", intensity: 10 }
];

export const QUESTION_STEPS: QuestionStep[] = [
  {
    id: 1,
    question: "Do you know that you're the first thing on my mind every morning?",
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1000&auto=format&fit=crop",
    yesText: "I know! 🥰",
    noText: "Really? 😮"
  },
  {
    id: 2,
    question: "And that every moment with you feels like a dream come true?",
    image: "https://gifdb.com/images/high/fluffy-snobbish-cute-cat-xso1kvrzcj4zw8h3.gif",
    yesText: "Me too! ❤️",
    noText: "No way!"
  },
  {
    id: 3,
    question: "Do you think we're the perfect match made in heaven?",
    image: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?q=80&w=1000&auto=format&fit=crop",
    yesText: "Absolutely! ✨",
    noText: "Maybe? 🤨"
  },
  {
    id: 4,
    question: "So... would you make me the luckiest person alive and be my Valentine?",
    image: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?q=80&w=1000&auto=format&fit=crop",
    yesText: "YES! 💖",
    noText: "No"
  }
];

// Paste your Discord Webhook URL here to get "Forwarded" activity live to your phone!
export const WEBHOOK_URL = "https://discordapp.com/api/webhooks/1471920722745102337/hhvQJWclTJyWpNMIEV1G3KQMg9FQdgeH4kYYhSHjm3RPUy44e0QSQMxbGWrGwewDJXMM"; 

export const INITIAL_GIF = "https://static.vecteezy.com/system/resources/thumbnails/075/538/369/small/cute-baby-panda-cartoon-carather-vector.jpg";
export const SUCCESS_GIF = "https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHY5bXF6NHR4MHF6NHR4MHF6NHR4MHF6NHR4MHF6NHR4MHF6NHR4JnVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/MDJ9IbxxvDUQM/giphy.gif";
export const CELEBRATION_GIF = "https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExOHY5bXF6NHR4MHF6NHR4MHF6NHR4MHF6NHR4MHF6NHR4MHF6NHR4JnVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/KztT2c4u8mYYUiMKdJ/giphy.gif";
export const ROMANTIC_TUNE_URL = "https://cdn.pixabay.com/audio/2022/01/21/audio_31b582766b.mp3";
