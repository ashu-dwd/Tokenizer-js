import wordList from "wordlist-english";

export const englishWords = new Set(wordList["english"]);

export const isEnglishWord = (word) => {
  return englishWords.has(word.toLowerCase());
};