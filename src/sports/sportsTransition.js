import gsap from 'gsap';

export function coverSports(overlay, shell, onCovered, trigger) {
  const pieces = overlay.querySelectorAll('.fm-piece');
  const w = innerWidth,
    h = innerHeight;
  // History navigation can enter without a ticket on screen.
  const ticket =
    trigger?.isConnected && trigger.matches('[data-key="sports"]')
      ? trigger.getBoundingClientRect()
      : {};
  const width = ticket.width || Math.min(w * 0.4, 320);
  const height = ticket.height || width * 0.48;
  const left = ticket.left ?? (w - width) / 2;
  const top = ticket.top ?? (h - height) / 2;
  gsap.set(overlay, { visibility: 'visible' });
  gsap.set(pieces, {
    left,
    top,
    width,
    height,
    x: 0,
    y: 0,
    scale: 1,
    rotation: -1,
  });
  return gsap
    .timeline({ onComplete: onCovered })
    .fromTo(
      overlay.querySelector('.fm-backdrop'),
      { opacity: 0 },
      { opacity: 1, duration: 0.28 },
      0,
    )
    .to(
      pieces,
      {
        x: (w - width) / 2 - left,
        y: (h - height) / 2 - top,
        scale: Math.min((0.87 * w) / width, (1.25 * h) / height),
        rotation: -5,
        duration: 0.46,
        ease: 'power3.out',
      },
      0,
    );
}

export function revealSports(overlay, onRevealed) {
  return gsap
    .timeline({ onComplete: onRevealed })
    .to(
      overlay.querySelector('.fm-backdrop'),
      { opacity: 0, duration: 0.32 },
      0,
    )
    .to(
      overlay.querySelectorAll('.fm-piece'),
      {
        y: (i) => (i ? '+=' : '-=') + innerHeight * 1.55,
        scale: 3,
        rotation: (i) => (i ? -14 : 15),
        duration: 0.56,
        ease: 'power3.out',
      },
      0,
    );
}
