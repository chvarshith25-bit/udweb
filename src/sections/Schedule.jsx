import { ArrowUpRight } from 'lucide-react';
import { festival } from '../data/events';
import { TransitionLink } from '../transitions/PageTransitionProvider';

export default function Schedule() {
  return <section id="schedule" className="schedule-section section-pad">
    <span className="eyebrow">02 / FESTIVAL SCHEDULE</span>
    <div className="section-heading" data-reveal>
      <h2>Two days.<br/><span>Make them yours.</span></h2>
      <p>Sports and Cultural events run on both days. Individual event times and venues will be announced here.</p>
    </div>
    <div className="schedule-grid">
      {festival.days.map(({ day, categories }) => <section className="festival-day" key={day}>
        <h3>Day {day}</h3>
        {categories.map(({ id, label }) => <TransitionLink key={id} to={'/' + id}>
          {label}<ArrowUpRight aria-hidden="true"/>
        </TransitionLink>)}
      </section>)}
    </div>
  </section>;
}
