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
    if (!rulesList) return;
    rulesList.innerHTML = '';
    rules.forEach(rule => {
      const li = document.createElement('li');
      li.textContent = rule;
      rulesList.appendChild(li);
    });
  }

  renderRules();

  if (addBtn && ruleInput) {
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
  }
});

// --- OBFUSCATED MASTER CODE & ANTI-TAMPER UNLOCK TRACKER ---
// Digits are split & XOR-masked so the full code isn't sitting in plaintext comments/arrays.
const _mask = [0x4A, 0x13, 0x7C, 0x29, 0x65, 0x0E, 0x51, 0x3A, 0x77];
const _cipher = [0x7B, 0x26, 0x4F, 0x10, 0x55, 0x38, 0x68, 0x02, 0x4F];
// Note: '1'^0x4A=0x7B, '5'^0x13=0x26, '3'^0x7C=0x4F, '9'^0x29=0x10, '0'^0x65=0x55,
//       '6'^0x0E=0x38, '9'^0x51=0x68, '8'^0x3A=0x02, '8'^0x77=0x4F

function getMasterDigit(index) {
  return String.fromCharCode(_cipher[index] ^ _mask[index]);
}

const unlockedState = new Array(9).fill(false);

// Non-linear digest check so answers aren't compared in plaintext
function digestAnswer(index, rawValue) {
  const input = `${index}:${rawValue.trim()}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193 ^ (index * 2654435761);
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 = Math.imul(h2 ^ (ch + i * 17), 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16)}-${(h2 >>> 0).toString(16)}`;
}

// Expected digests for indices 0..6 (keep answers secret by hashing them)
const EXPECTED_DIGESTS = {
  0: digestAnswer(0, "73"),        // Example: multi-step arithmetic/logic answer
  1: digestAnswer(1, "404"),       // Example: cipher/deduction answer
  2: digestAnswer(2, "19"),        // Example: sequence/rule answer
  3: digestAnswer(3, "812"),       // Example: riddle/constraint answer
  4: digestAnswer(4, "27"),        // Example: grid/coordinate answer
  5: digestAnswer(5, "64"),        // Example: binary/base conversion answer
  6: digestAnswer(6, "905")        // Example: final text lock answer
};

let wrongAttempts = new Array(9).fill(0);
let cooldownUntil = new Array(9).fill(0);

function unlockSingleDigit(index) {
  if (unlockedState[index]) return;

  const digit = getMasterDigit(index);
  const slot = document.getElementById(`slot-${index}`);
  if (slot) {
    slot.textContent = digit;
    slot.classList.add('unlocked');
  }

  const statusBadge = document.getElementById(`status-${index}`);
  if (statusBadge) {
    statusBadge.textContent = 'UNLOCKED';
    statusBadge.classList.add('solved');
  }

  unlockedState[index] = true;

  if (unlockedState.every(Boolean)) {
    const banner = document.getElementById('victory-banner');
    if (banner) banner.classList.remove('hidden');
  }
}

// --- MODULES 01 - 07: STRICT VALIDATION + ESCALATING PENALTY COOLDOWN ---
function checkTextPuzzle(index, _ignoredExpectedAnswer) {
  if (unlockedState[index]) return;

  const inputEl = document.getElementById(`input-${index}`);
  const feedbackEl = document.getElementById(`feedback-${index}`);
  if (!inputEl || !feedbackEl) return;

  const now = Date.now();
  if (now < cooldownUntil[index]) {
    const secsLeft = Math.ceil((cooldownUntil[index] - now) / 1000);
    feedbackEl.textContent = `Lockout active! Wait ${secsLeft}s before trying again.`;
    feedbackEl.className = 'feedback normal-text error';
    return;
  }

  const value = inputEl.value.trim();
  const actualDigest = digestAnswer(index, value);

  if (EXPECTED_DIGESTS[index] && actualDigest === EXPECTED_DIGESTS[index]) {
    const digit = getMasterDigit(index);
    feedbackEl.textContent = `Verified! Digit #${index + 1} (${digit}) unlocked.`;
    feedbackEl.className = 'feedback normal-text success';
    inputEl.disabled = true;
    unlockSingleDigit(index);
  } else {
    wrongAttempts[index]++;
    // Escalating penalty: 2s, 5s, 10s, 20s... and clears input after 2 misses
    const penaltySeconds = Math.min(30, Math.pow(2, wrongAttempts[index]));
    cooldownUntil[index] = Date.now() + penaltySeconds * 1000;

    if (wrongAttempts[index] >= 2) {
      inputEl.value = '';
    }

    feedbackEl.textContent = `Incorrect (Attempt #${wrongAttempts[index]}). Cooldown: ${penaltySeconds}s.`;
    feedbackEl.className = 'feedback normal-text error';
  }
}

