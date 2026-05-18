const FALLBACK_QUOTES = [
  { text: "Your limit is only your imagination.", author: "Unknown" },
  { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
  { text: "Great things never come from comfort zones.", author: "Unknown" },
  { text: "Dream it. Wish it. Do it.", author: "Unknown" },
  { text: "Success doesn’t just find you. You have to go out and get it.", author: "Unknown" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
  { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" }
];

/**
 * Fetches a motivational quote from a free API or uses pre-compiled robust fallbacks
 */
export async function fetchDailyQuote() {
  try {
    // Open access API for quotes
    const response = await fetch('https://type.fit/api/quotes');
    if (!response.ok) throw new Error('API failure');
    
    const quotes = await response.json();
    if (quotes && quotes.length > 0) {
      const idx = Math.floor(Math.random() * quotes.length);
      // Clean author name format
      let author = quotes[idx].author || 'Anonymous';
      author = author.replace(', type.fit', '');
      return {
        text: quotes[idx].text,
        author: author
      };
    }
  } catch (error) {
    console.log("Quotes API error, applying local premium quote stack:", error);
  }

  // Fallback quote
  const idx = Math.floor(Math.random() * FALLBACK_QUOTES.length);
  return FALLBACK_QUOTES[idx];
}
