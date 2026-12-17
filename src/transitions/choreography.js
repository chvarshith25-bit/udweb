import { coverSports, revealSports } from '../sports/sportsTransition.js';
import { coverCultural, revealCultural } from '../cultural/culturalTransition.js';
import gsap from 'gsap';

export function themeFor(path) {
  return path === '/sports'
    ? 'sports'
    : path === '/cultural'
      ? 'cultural'
      : 'festival';
}

export function coverPage(overlay, shell, theme, trigger, onCovered) {
  if (theme === 'sports')
    return coverSports(overlay, shell, onCovered, trigger);
  if (theme === 'cultural')
    return coverCultural(overlay, shell, onCovered, trigger);
  gsap.set(overlay, { visibility: 'visible' });
  return gsap
    .timeline({ onComplete: onCovered })
    .fromTo(
      overlay.querySelectorAll('.paper-return i'),
      { yPercent: 110 },
      { yPercent: 0, duration: 0.37, stagger: 0.065, ease: 'power3.inOut' },
    )
    .fromTo(
      overlay.querySelector('.festival-stamp'),
      { scale: 1.45, rotation: 2, opacity: 0 },
      { scale: 1, rotation: 8, opacity: 1, duration: 0.26, ease: 'back.out(1.6)' },
      0.3,
    );
}
export function revealPage(overlay, theme, onRevealed) {
  if (theme === 'sports') return revealSports(overlay, onRevealed);
  if (theme === 'cultural') return revealCultural(overlay, onRevealed);
  return gsap
    .timeline({ onComplete: onRevealed })
    .to(overlay.querySelectorAll('.paper-return i'), {
      yPercent: -110,
      duration: 0.36,
      stagger: -0.05,
      delay: 0.12,
      ease: 'power3.inOut',
    });
}