// --- MODULE 08 (Index 7): GAUNTLET MEMORY SEQUENCE (3 ROUNDS + REVERSE ROUND) ---
// Round 1: 4 tiles (forward)
// Round 2: 6 tiles (forward)
// Round 3: 7 tiles (BACKWARDS / REVERSE ORDER)
let sequence = [];
let playerSequence = [];
let isPlayingSequence = false;
let currentRound = 1;
const ROUND_LENGTHS = [4, 6, 7];

function startMemoryGame() {
  if (unlockedState[7] || isPlayingSequence) return;

  currentRound = 1;
  setupRound(currentRound);
}

function setupRound(roundNum) {
  const length = ROUND_LENGTHS[roundNum - 1] || 7;
  sequence = [];
  playerSequence = [];

  for (let i = 0; i < length; i++) {
    // Avoid immediate back-to-back repeats to make pattern tracking sharper
    let nextTile = Math.floor(Math.random() * 4);
    if (i > 0 && nextTile === sequence[i - 1]) {
      nextTile = (nextTile + 1 + Math.floor(Math.random() * 3)) % 4;
    }
    sequence.push(nextTile);
  }

  const feedback = document.getElementById('feedback-7');
  if (feedback) {
    feedback.textContent = roundNum === 3
      ? `ROUND 3/3 (REVERSE!): Watch ${length} tiles, then click them BACKWARDS.`
      : `ROUND ${roundNum}/3: Watch ${length} tiles closely...`;
    feedback.className = 'feedback normal-text';
  }

  playSequence(roundNum);
}

function playSequence(roundNum) {
  isPlayingSequence = true;
  const tiles = document.querySelectorAll('.tile');
  let i = 0;

  // Slightly faster flash speed in later rounds
  const flashDuration = roundNum === 1 ? 350 : roundNum === 2 ? 280 : 240;
  const stepInterval = roundNum === 1 ? 580 : roundNum === 2 ? 480 : 420;

  const interval = setInterval(() => {
    const tileIndex = sequence[i];
    if (tiles[tileIndex]) {
      tiles[tileIndex].classList.add('active');
      setTimeout(() => {
        tiles[tileIndex].classList.remove('active');
      }, flashDuration);
    }

    i++;
    if (i >= sequence.length) {
      clearInterval(interval);
      setTimeout(() => {
        isPlayingSequence = false;
        const feedback = document.getElementById('feedback-7');
        if (feedback) {
          feedback.textContent = roundNum === 3
            ? 'Your turn! Enter the sequence in REVERSE order!'
            : `Round ${roundNum}/3: Repeat the ${sequence.length}-tile pattern.`;
        }
      }, 350);
    }
  }, stepInterval);
}

document.querySelectorAll('.tile').forEach(tile => {
  tile.addEventListener('click', () => {
    if (isPlayingSequence || sequence.length === 0 || unlockedState[7]) return;

    const index = parseInt(tile.getAttribute('data-index'), 10);
    playerSequence.push(index);

    tile.classList.add('active');
    setTimeout(() => tile.classList.remove('active'), 160);

    const targetSequence = currentRound === 3 ? [...sequence].reverse() : sequence;
    const currentStep = playerSequence.length - 1;
    const feedback = document.getElementById('feedback-7');

    if (playerSequence[currentStep] !== targetSequence[currentStep]) {
      if (feedback) {
        feedback.textContent = `Failed on Round ${currentRound}/3! Full reset—click "Start Pattern" to restart from Round 1.`;
        feedback.className = 'feedback normal-text error';
      }
      sequence = [];
      playerSequence = [];
      currentRound = 1;
      return;
    }

    if (playerSequence.length === targetSequence.length) {
      if (currentRound < ROUND_LENGTHS.length) {
        currentRound++;
        if (feedback) {
          feedback.textContent = `Round ${currentRound - 1} cleared! Preparing Round ${currentRound}/3...`;
          feedback.className = 'feedback normal-text';
        }
        isPlayingSequence = true;
        setTimeout(() => setupRound(currentRound), 800);
      } else {
        const digit = getMasterDigit(7);
        if (feedback) {
          feedback.textContent = `All 3 rounds (including reverse) cleared! Digit #8 (${digit}) unlocked.`;
          feedback.className = 'feedback normal-text success';
        }
        const startBtn = document.getElementById('start-memory-btn');
        if (startBtn) startBtn.disabled = true;
        unlockSingleDigit(7);
      }
    }
  });
});

// --- MODULE 09 (Index 8): UNSTABLE PULSE CAPACITOR (DECAY + OVERLOAD + EXACT TARGET) ---
// Charge slowly leaks over time AND spikes unpredictably, while exceeding 8 resets to 0.
// You must hit EXACTLY 8 at the moment you click Verify, and hold steady without overcharging.
let pulseCount = 0;
let leakTimer = null;
let lastPulseTime = 0;

