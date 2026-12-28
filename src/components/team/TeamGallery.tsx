// Team photos from the third-anniversary celebration. Files live on R2 (never in the repo).
export const TEAM_IMG = import.meta.env.DEV
  ? "/_team"
  : "https://pub-8d8c06eb82144fca803dab6ccecd7b41.r2.dev/Images/Team2026";

export function TeamGroupPhoto() {
  return (
    <img
      src={`${TEAM_IMG}/team-office.webp`}
      srcSet={`${TEAM_IMG}/team-office-800.webp 800w, ${TEAM_IMG}/team-office.webp 1600w`}
      sizes="(max-width: 860px) 94vw, 1200px"
      alt="The Govindani Infotech team at the Pune office"
      width={1600}
      height={863}
      loading="lazy"
      decoding="async"
      style={{ display: "block", width: "100%", height: "auto" }}
    />
  );
}

const PHOTOS = [
  { f: "team-night", w: 1600, h: 1330, wide: true, alt: "The team celebrating together with a certificate" },
  { f: "award-1", w: 900, h: 1125, alt: "A team member receiving a certificate of recognition" },
  { f: "award-2", w: 900, h: 1125, alt: "A certificate of recognition being presented" },
  { f: "award-3", w: 900, h: 1125, alt: "Two team members with a certificate of recognition" },
  { f: "givesetu-release", w: 1600, h: 760, wide: true, alt: "The GiveSetu release night, a heart made with two hands inside the photo frame" },
  { f: "team-selfie", w: 900, h: 672, alt: "A team selfie at the office" },
];

export default function TeamGallery() {
  return (
    <>
      <style>{`
        .tgal { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px; margin-bottom: 48px }
        .tgal figure { margin: 0; border-radius: 18px; overflow: hidden; border: 1px solid rgba(212,175,55,.28); background: #0d0c09; height: clamp(220px, 24vw, 330px) }
        .tgal figure.w { grid-column: span 2 }
        .tgal figure.w2 { grid-column: span 3 }
        .tgal img { display: block; width: 100%; height: 100%; object-fit: cover }
        @media (max-width: 860px) {
          .tgal { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; grid-auto-flow: dense }
          .tgal figure { height: auto; aspect-ratio: 4 / 5 }
          .tgal figure.w, .tgal figure.w2 { grid-column: 1 / -1; aspect-ratio: 1.25 }
          .tgal figure.w2 { aspect-ratio: 1.9 }
          .tgal figure.l { grid-column: auto; aspect-ratio: 4 / 5 }
        }
      `}</style>
      <div className="tgal">
        {PHOTOS.map((p) => (
          <figure key={p.f} className={p.f === "givesetu-release" ? "w2" : p.wide || p.f === "team-selfie" ? (p.f === "team-selfie" ? "w l" : "w") : undefined}>
            <img
              src={`${TEAM_IMG}/${p.f}.webp`}
              srcSet={p.wide ? `${TEAM_IMG}/${p.f}-800.webp 800w, ${TEAM_IMG}/${p.f}.webp 1600w` : undefined}
              sizes={p.wide ? "(max-width: 860px) 94vw, 720px" : undefined}
              alt={p.alt}
              width={p.w}
              height={p.h}
              loading="lazy"
              decoding="async"
            />
          </figure>
        ))}
      </div>
    </>
  );
}
