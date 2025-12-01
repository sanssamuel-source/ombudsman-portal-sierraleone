import natural from 'natural';

const { SentimentAnalyzer, PorterStemmer } = natural;
const analyzer = new SentimentAnalyzer('English', PorterStemmer, 'afinn');

/**
 * Analyze sentiment of complaint text
 * Returns: NEGATIVE, NEUTRAL, or POSITIVE
 */
export function analyzeSentiment(text) {
  const tokenizer = new natural.WordTokenizer();
  const tokens = tokenizer.tokenize(text.toLowerCase());
  
  const score = analyzer.getSentiment(tokens);
  
  if (score < -0.2) return 'NEGATIVE';
  if (score > 0.2) return 'POSITIVE';
  return 'NEUTRAL';
}

/**
 * Determine priority based on sentiment and keywords
 * Returns: LOW, MEDIUM, or HIGH
 */
export function determinePriority(text, sentiment) {
  const urgentKeywords = ['urgent', 'emergency', 'critical', 'severe', 'harassment', 'abuse', 'corruption', 'theft', 'violence'];
  const lowerText = text.toLowerCase();
  
  const hasUrgentKeyword = urgentKeywords.some(keyword => lowerText.includes(keyword));
  
  if (sentiment === 'NEGATIVE' && hasUrgentKeyword) return 'HIGH';
  if (sentiment === 'NEGATIVE' || hasUrgentKeyword) return 'MEDIUM';
  return 'LOW';
}

/**
 * Extract keywords from complaint text
 */
export function extractKeywords(text) {
  const tokenizer = new natural.WordTokenizer();
  const tokens = tokenizer.tokenize(text.toLowerCase());
  
  // Remove common words
  const stopwords = ['the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'or', 'but', 'in', 'with', 'to', 'for'];
  const keywords = tokens.filter(token => !stopwords.includes(token) && token.length > 3);
  
  // Get frequency
  const frequency = {};
  keywords.forEach(word => {
    frequency[word] = (frequency[word] || 0) + 1;
  });
  
  // Return top 5 keywords
  return Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([word]) => word);
}

/**
 * Analyze complaint and return AI insights
 */
export function analyzeComplaint(complaintText) {
  const sentiment = analyzeSentiment(complaintText);
  const priority = determinePriority(complaintText, sentiment);
  const keywords = extractKeywords(complaintText);
  
  return {
    sentiment,
    priority,
    keywords
  };
}
