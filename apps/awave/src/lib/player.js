import { findItem } from '../data/awave.js';
import { songInfo, forget } from './deezer.js';

/**
 * Listening state, shared by every play button and the player bar.
 * - A playlist plays for real: each song is its 30-second clip from Deezer,
 *   one after another. state.track is the song, state.pos the time in its clip.
 * - Episodes have no audio yet: they advance a clock, and the video player
 *   follows it. state.pos is the time in the episode.
 * - The last item and its position are kept in localStorage, so the landing
 *   page can offer "Continue Listening" on the next visit.
 */

const KEY = 'awave:last';
const CLIP = 30;
// A moment of silence. Safari only starts sound from a tap; playing this on
// the first tap unlocks the element for the clips that load after it.
const SILENT = 'data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';

const listeners = new Set();
const state = { item: null, track: 0, pos: 0, len: 0, playing: false, loading: false, cover: null, link: null };
let timer = null;

const audio = new Audio();
audio.preload = 'auto';
let loaded = '';   // "itemId:track" whose clip is in the element, '' while switching
let req = 0;       // the latest clip lookup; older answers are dropped
let startAt = 0;   // where to start a clip once it has loaded
let retried = '';
let unlocked = false;

const isList = (item) => Boolean(item?.tracks);
const lenOf = (item) => (isList(item) ? CLIP : item.duration);

const read = () => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null');
    const item = v && findItem(v.id);
    if (!item) return null;
    const track = isList(item) ? Math.max(0, Math.min(v.track || 0, item.tracks.length - 1)) : 0;
    return { item, track, pos: Math.min(v.pos || 0, lenOf(item)) };
  } catch { return null; }
};

const save = () => {
  if (!state.item) return;
  try { localStorage.setItem(KEY, JSON.stringify({ id: state.item.id, track: state.track, pos: Math.floor(state.pos), at: Date.now() })); } catch { /* storage off */ }
};

const emit = () => listeners.forEach((fn) => fn(state));

/* Episodes: the clock. */
const tick = () => {
  state.pos += 1;
  if (state.pos >= state.item.duration) { state.pos = state.item.duration; pause(); }
  if (Math.floor(state.pos) % 5 === 0) save();
  emit();
};
const run = () => { clearInterval(timer); timer = setInterval(tick, 1000); };

/* Playlists: the audio element. */
const unlock = () => {
  if (unlocked) return;
  unlocked = true;
  audio.src = SILENT;
  audio.play().catch(() => {});
};

const stopAudio = () => {
  req++;
  loaded = '';
  audio.pause();
  state.loading = false;
};

const startAudio = () => {
  audio.play().catch((err) => {
    if (err.name === 'AbortError') return; // a newer clip took its place
    state.playing = false;
    state.loading = false;
    emit();
  });
};

const describe = () => {
  if (!('mediaSession' in navigator) || !isList(state.item)) return;
  const tr = state.item.tracks[state.track];
  navigator.mediaSession.metadata = new MediaMetadata({
    title: tr.title, artist: tr.artist, album: state.item.title,
    artwork: state.cover ? [{ src: state.cover, sizes: '250x250', type: 'image/jpeg' }] : [],
  });
};

const afterSong = (i) => {
  if (i < state.item.tracks.length - 1) loadTrack(i + 1);
  else { state.pos = state.len; pause(); }
};

async function loadTrack(i, at = 0) {
  const { item } = state;
  const key = `${item.id}:${i}`;
  Object.assign(state, { track: i, pos: at });
  if (key === loaded) {
    if (Math.abs(audio.currentTime - at) > 0.5) audio.currentTime = at;
    if (state.playing) startAudio();
    emit();
    return;
  }
  const r = ++req;
  loaded = '';
  audio.pause();
  Object.assign(state, { len: CLIP, loading: state.playing, cover: null, link: null });
  describe();
  emit();
  const info = await songInfo(item.tracks[i].dz);
  if (r !== req) return;
  if (!info) { state.loading = false; afterSong(i); return; }
  Object.assign(state, { cover: info.cover, link: info.link });
  loaded = key;
  startAt = at;
  audio.src = info.preview;
  if (state.playing) startAudio();
  describe();
  emit();
  const next = item.tracks[i + 1];
  if (next) songInfo(next.dz);
}

