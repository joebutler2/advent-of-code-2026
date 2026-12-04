# Advent of Code 2026

TypeScript solutions for [Advent of Code 2026](https://adventofcode.com/2026).

## Setup

```bash
npm install
cp .env.example .env   # add your adventofcode.com `session` cookie
```

## Workflow

```bash
npm run new -- 5      # scaffold src/day05 from src/template
npm run fetch -- 5    # download your puzzle input to inputs/day05.txt
npm run solve -- 5    # run both parts against your input
npm test              # run example tests
npm run typecheck
```

Puzzle inputs are gitignored, per the [AoC request](https://adventofcode.com/about#faq_copying) not to publish them.
