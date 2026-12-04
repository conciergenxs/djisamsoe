/**
 * Homepage cover carousel.
 * The first slide is always "Pilihan Editor Minggu Ini" (the structure doc's
 * single featured restaurant); the rest are other places in the selection.
 * `image` overrides the restaurant's default hero when the cover needs a
 * different crop or mood. `lines` sets where the name breaks onto two lines;
 * the first word of line one gets the gold italic emphasis.
 * ILLUSTRATIVE PLACEHOLDER DATA.
 */
export const COVER = [
  // `vignette` (0 to 1): how much the photo is darkened behind the text.
  // Bright photos need more; the effect stays at the edges and behind the copy.
  { slug: 'sate-arang-pak-rebo', lines: ['Sate Arang', 'Pak Rebo'], image: 'banner1', alt: 'Sate dengan irisan bawang di atas daun pisang, di piring tanah liat gelap', position: '62% 50%', mobilePosition: '72% 50%', vignette: 0.3 },
  { slug: 'rumah-makan-bundo-saayun', lines: ['Rumah Makan', 'Bundo Saayun'], image: 'banner2', alt: 'Nasi putih, rendang, daun singkong, dan sambal di meja kayu, dengan gulai dan lauk di sekitarnya', position: '58% 55%', mobilePosition: '58% 50%', vignette: 0.75 },
  { slug: 'soto-kuali-mbok-darmi', lines: ['Soto Kuali', 'Mbok Darmi'], image: 'banner3', alt: 'Semangkuk soto ayam dengan telur di meja stainless, ditemani kerupuk, sambal, jeruk nipis, dan es teh', position: '60% 58%', mobilePosition: '60% 55%', vignette: 0.9 },
];
