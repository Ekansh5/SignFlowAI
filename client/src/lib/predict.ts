import { englishWords } from "./english-words";

// Use the imported large dictionary plus our custom ASL-specific words
export const dictionary = [
  ...new Set([...englishWords, 
    // Add some ASL specific context words if they aren't in the list
    "hello", "goodbye", "please", "thank", "you", "sorry", "excuse",
    "interpreter", "sign", "language", "deaf", "hearing"
  ])
];

export function predictWord(currentInput: string): string | null {
  if (!currentInput || currentInput.endsWith(" ")) return null;
  
  const words = currentInput.split(" ");
  const currentWord = words[words.length - 1].toLowerCase();
  
  if (currentWord.length < 1) return null;

  // Find the first match in the dictionary that starts with the current word
  // We prioritize shorter matches or exact starts
  const match = dictionary.find(word => word.toLowerCase().startsWith(currentWord) && word.toLowerCase() !== currentWord);
  
  return match ? match.substring(currentWord.length) : null;
}
