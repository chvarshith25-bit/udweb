import { categories, events } from '../data/events';

const entrances = {
  sports: { venue: 'The arena', invitation: 'Bring your game.', accent: '#d7f34d' },
  cultural: { venue: 'The main stage', invitation: 'Own the spotlight.', accent: '#dbad91' },
};

export const arenaZones = categories.map(category => ({
  ...category,
  ...entrances[category.id],
  eventNames: events.filter(event => event.category === category.id).slice(0, 3).map(event => event.title),
}));

export const arenaEventCount = events.length;
