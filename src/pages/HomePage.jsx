import { useLayoutEffect, useRef } from 'react';
import { useIntroActive } from '../intro/IntroController';
import { usePageTransition } from '../transitions/PageTransitionProvider';
import { mountFestival } from '../festival/mount';

export default function HomePage({ section }) {
  const host = useRef(null);
  const opening = useRef(useIntroActive());
  const transition = usePageTransition();
  const current = useRef(transition);
  current.current = transition;
  useLayoutEffect(() => {
    // Isolate the poster, gallery and sponsor styles from category choreography.
    const root =
      host.current.shadowRoot || host.current.attachShadow({ mode: 'open' });
    return mountFestival(
      root,
      opening.current,
      (key) => {
        const { go, busyRef } = current.current;
        if (!busyRef.current)
          go('/' + key, root.querySelector('[data-key=' + key + ']'));
      },
      section,
    );
  }, [section]);
  return (
    <main>
      <h1 className="sr-only" tabIndex={-1}>
        UDHBHAV 2K27 — Desi Renaissance
      </h1>
      <div ref={host} />
    </main>
  );
}
