/**
 * confetti.js — The Celebration Department
 *
 * Handles the critical business logic of shooting colorful rectangles
 * across the screen when someone gets assigned a fake excuse for
 * not going to work.
 *
 * Uses real physics (gravity, friction, rotation) to simulate confetti,
 * which is arguably the most sophisticated thing in this entire codebase.
 * The excuse generator? String concatenation. The confetti? Actual physics.
 * Priorities.
 */

const CONFETTI_COLORS = [
  '#ff2d95', '#00e5ff', '#ffe600', '#39ff14',
  '#ff6b35', '#a855f7', '#ffd166', '#e040fb',
];

const PARTICLE_COUNT = 120;

/**
 * Fires confetti across the screen. Because you deserve to celebrate
 * the excuse "My dog ate my laptop and I'm waiting for it to pass."
 *
 * @param {HTMLCanvasElement} canvas - The confetti canvas element
 */
export function fireConfetti(canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * 200,
      y: canvas.height * 0.4,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 18 - 4,
      w: Math.random() * 10 + 5,
      h: Math.random() * 6 + 3,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.3,
      gravity: 0.35 + Math.random() * 0.15,
      life: 1,
    });
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    for (const p of particles) {
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.vx *= 0.99;

      if (p.y > canvas.height + 50) {
        p.life = 0;
      }

      if (p.life <= 0) continue;
      alive = true;

      const alpha = p.y > canvas.height - 100
        ? Math.max(0, (canvas.height + 50 - p.y) / 150)
        : 1;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }

    if (alive) {
      requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  animateConfetti();
}
