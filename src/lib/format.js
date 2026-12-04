/** Formatting follows EYD V and the Pedoman Bahasa: Rp35.000, "sampai" for ranges. */
export const rupiah = (n) => 'Rp' + Math.round(n).toLocaleString('id-ID').replace(/,/g, '.');

export const priceRange = ([min, max]) => `${rupiah(min)} sampai ${rupiah(max)}`;

const MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export const longDate = (iso) => {
  const d = new Date(iso + 'T00:00:00');
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

/** Case- and accent-insensitive normalisation for search. */
export const normalize = (s) =>
  String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();

/** ISO week number, used for "Pilihan Editor Minggu Ini". */
export const isoWeek = (date = new Date()) => {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
};
