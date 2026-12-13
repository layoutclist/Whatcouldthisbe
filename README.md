# Multi-Puzzle Vault Challenge

An interactive 3-stage puzzle web application written in HTML, CSS, and JavaScript. Solving each puzzle reveals 3 digits of a 9-digit master access code.

## Master Code
`1, 5, 3, 9, 0, 6, 9, 8, 8`

## Puzzle Solutions
1. **Stage 1 (Math & Logic Sequence):** `153`
   - *Clue 1:* $12 - 11 = 1$
   - *Clue 2:* Half of 10 = $5$
   - *Clue 3:* Sides of a triangle = $3$
2. **Stage 2 (Caesar Cipher - Shift by 1):** `906`
   - *Encrypted:* `OJOF - AFSP - TJY` $\rightarrow$ `NINE - ZERO - SIX` $\rightarrow$ `906`
3. **Stage 3 (Interactive Memory / Simon Grid):** `988`
   - Watch the flashing sequence of tiles and click them in the exact same order to unlock the final 3 digits.

## File Structure
- `index.html` — Structure and puzzle containers
- `styles.css` — Dark-mode vault styling and animations
- `script.js` — Puzzle validation logic, sequence generator, and code tracker
- `README.md` — Documentation and solutions
