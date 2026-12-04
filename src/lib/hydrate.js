import { settleImages } from './image.js';
import { initReveals } from './motion.js';

/** Call after inserting HTML outside a full page render (filters, drawers). */
export const hydrate = (root) => {
  settleImages(root);
  initReveals(root);
};