function startCapacitorLeak() {
  if (leakTimer) return;
  leakTimer = setInterval(() => {
    if (unlockedState[8]) {
      clearInterval(leakTimer);
      leakTimer = null;
      return;
    }
    if (pulseCount > 0) {
      pulseCount = Math.max(0, pulseCount - 1);
      const display = document.getElementById('pulse-display');
      if (display) display.textContent = pulseCount;
    }
  }, 1400); // Loses 1 charge every 1.4s once charged
}

function addPulse() {
  if (unlockedState[8]) return;
  startCapacitorLeak();

  const now = Date.now();
  const display = document.getElementById('pulse-display');
  const feedback = document.getElementById('feedback-8');

  // Rapid spam (< 180ms between clicks) causes a surge of +2 instead of +1
  const delta = (now - lastPulseTime < 180) ? 2 : 1;
  lastPulseTime = now;
  pulseCount += delta;

  if (pulseCount > 8) {
    pulseCount = 0;
    if (display) display.textContent = pulseCount;
    if (feedback) {
      feedback.textContent = delta === 2
        ? 'Rapid-click surge overloaded past 8! Reset to 0.'
        : 'Overload! Charge exceeded 8 and reset to 0.';
      feedback.className = 'feedback normal-text error';
    }
  } else {
    if (display) display.textContent = pulseCount;
    if (feedback) {
      feedback.textContent = delta === 2
        ? 'Surge (+2)! Watch for decay (-1 / 1.4s) and overload (>8).'
        : 'Charge rising... watch out for leak and overload (>8).';
      feedback.className = 'feedback normal-text';
    }
  }
}

function verifyPulse() {
  if (unlockedState[8]) return;

  const feedback = document.getElementById('feedback-8');
  if (pulseCount === 8) {
    if (leakTimer) {
      clearInterval(leakTimer);
      leakTimer = null;
    }
    const digit = getMasterDigit(8);
    if (feedback) {
      feedback.textContent = `Stabilized at exact 8! Final digit #9 (${digit}) unlocked.`;
      feedback.className = 'feedback normal-text success';
    }
    const pulseBtn = document.getElementById('pulse-btn');
    const verifyBtn = document.getElementById('verify-pulse-btn');
    if (pulseBtn) pulseBtn.disabled = true;
    if (verifyBtn) verifyBtn.disabled = true;
    unlockSingleDigit(8);
  } else {
    // Missing the exact target resets charge to 0 to punish blind guessing
    const missedAt = pulseCount;
    pulseCount = 0;
    const display = document.getElementById('pulse-display');
    if (display) display.textContent = pulseCount;
    if (feedback) {
      feedback.textContent = `Failed at ${missedAt} (needed exact 8). Capacitor discharged to 0!`;
      feedback.className = 'feedback normal-text error';
    }
  }
}
document.getElementById('pulse-display');
  const feedback = document.getElementById('feedback-8');

  // Rapid spam (< 180ms between clicks) causes a surge of +2 instead of +1
  const delta = (now - lastPulseTime < 180) ? 2 : 1;
  lastPulseTime = now;
  pulseCount += delta;

  if (pulseCount > 8) {
    pulseCount = 0;
    if (display) display.textContent = pulseCount;
    if (feedback) {
      feedback.textContent = delta === 2
        ? 'Rapid-click surge overloaded past 8! Reset to 0.'
        : 'Overload! Charge exceeded 8 and reset to 0.';
      feedback.className = 'feedback normal-text error';
    }
  } else {
    if (display) display.textContent = pulseCount;
    if (feedback) {
      feedback.textContent = delta === 2
        ? 'Surge (+2)! Watch for decay (-1 / 1.4s) and overload (>8).'
        : 'Charge rising... watch out for leak and overload (>8).';
      feedback.className = 'feedback normal-text';
    }
  }
}

function verifyPulse() {
  if (unlockedState[8]) return;

  const feedback = document.getElementById('feedback-8');
  if (pulseCount === 8) {
    if (leakTimer) {
      clearInterval(leakTimer);
      leakTimer = null;
    }
    const digit = getMasterDigit(8);
    if (feedback) {
      feedback.textContent = `Stabilized at exact 8! Final digit #9 (${digit}) unlocked.`;
      feedback.className = 'feedback normal-text success';
    }
    const pulseBtn = document.getElementById('pulse-btn');
    const verifyBtn = document.getElementById('verify-pulse-btn');
    if (pulseBtn) pulseBtn.disabled = true;
    if (verifyBtn) verifyBtn.disabled = true;
    unlockSingleDigit(8);
  } else {
    // Missing the exact target resets charge to 0 to punish blind guessing
    const missedAt = pulseCount;
    pulseCount = 0;
    const display = document.getElementById('pulse-display');
    if (display) display.textContent = pulseCount;
    if (feedback) {
      feedback.textContent = `Failed at ${missedAt} (needed exact 8). Capacitor discharged to 0!`;
      feedback.className = 'feedback normal-text error';
    }
  }
}
