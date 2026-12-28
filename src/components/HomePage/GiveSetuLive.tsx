import { useEffect, useRef, useState } from 'react';
import '@/styles/givesetu-live.css';

/**
 * "GiveSetu is live", said three ways on this site (Sujeet, 29 Dec 2026):
 *   GiveSetuHero    the first hero slide, with the launch film playing
 *   GiveSetuLive    the band between the NGO websites and the Meta/Birla banner
 *   GiveSetuNavLink the highlighted menu item where WhatsApp used to be
 * All three go to givesetu.com.
 */
const IMG = import.meta.env.DEV ? '/_team' : 'https://pub-8d8c06eb82144fca803dab6ccecd7b41.r2.dev/Images/Team2026';
const FILM = import.meta.env.DEV
  ? 'https://pub-3e766863ae204cea86115e1b519050cd.r2.dev/film/givesetu-film-1080p-7100c234.mp4'
  : 'https://pub-3e766863ae204cea86115e1b519050cd.r2.dev/film/givesetu-live-720p.mp4';
export const GIVESETU_URL = 'https://givesetu.com';

const Arrow = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7 17L17 7M17 7H9M17 7v8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const GiveSetuNavLink = ({ compact = false, block = false, onClick }: { compact?: boolean; block?: boolean; onClick?: () => void }) => (
  <a href={GIVESETU_URL} target="_blank" rel="noopener" onClick={onClick}
     className={`gsl-nav${compact ? ' is-compact' : ''}${block ? ' is-block' : ''}`}>
    <i aria-hidden="true" />{compact ? 'GiveSetu live' : 'GiveSetu is live'}
  </a>
);

/** Muted and looping until someone asks for the sound; then from the top, once. */
export const GiveSetuFilm = ({ onSound }: { onSound?: (on: boolean) => void }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);

  // The film is fetched only after the page itself has loaded, and never for a
  // visitor who asked for less motion or less data. They keep the poster.
  useEffect(() => {
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = () => setSrc(FILM);
    if (document.readyState === 'complete') { const t = setTimeout(start, 600); return () => clearTimeout(t); }
    window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    v.muted = !sound;
    v.play().catch(() => {});
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, [src, sound]);

  const toggle = () => {
    const on = !sound;
    const v = ref.current;
    if (!src) setSrc(FILM);
    if (v) { v.muted = !on; if (on) v.currentTime = 0; }
    setSound(on);
    onSound?.(on);
  };

  return (
    <div className="gsl-film">
      <img src={`${IMG}/givesetu-live-poster.webp`} alt="GiveSetu is live" width={1280} height={720} fetchPriority="high" decoding="async" />
      <video ref={ref} src={src} muted loop playsInline preload="none" aria-label="The GiveSetu launch film"
             className={playing ? 'on' : ''} onPlaying={() => setPlaying(true)} />
      <button type="button" className="gsl-sound" onClick={toggle} aria-pressed={sound}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5 6 9H3v6h3l5 4z" />
          {sound ? <path d="M15.5 9a4.5 4.5 0 0 1 0 6M18.5 6a9 9 0 0 1 0 12" /> : <path d="M16 9.5l5 5M21 9.5l-5 5" />}
        </svg>
        {sound ? 'Mute' : 'Play with sound'}
      </button>
    </div>
  );
};

export const GiveSetuHero = ({ onSound }: { onSound?: (on: boolean) => void }) => (
  <div className="gsl-hero">
    <div className="gsl-copy">
      <p className="gsl-live"><i aria-hidden="true" />Now live</p>
      <h1>GiveSetu <em>is live.</em></h1>
      <p className="gsl-lede">
        We have built 550+ NGO websites. Now the whole NGO office runs in one place:
        donations, 80G receipts, Form 10BD, WhatsApp, donors and your website.
      </p>
      <div className="gsl-row">
        <a className="gsl-btn" href={GIVESETU_URL} target="_blank" rel="noopener">Open givesetu.com <Arrow /></a>
        <span>0% taken from donations</span>
      </div>
    </div>
    <GiveSetuFilm onSound={onSound} />
  </div>
);

export default function GiveSetuLive() {
  return (
    <section className="gsl-band" aria-labelledby="gsl-h">
      <div className="gsl-in">
        <a className="gsl-photo" href={GIVESETU_URL} target="_blank" rel="noopener" aria-label="Open givesetu.com">
          <img src={`${IMG}/givesetu-release-800.webp`} alt="Two hands making a heart inside the GiveSetu launch frame" loading="lazy" decoding="async" />
        </a>
        <div className="gsl-copy">
          <p className="gsl-live"><i aria-hidden="true" />Built by Govindani Infotech</p>
          <h2 id="gsl-h">GiveSetu <em>is live.</em></h2>
          <p className="gsl-lede">
            The websites above were built one at a time. GiveSetu gives every NGO the full system
            behind them, from one login.
          </p>
          <ul>
            <li><b>0% commission.</b> Donations settle in the NGO&rsquo;s own account.</li>
            <li><b>80G receipt at once,</b> on WhatsApp and email.</li>
            <li><b>10BD and 10BE,</b> with every gift already logged.</li>
            <li><b>Website, donors and members</b> in the same place.</li>
          </ul>
          <div className="gsl-row">
            <a className="gsl-btn" href={GIVESETU_URL} target="_blank" rel="noopener">See GiveSetu <Arrow /></a>
            <a className="gsl-link" href={`${GIVESETU_URL}/contact`} target="_blank" rel="noopener">Talk to the team</a>
          </div>
        </div>
      </div>
    </section>
  );
}
