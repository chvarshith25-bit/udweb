import { createContext, useContext, useLayoutEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { markIntro, shouldPlayIntro } from './introSession';

const IntroContext = createContext(false);
export function useIntroActive() { return useContext(IntroContext); }

export default function IntroController({ children }) {
  const location = useLocation();
  const [opening, setOpening] = useState(() => shouldPlayIntro(location.pathname));
  useLayoutEffect(() => {
    markIntro();
    if (location.pathname !== '/') setOpening(false);
  }, [location.pathname]);
  return <IntroContext.Provider value={opening}>{children}</IntroContext.Provider>;
}
