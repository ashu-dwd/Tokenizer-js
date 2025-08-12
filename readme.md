# Tokenizer in Javascript

This project implements a **hybrid tokenizer** that:

- Tries to find the **longest matching English word** in the given text
- If a word is found, it can **extend it randomly** with extra characters
- If no match is found, it falls back to **random chunking**
- Spaces are preserved as part of the original chunk, but ignored during dictionary matching

## Features

- Uses [`wordlist-english`](https://www.npmjs.com/package/wordlist-english) for dictionary lookup
- Configurable maximum dictionary match length
- Randomized chunk sizes for unpredictability
- Works on continuous text, text with spaces, and mixed cases

## Installation

```bash
npm install wordlist-english random readline
```
