import { events } from '../data/events.js';

export const stations = [
  'cricket',
  'football',
  'basketball',
  'volleyball',
  'badminton',
  'table-tennis',
  'kabaddi',
  'chess',
  'carroms',
].map((id) => events.find((event) => event.id === id));