audio.addEventListener('loadedmetadata', () => {
  if (!loaded) return;
  if (startAt) { audio.currentTime = Math.min(startAt, audio.duration - 1); startAt = 0; }
  state.len = audio.duration || CLIP;
  emit();
});
audio.addEventListener('timeupdate', () => {
  if (!loaded || audio.seeking) return;
  state.pos = audio.currentTime;
  if (Math.floor(state.pos) % 5 === 0) save();
  emit();
});
audio.addEventListener('waiting', () => { if (loaded && state.playing) { state.loading = true; emit(); } });
audio.addEventListener('playing', () => { if (loaded) { state.loading = false; emit(); } });
audio.addEventListener('ended', () => { if (loaded) afterSong(state.track); });
// Paused from outside the page (headphones out, the system's media keys).
audio.addEventListener('pause', () => {
  if (!loaded || !state.playing || audio.ended) return;
  state.playing = false;
  save(); emit();
});
// A clip's link expires: fetch a fresh one once, then move on to the next song.
audio.addEventListener('error', () => {
  if (!loaded) return;
  const key = loaded;
  loaded = '';
  if (retried !== key) {
    retried = key;
    forget(state.item.tracks[state.track].dz);
    loadTrack(state.track, state.pos);
  } else afterSong(state.track);
});

export const subscribe = (fn) => { listeners.add(fn); fn(state); return () => listeners.delete(fn); };
export const getState = () => state;

/** The item to offer in "Continue Listening", or null if nothing was played. */
export const lastPlayed = () => {
  if (state.item) return { item: state.item, track: state.track, pos: state.pos };
  const v = read();
  return v && (isList(v.item) || v.pos < v.item.duration - 5) ? v : null;
};

/** Start an item. A playlist can start at a given song. */
export const play = (id, { track = null, resume = false } = {}) => {
  const item = findItem(id);
  if (!item) return;
  const same = state.item?.id === id;
  let tr = 0;
  let pos = 0;
  if (track != null && isList(item)) {
    tr = Math.max(0, Math.min(track, item.tracks.length - 1));
    if (same && tr === state.track) pos = state.pos;
  } else if (same || resume) {
    const v = same ? state : read();
    if (v?.item.id === id) { tr = v.track || 0; pos = v.pos || 0; }
  }
  // Played to the end: start over.
  if (isList(item) ? pos >= (same ? state.len : CLIP) - 0.5 && (track != null || tr === item.tracks.length - 1) : pos >= item.duration) {
    if (track == null) tr = 0;
    pos = 0;
  }
  clearInterval(timer);
  Object.assign(state, { item, track: tr, pos, playing: true });
  if (isList(item)) {
    unlock();
    if (!same) state.len = CLIP;
    loadTrack(tr, pos);
  } else {
    stopAudio();
    state.len = item.duration;
    run();
    emit();
  }
  save();
};

export const pause = () => {
  state.playing = false;
  state.loading = false;
  clearInterval(timer);
  audio.pause();
  save(); emit();
};

/** Play or pause. A song button pauses only its own song. */
export const toggle = (id, opts) => {
  const same = state.item?.id === id && state.playing;
  if (same && (opts?.track == null || opts.track === state.track)) pause();
  else play(id, opts);
};

export const seek = (pos) => {
  if (!state.item) return;
  state.pos = Math.max(0, Math.min(pos, state.len || lenOf(state.item)));
  if (isList(state.item)) {
    if (loaded && audio.readyState > 0) audio.currentTime = state.pos;
    else startAt = state.pos;
  }
  save(); emit();
};

/** Next or previous song (dir = 1 or -1); episodes jump 15 s. */
export const skip = (dir) => {
  const { item, pos, track } = state;
  if (!item) return;
  if (!isList(item)) { seek(pos + dir * 15); return; }
  // Back restarts the song first, like any player; pressed again, it goes back a song.
  if (dir < 0 && pos > 3) { seek(0); return; }
  loadTrack(Math.max(0, Math.min(item.tracks.length - 1, track + dir)));
  save();
};

if ('mediaSession' in navigator) {
  const on = (a, fn) => { try { navigator.mediaSession.setActionHandler(a, fn); } catch { /* not supported */ } };
  on('play', () => state.item && play(state.item.id));
  on('pause', pause);
  on('nexttrack', () => skip(1));
  on('previoustrack', () => skip(-1));
}

document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
window.addEventListener('pagehide', save);
