// --- CHALLENGE RULES LOGIC ---
document.addEventListener('DOMContentLoaded', () => {
  const rulesList = document.getElementById('rules-list');
  const ruleInput = document.getElementById('new-rule-input');
  const addBtn = document.getElementById('add-rule-btn');

  const rules = [
    "Must Record From Now On",
    "No Googling",
    "No Tutorials",
    "No LoopHoling",
    "Can't Access The Editor At All"
  ];

  function renderRules() {
    rulesList.innerHTML = '';
    rules.forEach(rule => {
      const li = document.createElement('li');
      li.textContent = rule;
      rulesList.appendChild(li);
    });
  }

  addBtn.addEventListener('click', () => {
    const newRule = ruleInput.value.trim();
    if (newRule) {
      rules.push(newRule);
      renderRules();
      ruleInput.value = '';
    }
  });

  ruleInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      addBtn.click();
    }
  });
});

// --- MASTER CODE & UNLOCK TRACKER ---
// Master code: 1, 5, 3, 9, 0, 6, 9, 8, 8
const masterCode = ['1', '5', '3', '9', '0', '6', '9', '8', '8'];
const unlockedState = new Array(9).fill(false);

function unlockSingleDigit(index) {
  if (unlockedState[index]) return;

  const slot = document.getElementById(`slot-${index}`);
  slot.textContent = masterCode[index];
  slot.classList.add('unlocked');

  const statusBadge = document.getElementById(`status-${index}`);
  statusBadge.textContent = 'UNLOCKED';
  statusBadge.classList.add('solved');

  unlockedState[index] = true;

  if (unlockedState.every(Boolean)) {
    document.getElementById('victory-banner').classList.remove('hidden');
  }
}

// MODULES 01 - 07: STANDARD INPUT VALIDATION
function checkTextPuzzle(index, expectedAnswer) {
  const inputEl = document.getElementById(`input-${index}`);
  const feedbackEl = document.getElementById(`feedback-${index}`);
  const value = inputEl.value.trim();

  if (value === expectedAnswer) {
    feedbackEl.textContent = `Correct! Digit #${index + 1} (${expectedAnswer}) unlocked.`;
    feedbackEl.className = 'feedback normal-text success';
    inputEl.disabled = true;
    unlockSingleDigit(index);
  } else {
    feedbackEl.textContent = 'Incorrect digit. Try again.';
    feedbackEl.className = 'feedback normal-text error';
  }
}

// MODULE 08 (Index 7 -> unlocks 8): MEMORY SEQUENCE
let sequence = [];
let playerSequence = [];
let isPlayingSequence = false;

function startMemoryGame() {
  if (unlockedState[7] || isPlayingSequence) return;

  sequence = [];
  playerSequence = [];
  const feedback = document.getElementById('feedback-7');
  feedback.textContent = 'Watch closely...';
  feedback.className = 'feedback normal-text';

  for (let i = 0; i < 3; i++) {
    sequence.push(Math.floor(Math.random() * 4));
  }

  playSequence();
}

function playSequence() {
  isPlayingSequence = true;
  const tiles = document.querySelectorAll('.tile');
  let i = 0;

  const interval = setInterval(() => {
    const tileIndex = sequence[i];
    tiles[tileIndex].classList.add('active');

    setTimeout(() => {
      tiles[tileIndex].classList.remove('active');
    }, 400);

    i++;
    if (i >= sequence.length) {
      clearInterval(interval);
      setTimeout(() => {
        isPlayingSequence = false;
        document.getElementById('feedback-7').textContent = 'Your turn! Repeat the pattern.';
      }, 450);
    }
  }, 700);
}

document.querySelectorAll('.tile').forEach(tile => {
  tile.addEventListener('click', () => {
    if (isPlayingSequence || sequence.length === 0 || unlockedState[7]) return;

    const index = parseInt(tile.getAttribute('data-index'));
    playerSequence.push(index);

    tile.classList.add('active');
    setTimeout(() => tile.classList.remove('active'), 200);

    const currentStep = playerSequence.length - 1;
    const feedback = document.getElementById('feedback-7');

    if (playerSequence[currentStep] !== sequence[currentStep]) {
      feedback.textContent = 'Wrong tile! Click "Start Pattern" to retry.';
      feedback.className = 'feedback normal-text error';
      sequence = [];
      return;
    }

    if (playerSequence.length === sequence.length) {
      feedback.textContent = 'Pattern verified! Digit #8 (8) unlocked.';
      feedback.className = 'feedback normal-text success';
      document.getElementById('start-memory-btn').disabled = true;
      unlockSingleDigit(7);
    }
  });
});

// MODULE 09 (Index 8 -> unlocks 8): PULSE STABILIZER
let pulseCount = 0;

function addPulse() {
  if (unlockedState[8]) return;

  pulseCount++;
  const display = document.getElementById('pulse-display');
  const feedback = document.getElementById('feedback-8');

  if (pulseCount > 8) {
    pulseCount = 0;
    display.textContent = pulseCount;
    feedback.textContent = 'Overload! Charge exceeded 8 and reset to 0.';
    feedback.className = 'feedback normal-text error';
  } else {
    display.textContent = pulseCount;
    feedback.textContent = '';
  }
}

function verifyPulse() {
  if (unlockedState[8]) return;

  const feedback = document.getElementById('feedback-8');
  if (pulseCount === 8) {
    feedback.textContent = 'Stabilized! Final digit #9 (8) unlocked.';
    feedback.className = 'feedback normal-text success';
    document.getElementById('pulse-btn').disabled = true;
    document.getElementById('verify-pulse-btn').disabled = true;
    unlockSingleDigit(8);
  } else {
    feedback.textContent = `Current charge is ${pulseCount}. Needs to be exactly 8.`;
    feedback.className = 'feedback normal-text error';
  }
}
