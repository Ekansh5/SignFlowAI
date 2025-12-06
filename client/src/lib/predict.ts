export const dictionary = [
  "hello", "world", "what", "is", "your", "name", "how", "are", "you",
  "good", "morning", "afternoon", "evening", "night", "please", "thank", "you",
  "yes", "no", "maybe", "help", "stop", "go", "come", "here",
  "love", "friend", "family", "water", "food", "eat", "drink",
  "happy", "sad", "angry", "excited", "tired", "sick",
  "beautiful", "ugly", "big", "small", "hot", "cold",
  "today", "tomorrow", "yesterday", "now", "later",
  "school", "work", "home", "store", "hospital",
  "father", "mother", "brother", "sister", "son", "daughter",
  "cat", "dog", "bird", "fish",
  "red", "blue", "green", "yellow", "black", "white",
  "one", "two", "three", "four", "five",
  "monday", "tuesday", "wednesday", "thursday", "friday",
  "saturday", "sunday", "week", "month", "year",
  "i", "am", "we", "they", "he", "she", "it",
  "can", "will", "do", "did", "have", "has",
  "see", "hear", "smell", "touch", "taste",
  "learn", "read", "write", "speak", "listen"
];

export function predictWord(currentInput: string): string | null {
  if (!currentInput || currentInput.endsWith(" ")) return null;
  
  const words = currentInput.split(" ");
  const currentWord = words[words.length - 1].toLowerCase();
  
  if (currentWord.length < 1) return null;

  const match = dictionary.find(word => word.startsWith(currentWord) && word !== currentWord);
  return match ? match.substring(currentWord.length) : null;
}
