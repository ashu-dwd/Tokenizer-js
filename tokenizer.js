import { englishWords } from "./wordChecker.js";
import random from "random";

//function to tokenize the string
export const tokenize = (string) => {
  const tokens = [];
  let i = 0;

  //while loop for cheking word in dictionary
  while (i < string.length) {
    let maxLen = Math.min(4, string.length - i);
    let chosen = null;

    // Dictionary checking  and  ignoring spaces for matching
    for (let len = maxLen; len > 0; len--) {
      let sub = string.slice(i, i + len);
      let subForCheck = sub.replace(/\s+/g, "").toLowerCase();
      if (englishWords.has(subForCheck)) {
        chosen = sub;
        break;
      }
    }

    if (!chosen) {
      // No dictionary match then returing the random chunk
      const num = random.uniformInt(1, maxLen);
      chosen = string.slice(i, i + num);
    }

    tokens.push(chosen);
    i += chosen.length;
  }

  return tokens;
};

//
// console.log(tokenize("m ynamei sjohn"));
