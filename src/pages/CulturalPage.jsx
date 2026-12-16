import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ListMusic,
  X,
} from 'lucide-react';
import { TransitionLink } from '../transitions/PageTransitionProvider';
import { culturalDistricts, posterDesigns } from '../cultural/acts';
import { Record } from '../cultural/CulturalTransition.jsx';
import { Sleeve } from '../cultural/Sleeve';
import '../cultural/records.css';

const tracks = culturalDistricts.flatMap((d) =>
  d.events.map((event) => ({
    event,
    art: posterDesigns[event.id].art,
    category: event.subgroup === 'Gaming & strategy' ? event.subgroup : d.short,
  })),
);
const num = (i) => String(i + 1).padStart(2, '0');

export default function CulturalPage() {
  const [index, setIndex] = useState(0);
  const { event, art, category } = tracks[index];
  const strip = useRef(null),
    dialog = useRef(null),
    list = useRef(null),
    start = useRef(null);
  const select = (i) => setIndex((i + tracks.length) % tracks.length);
  const step = (delta) =>
    setIndex((i) => (i + delta + tracks.length) % tracks.length);
  useEffect(() => {
    const item = strip.current.children[index];
    strip.current.scrollTo({
      left:
        item.offsetLeft + (item.offsetWidth - strip.current.clientWidth) / 2,
      behavior: matchMedia('(prefers-reduced-motion:reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  }, [index]);
  useEffect(() => {
    function key(e) {
      if (
        dialog.current.open ||
        list.current.open ||
        e.altKey ||
        e.metaKey ||
        e.ctrlKey
      )
        return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        step(e.key === 'ArrowRight' ? 1 : -1);
      }
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  const title = event.title.replace(/ (Competition|Tournament)$/, '');
  const split = title.indexOf(' ');
  const fullName = title !== event.title;
  const open = () => dialog.current.showModal();
  const time = [event.startTime, event.endTime].filter(Boolean).join(' – ');
  return (
    <main className="records">
      <header className="lp-nav">
        <TransitionLink to="/">
          <ArrowLeft />{' '}
          <span>
            Festival <em>Home</em>
          </span>
        </TransitionLink>
        <div className="lp-brand">
          <b lang="te">పాట</b> Records
        </div>
        <img src="/festival/vjit.webp" alt="VJIT" />
      </header>
      <div className="lp-stage">
        <button
          className="lp-pocket"
          aria-label={`Open ${event.title} details`}
          key={event.id}
          onClick={(e) => {
            if (e.detail === 0) open();
          }}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            start.current = e.clientX;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerUp={(e) => {
            if (e.button !== 0 || start.current === null) return;
            const dx = e.clientX - start.current;
            start.current = null;
            if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            else if (Math.abs(dx) < 8) open();
          }}
        >
          <div className="lp-vinyl">
            <Record number={num(index)} />
          </div>
          <div className="lp-jacket">
            <Sleeve event={event} art={art} number={num(index)} />
          </div>
        </button>
        <div className="lp-copy">
          <div className="lp-track">
            Cultural <i /> {num(index)} / {tracks.length} <i /> {category}
          </div>
          <h1 tabIndex={-1} aria-live="polite" aria-label={event.title}>
            <span
              key={index}
              style={{
                '--letters': Math.max(...title.split(' ').map((s) => s.length)),
              }}
            >
              {split < 0 ? (
                title
              ) : (
                <>
                  {title.slice(0, split)}
                  <br /> {title.slice(split + 1)}
                </>
              )}
              {fullName && <small>{event.title.slice(title.length)}</small>}
            </span>
          </h1>
          <button className="lp-ticket" onClick={open}>
            Event details <ArrowUpRight />
            <i />
          </button>
        </div>
      </div>
      <section className="lp-bin" aria-label="Cultural records">
        <div className="lp-divider">
          <button onClick={() => list.current.showModal()}>
            <ListMusic size={18} /> All events
          </button>
          <i />
          <span>Choose a record</span>
        </div>
        <div className="lp-browse">
          <button aria-label="Previous record" onClick={() => step(-1)}>
            <ArrowLeft />
          </button>
          <div className="lp-stack" ref={strip}>
            {tracks.map((t, i) => (
              <button
                key={t.event.id}
                aria-label={t.event.title}
                title={t.event.title}
                aria-current={i === index}
                onClick={() => select(i)}
              >
                <Sleeve {...t} number={num(i)} />
              </button>
            ))}
          </div>
          <button aria-label="Next record" onClick={() => step(1)}>
            <ArrowRight />
          </button>
        </div>
      </section>
      <dialog ref={list} aria-label="All cultural events">
        <button
          className="lp-close"
          onClick={() => list.current.close()}
          aria-label="Close"
        >
          <X />
        </button>
        <h2>All events</h2>
        {tracks.map((t, i) => (
          <button
            className="lp-row"
            key={t.event.id}
            aria-current={i === index}
            onClick={() => {
              select(i);
              list.current.close();
            }}
          >
            <span>{num(i)}</span>
            {t.event.title}
            <ArrowUpRight size={16} />
          </button>
        ))}
      </dialog>
      <dialog ref={dialog} aria-labelledby="lp-title">
        <button
          className="lp-close"
          onClick={() => dialog.current.close()}
          aria-label="Close"
        >
          <X />
        </button>
        <b>VJIT • CULTURAL / {num(index)}</b>
        <h2 id="lp-title">{event.title}</h2>
        <p>{event.description}</p>
        <hr />
        {event.registrationWhatsapp ? (
          <a href={event.registrationWhatsapp}>Register on WhatsApp ↗</a>
        ) : (
          <b>REGISTRATION OPENS SOON</b>
        )}
        <p>
          {[
            time,
            event.venue,
            ...event.coordinators.map((c) =>
              [c.name, c.phone].filter(Boolean).join(' '),
            ),
            event.contactPhone,
            event.contactEmail,
          ]
            .filter(Boolean)
            .join(' • ') ||
            'Time, venue and coordinator details will be announced here.'}
        </p>
      </dialog>
    </main>
  );
}
