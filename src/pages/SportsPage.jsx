import { useLayoutEffect, useRef } from 'react';
import { usePageTransition } from '../transitions/PageTransitionProvider';
import { mountRadio } from '../sports/radio';

export default function SportsPage() {
  const host = useRef(null);
  const transition = usePageTransition();
  const current = useRef(transition);
  current.current = transition;

  useLayoutEffect(() => {
    const root =
      host.current.shadowRoot || host.current.attachShadow({ mode: 'open' });
    return mountRadio(root, (button) => {
      const { go, busyRef } = current.current;
      if (!busyRef.current) go('/', button);
    });
  }, []);

  return (
    <main>
      <h1 className="sr-only" tabIndex={-1}>
        <span lang="te">ఆట</span> FM — Sports
      </h1>
      <div ref={host} />
    </main>
  );
}
