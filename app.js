import readline from "readline";
import { tokenize } from "./tokenizer.js";

// Create an interface for input and output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Ask a question
rl.question("Enter the string to check: ", (answer) => {
  const tokens = tokenize(answer.trim());
  console.log("Tokens:", tokens);
  // Close the interface
  rl.close();
});
