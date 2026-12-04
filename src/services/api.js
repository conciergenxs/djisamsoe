/**
 * Data access layer.
 * Every page reads through these async functions, never from /data directly.
 * Today they resolve mock data with a short simulated latency so loading
 * states are exercised. To integrate a backend, replace the bodies with
 * fetch() calls that return the same shapes.
 */
import { RESTAURANTS, CITIES, CUISINES, PRICE_BANDS } from '../data/restaurants.js';
import { STORIES, PILLARS } from '../data/stories.js';
import { COVER } from '../data/home.js';
import { levelById } from '../data/standards.js';
import { normalize } from '../lib/format.js';

const LATENCY = 180;
const delay = (v, ms = LATENCY) => new Promise((res) => setTimeout(() => res(structuredClone(v)), ms));

/* ---- Restaurants -------------------------------------------------------- */

const haystack = (r) =>
  normalize([r.name, r.city, r.area, r.cuisine, r.signature, r.order, ...r.menu.map((m) => m.name)].join(' '));

/**
 * @param {object} q
 * @param {string} [q.text]      free text: name, area, city, dish
 * @param {string} [q.city]
 * @param {string} [q.area]
 * @param {string} [q.cuisine]
 * @param {string} [q.price]     PRICE_BANDS id
 * @param {string} [q.occasion]  keluarga | berdua | sendiri
 */
export const searchRestaurants = async (q = {}) => {
  const terms = normalize(q.text || '').split(' ').filter(Boolean);
  const band = PRICE_BANDS.find((b) => b.id === q.price);
  const results = RESTAURANTS.filter((r) => {
    if (q.city && r.city !== q.city) return false;
    if (q.area && r.area !== q.area) return false;
    if (q.cuisine && r.cuisine !== q.cuisine) return false;
    if (band && !band.test(r.price)) return false;
    if (q.occasion && !r.occasions[q.occasion]) return false;
    if (terms.length) {
      const h = haystack(r);
      if (!terms.every((t) => h.includes(t))) return false;
    }
    return true;
  });
  const stars = (r) => levelById(r.level)?.stars || 0;
  const SORTS = {
    'harga-terendah': (a, b) => a.price[0] - b.price[0] || a.price[1] - b.price[1],
    'harga-tertinggi': (a, b) => b.price[1] - a.price[1] || b.price[0] - a.price[0],
    'bintang-tertinggi': (a, b) => stars(b) - stars(a),
    'bintang-terendah': (a, b) => stars(a) - stars(b),
  };
  if (SORTS[q.sort]) results.sort(SORTS[q.sort]); // stable: ties keep the guide's own order
  return delay(results, terms.length ? LATENCY + 80 : LATENCY);
};

export const getRestaurant = async (slug) => delay(RESTAURANTS.find((r) => r.slug === slug) || null);

export const getRestaurantsBySlugs = async (slugs) =>
  delay(slugs.map((s) => RESTAURANTS.find((r) => r.slug === s)).filter(Boolean), 0);

export const getEditorsPick = async () => delay(RESTAURANTS.find((r) => r.featured) || RESTAURANTS[0], 0);

/** Homepage cover slides: [{ restaurant, image, alt, position, mobilePosition, pick }]. */
export const getCoverSlides = async () =>
  delay(
    COVER.map((c, i) => ({ ...c, pick: i === 0, restaurant: RESTAURANTS.find((r) => r.slug === c.slug) })).filter((c) => c.restaurant),
    0
  );

export const getFilterOptions = async () => {
  const areasByCity = {};
  RESTAURANTS.forEach((r) => { (areasByCity[r.city] ||= new Set()).add(r.area); });
  return delay({
    cities: CITIES,
    cuisines: CUISINES,
    prices: PRICE_BANDS.map(({ id, label }) => ({ id, label })),
    areasByCity: Object.fromEntries(Object.entries(areasByCity).map(([c, s]) => [c, [...s].sort()])),
    allAreas: [...new Set(RESTAURANTS.map((r) => r.area))].sort((a, b) => a.localeCompare(b, 'id')),
  }, 0);
};

export const countByOccasion = () =>
  RESTAURANTS.reduce((acc, r) => {
    Object.keys(r.occasions).forEach((o) => { acc[o] = (acc[o] || 0) + 1; });
    return acc;
  }, {});

/* ---- Stories ------------------------------------------------------------ */

const byDateDesc = (a, b) => b.date.localeCompare(a.date);

export const getStories = async ({ pillar } = {}) =>
  delay(STORIES.filter((s) => !pillar || s.pillar === pillar).sort(byDateDesc));

export const getStory = async (slug) => delay(STORIES.find((s) => s.slug === slug) || null);

export const getPillars = async () => delay(PILLARS, 0);

export const getStoriesForRestaurant = async (slug) =>
  delay(STORIES.filter((s) => s.restaurants.includes(slug)).sort(byDateDesc), 0);
