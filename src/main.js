/**
 * main.js — Mission Control
 *
 * The main entry point for the OOO Excuse Wheel, a.k.a. the most
 * over-engineered excuse generator in human history. This file wires
 * together all the modules that absolutely did not need to be separate
 * modules, but here we are because "bonus points for tests."
 *
 * This file is intentionally NOT unit tested because it's all DOM
 * manipulation and canvas rendering. Testing it would require mocking
 * the entire browser, and we haven't lost our minds THAT much. Yet.
 */

import { EXCUSES } from './excuses.js';
import { pickRandom } from './shuffle.js';
import {
  DEFAULT_SEGMENT_COUNT,
  WHEEL_COLORS,
  getSegmentAngle,
  getWinningIndex,
  truncateLabel,
  getSegmentColor,
  applyFriction,
  hasWheelStopped,
} from './wheel-math.js';
import { formatOOOMessage, formatOOOMessageHTML } from './message.js';
import { fireConfetti } from './confetti.js';

// ─── STATE (a.k.a. "global variables we feel guilty about") ────
let wheelCanvas, ctx, wheelRadius, centerX, centerY;
let currentAngle = 0;
let spinning = false;
let angularVelocity = 0;
let selectedExcuses = [];
let dpr = 1;

// ─── EXCUSE SELECTION ───────────────────────────────────────
function reloadExcuses() {
  selectedExcuses = pickRandom(EXCUSES, DEFAULT_SEGMENT_COUNT);
}

// ─── CANVAS SETUP ───────────────────────────────────────────
function initCanvas() {
  wheelCanvas = document.getElementById('wheel');
  const container = wheelCanvas.parentElement;
  const size = container.clientWidth;

  dpr = window.devicePixelRatio || 1;
  wheelCanvas.width = size * dpr;
  wheelCanvas.height = size * dpr;
  wheelCanvas.style.width = size + 'px';
  wheelCanvas.style.height = size + 'px';

  ctx = wheelCanvas.getContext('2d');
  ctx.scale(dpr, dpr);

  wheelRadius = size / 2;
  centerX = wheelRadius;
  centerY = wheelRadius;
}

// ─── WHEEL DRAWING ──────────────────────────────────────────
function drawWheel() {
  ctx.clearRect(0, 0, wheelRadius * 2, wheelRadius * 2);
  const segAngle = getSegmentAngle(DEFAULT_SEGMENT_COUNT);

  for (let i = 0; i < DEFAULT_SEGMENT_COUNT; i++) {
    const startAngle = currentAngle + i * segAngle;
    const endAngle = startAngle + segAngle;

    // Segment fill
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, wheelRadius - 4, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = getSegmentColor(i);
    ctx.fill();

    // Segment border
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Text
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(startAngle + segAngle / 2);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#fff';
    ctx.font = `bold ${Math.max(10, wheelRadius * 0.052)}px Outfit, sans-serif`;
    ctx.shadowColor = 'rgba(0,0,0,0.6)';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    ctx.fillText(truncateLabel(selectedExcuses[i]), wheelRadius - 18, 4);
    ctx.restore();
  }

  // Center circle
  ctx.beginPath();
  ctx.arc(centerX, centerY, wheelRadius * 0.17, 0, Math.PI * 2);
  ctx.fillStyle = '#1a0a30';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Outer rim
  ctx.beginPath();
  ctx.arc(centerX, centerY, wheelRadius - 2, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.2)';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Tick marks
  for (let i = 0; i < DEFAULT_SEGMENT_COUNT; i++) {
    const angle = currentAngle + i * segAngle;
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(wheelRadius - 4, 0);
    ctx.lineTo(wheelRadius + 2, 0);
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }
}

// ─── SPIN MECHANICS ─────────────────────────────────────────
function spin() {
  if (spinning) return;
  spinning = true;
  document.getElementById('spinBtn').classList.add('spinning');
  document.getElementById('resultCard').classList.remove('visible');

  angularVelocity = 15 + Math.random() * 10;
  animate();
}

function animate() {
  angularVelocity = applyFriction(angularVelocity);
  currentAngle += angularVelocity * 0.016;

  // Pointer tick effect
  const segAngle = getSegmentAngle(DEFAULT_SEGMENT_COUNT);
  const pointerAngle = (Math.PI * 1.5 - currentAngle) % (Math.PI * 2);
  const segProgress = ((pointerAngle % segAngle) + segAngle) % segAngle;
  const pointer = document.getElementById('pointer');
  if (segProgress < 0.15 || segProgress > segAngle - 0.15) {
    pointer.classList.add('tick');
  } else {
    pointer.classList.remove('tick');
  }

  drawWheel();

  if (!hasWheelStopped(angularVelocity)) {
    requestAnimationFrame(animate);
  } else {
    spinning = false;
    pointer.classList.remove('tick');
    document.getElementById('spinBtn').classList.remove('spinning');
    angularVelocity = 0;
    showResult();
  }
}

// ─── RESULT ─────────────────────────────────────────────────
function showResult() {
  const idx = getWinningIndex(currentAngle, DEFAULT_SEGMENT_COUNT);
  const excuse = selectedExcuses[idx];

  document.getElementById('resultText').innerHTML = formatOOOMessageHTML(excuse);
  document.getElementById('resultCard').classList.add('visible');

  const copyBtn = document.getElementById('copyBtn');
  copyBtn.textContent = 'Copy Message';
  copyBtn.classList.remove('copied');

  fireConfetti(document.getElementById('confetti'));
}

function copyResult() {
  const idx = getWinningIndex(currentAngle, DEFAULT_SEGMENT_COUNT);
  const excuse = selectedExcuses[idx];
  const message = formatOOOMessage(excuse);

  navigator.clipboard.writeText(message).then(() => {
    showCopiedFeedback();
  }).catch(() => {
    // Fallback for browsers that don't support clipboard API
    const ta = document.createElement('textarea');
    ta.value = message;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showCopiedFeedback();
  });
}

function showCopiedFeedback() {
  const btn = document.getElementById('copyBtn');
  btn.textContent = '✓ Copied!';
  btn.classList.add('copied');
  setTimeout(() => {
    btn.textContent = 'Copy Message';
    btn.classList.remove('copied');
  }, 2000);
}

function spinAgain() {
  document.getElementById('resultCard').classList.remove('visible');
  reloadExcuses();
  drawWheel();
  setTimeout(() => spin(), 350);
}

// ─── INIT ───────────────────────────────────────────────────
function init() {
  reloadExcuses();
  initCanvas();
  drawWheel();

  // Wire up event handlers
  document.getElementById('spinBtn').addEventListener('click', spin);
  document.getElementById('copyBtn').addEventListener('click', copyResult);
  document.querySelector('.btn-again').addEventListener('click', spinAgain);

  window.addEventListener('resize', () => {
    initCanvas();
    drawWheel();
  });
}

window.addEventListener('load', init);
