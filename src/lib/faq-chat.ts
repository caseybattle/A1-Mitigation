export interface ChatFaq {
  question: string;
  answer: string;
  keywords: readonly string[];
}

export interface ChatAnswer {
  question: string;
  answer: string;
}

const fallbackQuestion = "Call A1 Mitigation";

function normalizeInput(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function findFaqAnswer(
  message: string,
  faqs: readonly ChatFaq[],
  fallbackAnswer: string,
): ChatAnswer {
  const normalizedMessage = normalizeInput(message);

  if (!normalizedMessage) {
    return {
      question: fallbackQuestion,
      answer: fallbackAnswer,
    };
  }

  const bestMatch = faqs.reduce<{ faq: ChatFaq; score: number } | null>((best, faq) => {
    const score = faq.keywords.reduce((total, keyword) => {
      const normalizedKeyword = normalizeInput(keyword);
      if (!normalizedKeyword) {
        return total;
      }

      return normalizedMessage.includes(normalizedKeyword)
        ? total + normalizedKeyword.split(" ").length + 1
        : total;
    }, 0);

    if (!best || score > best.score) {
      return { faq, score };
    }

    return best;
  }, null);

  if (!bestMatch || bestMatch.score === 0) {
    return {
      question: fallbackQuestion,
      answer: fallbackAnswer,
    };
  }

  return {
    question: bestMatch.faq.question,
    answer: bestMatch.faq.answer,
  };
}
