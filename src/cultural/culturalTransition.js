import gsap from 'gsap';

export function coverCultural(overlay, shell, onCovered, trigger) {
  const start = trigger?.isConnected && trigger.getBoundingClientRect();
  const record = overlay.querySelector('.lp-transition');
  gsap.set(overlay, { visibility: 'visible' });
  const x = start ? start.left + start.width / 2 - innerWidth / 2 : 0;
  const y = start ? start.top + start.height / 2 - innerHeight / 2 : 0;
  return gsap
    .timeline({ onComplete: onCovered })
    .fromTo(
      record,
      {
        opacity: 1,
        xPercent: -50,
        yPercent: -50,
        x,
        y,
        scale: 0,
        rotation: -150,
      },
      {
        scale: 1.46,
        x: 0,
        y: 0,
        rotation: -12,
        duration: 0.59,
        ease: 'power2.inOut',
      },
    );
}

export function revealCultural(overlay, onRevealed) {
  const pocket = overlay.previousElementSibling.querySelector('.lp-vinyl');
  const destination = pocket?.getBoundingClientRect();
  const record = overlay.querySelector('.lp-transition');
  const scale = destination ? pocket.offsetWidth / record.offsetWidth : 0;
  return gsap
    .timeline({ onComplete: onRevealed })
    .to(record, {
      x: destination
        ? destination.left + destination.width / 2 - innerWidth / 2
        : 0,
      y: destination
        ? destination.top + destination.height / 2 - innerHeight / 2
        : 0,
      scale,
      rotation: 354,
      duration: 0.69,
      ease: 'power3.inOut',
    })
    .to(record, { opacity: 0, duration: 0.13 }, 0.56);
}
