/** Fixed educational examples, not live prices, fees, or financial guidance. */
export const lessonLanguages = ['en', 'hi'] as const;
export type LessonLanguage = (typeof lessonLanguages)[number];

interface LessonCard {
  id: string;
  topic: string;
  title: string;
  explanation: string;
  example: string;
  question: string;
  choices: readonly [string, string, string];
  hints: readonly [string | null, string | null, string | null];
  correct: 0 | 1 | 2;
  feedback: string;
}

const englishCards = [
  {
    id: 'cost',
    topic: '01 / Know the total cost',
    title: 'The price is not always the total.',
    explanation:
      'The amount you pay can include the price of an investment and other charges. A small charge can matter even on a small purchase.',
    example: 'Imagine a fictional purchase: ₹100 price + ₹6 illustrative charges = ₹106 total.',
    question: 'In this fictional example, how much would leave your cash balance?',
    choices: ['₹100', '₹106', '₹94'],
    hints: [
      'The price alone leaves out the charge. How does paying it affect your balance?',
      null,
      'A charge and a discount affect the total in opposite ways. Which one applies here?',
    ],
    correct: 1,
    feedback:
      '₹106 includes both the investment price and the hypothetical charges. Always distinguish those amounts when reading a statement.',
  },
  {
    id: 'risk',
    topic: '02 / Understand risk',
    title: 'Not all eggs in one basket.',
    explanation:
      'Diversification means spreading exposure across different investments. It can reduce dependence on one investment but cannot remove all risk.',
    example:
      'Imagine two fictional baskets. A contains one business. B contains many different businesses.',
    question: 'Which statement is accurate?',
    choices: [
      'Basket B can still lose value.',
      'Basket B guarantees a profit.',
      'Basket A can never lose money.',
    ],
    hints: [
      null,
      'Several businesses can lose value at the same time. What would that mean for a guarantee?',
      'Basket A depends on one business. What if that business struggles?',
    ],
    correct: 0,
    feedback:
      'Spreading exposure may reduce concentration risk. All investments in a basket can still fall in value.',
  },
  {
    id: 'value',
    topic: '03 / Read gains and losses',
    title: 'A change in value is not cash in hand.',
    explanation:
      'The value of an investment can rise or fall before you sell it. That change is unrealised, not a completed cash receipt.',
    example: 'A fictional holding bought for ₹100 is now valued at ₹110. No sale has happened.',
    question: 'What does the ₹10 difference represent?',
    choices: [
      'A guaranteed future payment.',
      'Cash already paid into your bank.',
      'An unrealised change in value.',
    ],
    hints: [
      'The value can change again before you sell. What would make a payment certain?',
      'Check the example for a sale. Has any money changed hands since the purchase?',
      null,
    ],
    correct: 2,
    feedback:
      'It is an unrealised gain in this example. Selling, applicable costs and later price changes may affect what is eventually received.',
  },
] as const satisfies readonly LessonCard[];

const hindiCards = [
  {
    id: 'cost',
    topic: '01 / कुल लागत जानें',
    title: 'कीमत और कुल खर्च अलग हो सकते हैं।',
    explanation:
      'निवेश की कीमत के अलावा अन्य शुल्क भी लग सकते हैं। छोटी खरीद में भी शुल्क का असर हो सकता है।',
    example: 'एक काल्पनिक खरीद: ₹100 कीमत + ₹6 उदाहरण के शुल्क = ₹106 कुल खर्च।',
    question: 'इस काल्पनिक उदाहरण में आपके नकद बैलेंस से कितनी रकम निकलेगी?',
    choices: ['₹100', '₹106', '₹94'],
    hints: [
      'यह सिर्फ़ कीमत है। शुल्क देने पर आपके बैलेंस पर क्या असर पड़ेगा?',
      null,
      'शुल्क और छूट का कुल रकम पर उलटा असर होता है। यहाँ क्या लागू है?',
    ],
    correct: 1,
    feedback:
      '₹106 में कीमत और काल्पनिक शुल्क दोनों शामिल हैं। स्टेटमेंट पढ़ते समय इन रकमों में अंतर समझें।',
  },
  {
    id: 'risk',
    topic: '02 / जोखिम समझें',
    title: 'सारा निवेश एक जगह नहीं।',
    explanation:
      'विविधीकरण का मतलब अलग-अलग निवेशों में जोखिम बाँटना है। इससे एक निवेश पर निर्भरता घट सकती है, लेकिन पूरा जोखिम खत्म नहीं होता।',
    example: 'दो काल्पनिक टोकरी सोचें। A में एक कारोबार है। B में कई अलग-अलग कारोबार हैं।',
    question: 'कौन-सी बात सही है?',
    choices: [
      'टोकरी B का मूल्य भी घट सकता है।',
      'टोकरी B में मुनाफे की गारंटी है।',
      'टोकरी A में कभी नुकसान नहीं हो सकता।',
    ],
    hints: [
      null,
      'कई कारोबार एक साथ घाटे में जा सकते हैं। ऐसे में मुनाफे की गारंटी कैसे मिलेगी?',
      'टोकरी A एक ही कारोबार पर निर्भर है। अगर उसे नुकसान हो तो क्या होगा?',
    ],
    correct: 0,
    feedback:
      'जोखिम बाँटने से एक कारोबार पर निर्भरता घट सकती है। फिर भी टोकरी के सभी निवेशों का मूल्य घट सकता है।',
  },
  {
    id: 'value',
    topic: '03 / लाभ और नुकसान समझें',
    title: 'मूल्य बढ़ना नकद मिलना नहीं है।',
    explanation:
      'बेचने से पहले निवेश का मूल्य बदल सकता है। यह अप्राप्त लाभ या नुकसान है, बैंक में आई रकम नहीं।',
    example: '₹100 में खरीदा गया एक काल्पनिक निवेश अब ₹110 का है। अभी उसे बेचा नहीं गया है।',
    question: '₹10 का अंतर क्या बताता है?',
    choices: [
      'भविष्य में निश्चित भुगतान।',
      'बैंक में पहले ही आई नकद रकम।',
      'मूल्य में अप्राप्त बदलाव।',
    ],
    hints: [
      'बेचने से पहले कीमत फिर बदल सकती है। भुगतान पक्का कैसे होगा?',
      'क्या आपने निवेश बेचा है या सिर्फ़ उसकी नई कीमत देखी है?',
      null,
    ],
    correct: 2,
    feedback:
      'इस उदाहरण में यह अप्राप्त लाभ है। बेचने का समय, लागू खर्च और कीमत में बदलाव मिलने वाली रकम को प्रभावित कर सकते हैं।',
  },
] as const satisfies readonly LessonCard[];

export const sampleLesson = { en: englishCards, hi: hindiCards } as const;

export interface LessonProgress {
  step: number;
  choice: number | null;
}

export const initialLessonProgress: LessonProgress = { step: 0, choice: null };
export type LessonAction =
  | { type: 'choose'; choice: number }
  | { type: 'next' }
  | { type: 'reset' };

export function lessonProgressReducer(state: LessonProgress, action: LessonAction): LessonProgress {
  if (action.type === 'reset') return initialLessonProgress;
  const card = englishCards[state.step];
  if (!card) return state;
  const solved = state.choice === card.correct;
  if (action.type === 'choose') {
    if (
      solved ||
      !Number.isInteger(action.choice) ||
      action.choice < 0 ||
      action.choice >= card.choices.length
    )
      return state;
    return { ...state, choice: action.choice };
  }
  return solved ? { step: state.step + 1, choice: null } : state;
}
