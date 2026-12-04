import { Fold } from "@/components/ui";

export function TrainScene() {
  return (
    <svg viewBox="0 0 320 240" role="img" aria-label="A paper train under a moon">
      <rect width="320" height="240" fill="#243044" />
      <circle cx="240" cy="58" r="28" fill="#F2C84B" stroke="#2A2623" strokeWidth="4" />
      <circle cx="60" cy="40" r="4" fill="#FFF6EA" />
      <circle cx="110" cy="28" r="3" fill="#FFF6EA" />
      <circle cx="150" cy="48" r="3.5" fill="#FFF6EA" />
      <rect x="28" y="120" width="160" height="58" rx="14" fill="#FFFCF7" stroke="#2A2623" strokeWidth="4" />
      <rect x="44" y="134" width="36" height="24" rx="4" fill="#8EAE8A" stroke="#2A2623" strokeWidth="3" />
      <rect x="90" y="134" width="36" height="24" rx="4" fill="#F2C84B" stroke="#2A2623" strokeWidth="3" />
      <path d="M188 132 h52 v36 h-52" fill="#E36B4F" stroke="#2A2623" strokeWidth="4" />
      <circle cx="70" cy="188" r="12" fill="#2A2623" />
      <circle cx="148" cy="188" r="12" fill="#2A2623" />
      <path d="M20 206 H260" stroke="#C4A574" strokeWidth="6" />
    </svg>
  );
}

export function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="sheet peek peek-1">
        <Fold />
      </div>
      <div className="sheet peek peek-2">
        <Fold />
      </div>
      <div className="sheet hero-sheet">
        <Fold />
        <div className="scene">
          <TrainScene />
        </div>
      </div>
    </div>
  );
}
