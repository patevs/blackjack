# Blackjack

> CLI Blackjack Game

---

## Links & Resources

* [W3Schools - JavaScript Classes](https://www.w3schools.com/js/js_classes.asp)
* [MDN - JavaScript Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)

[](.)

* [Configure ESLint](https://eslint.org/docs/latest/use/configure/)

[](.)

* [`deck-o-cards`](https://github.com/DanielDwyer/deck-o-cards)

[](.)

* [`boxen`](https://github.com/sindresorhus/boxen)
* [`node-cards`](https://github.com/kbjr/node-cards)

---

## Project Structure

```md
.
├── .husky               # Husky configuration
├── src                  # Project source code
│   ├── dealer.js        # Represents the computer-controlled dealer
│   ├── deck.js          # Deck creation, shuffling and drawing
│   ├── display.js       # Console output and card formatting
│   ├── game.js          # Game orchestration and round management
│   ├── hand.js          # Hand management and score calculation
│   ├── input.js         # Console input and validation
│   └── player.js        # Represents a participant in the game
├── tests                # Unit test cases
├── .commitlintrc        # Commitlint configuration
├── .editorconfig        # Editor configuration
├── .gitignore           # Git ignore rules
├── .np-config.json      # NPM Publish (np) configuration
├── eslint.config.js     # ESLint configuration
├── index.js             # Application entry point
├── LICENSE              # Project license
├── package.json         # NPM package configuration
└── README.md            # Project README
```

---
