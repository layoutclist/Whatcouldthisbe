const state = {
  p1: false,
  p2: false,
  p3: false
};

// Target code segments: 1, 5, 3 | 9, 0, 6 | 9, 8, 8
const codeSegments = {
  1: ['1', '5', '3'],
  2: ['9', '0', '6'],
  3: ['9', '8', '8']
};

function unlockDigits(puzzleNumber) {
  const digits = codeSegments[puzzleNumber];
  const startIndex = (puzzleNumber - 1) * 3;

  digits.forEach((digit, offset) => {
    const slot = document.getElementById(`slot-${startIndex + offset}`);
    slot.textContent = digit;
    slot.classList.add('unlocked');
  });

  const statusBadge = document.getElementById(`status-${puzzleNumber}`);
  statusBadge.textContent = 'UNLOCKED';
  statusBadge.classList.add('solved');

  state[`p${puzzleNumber}`] = true;
  checkAllUnlocked();
}

function checkAllUnlocked() {
  if (state.p1 && state.p2 && state.p3) {
    document.getElementById('victory-banner').classList.remove('hidden');
  }
}

// PUZZLE 1 LOGIC
function checkPuzzle1() {
  const input = document.getElementById('input-1').value.trim();
  const feedback = document.getElementById('feedback-1');

  if (input === '153') {
    feedback.textContent = 'Correct! First 3 digits unlocked: 1, 5, 3.';
    feedback.className = 'feedback success';
    unlockDigits(1);
  } else {
    feedback.textContent = 'Incorrect code. Review the clues and try again.';
    feedback.className = 'feedback error';
  }
}

// PUZZLE 2 LOGIC
function checkPuzzle2() {
  const input = document.getElementById('input-2').value.trim();
  const feedback = document.getElementById('feedback-2');

  if (input === '906') {
    feedback.textContent = 'Decrypted! Middle 3 digits unlocked: 9, 0, 6.';
    feedback.className = 'feedback success';
    unlockDigits(2);
  } else {
    feedback.textContent = 'Decryption failed. Shift each letter 1 step back (O->N, J->I...).';
    feedback.className = 'feedback error';
  }
}

// PUZZLE 3 LOGIC (MEMORY SEQUENCE)
let sequence = [];
let playerSequence = [];
let isPlayingSequence = false;

function startMemoryGame() {
  if (state.p3 || isPlayingSequence) return;

  sequence = [];
  playerSequence = [];
  const feedback = document.getElementById('feedback-3');
  feedback.textContent = 'Watch closely...';
  feedback.className = 'feedback';

  // Generate 4 random steps
  for (let i = 0; i < 4; i++) {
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
        document.getElementById('feedback-3').textContent = 'Your turn! Repeat the pattern.';
      }, 450);
    }
  }, 700);
}

document.querySelectorAll('.tile').forEach(tile => {
  tile.addEventListener('click', () => {
    if (isPlayingSequence || sequence.length === 0 || state.p3) return;

    const index = parseInt(tile.getAttribute('data-index'));
    playerSequence.push(index);

    // Visual flash on click
    tile.classList.add('active');
    setTimeout(() => tile.classList.remove('active'), 200);

    const currentStep = playerSequence.length - 1;
    const feedback = document.getElementById('feedback-3');

    if (playerSequence[currentStep] !== sequence[currentStep]) {
      feedback.textContent = 'Wrong tile! Click "Start Pattern" to try again.';
      feedback.className = 'feedback error';
      sequence = [];
      return;
    }

    if (playerSequence.length === sequence.length) {
      feedback.textContent = 'Firewall bypassed! Final 3 digits unlocked: 9, 8, 8.';
      feedback.className = 'feedback success';
      document.getElementById('start-memory-btn').disabled = true;
      unlockDigits(3);
    }
  });
});
