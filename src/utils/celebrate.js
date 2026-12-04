import confetti from 'canvas-confetti'

export function celebrate() {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.75 },
    colors: ['#b9cba8', '#f3f1eb', '#8fb0d9', '#e8b27a'],
    disableForReducedMotion: true,
  })
}