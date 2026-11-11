import { useState } from "react";
import { Sparkles, Star, Trophy, X } from "lucide-react";

// Relative position coordinates (% top, % left, delay, duration)
const cosmicStars = [
  { top: "12%", left: "8%", delay: 0 },
  { top: "25%", left: "88%", delay: 0.4 },
  { top: "45%", left: "15%", delay: 0.8 },
  { top: "60%", left: "92%", delay: 1.2 },
  { top: "75%", left: "10%", delay: 1.6 },
  { top: "35%", left: "75%", delay: 0.3 },
  { top: "85%", left: "80%", delay: 0.9 },
  { top: "50%", left: "48%", delay: 1.5 },
  { top: "20%", left: "55%", delay: 0.7 },
  { top: "68%", left: "38%", delay: 1.1 },
  { top: "90%", left: "42%", delay: 1.4 },
  { top: "30%", left: "28%", delay: 0.5 },
];

export function StarsGame() {
  const [active, setActive] = useState(false);
  const [caught, setCaught] = useState<number[]>([]);

  const startGame = () => {
    setCaught([]);
    setActive(true);
  };

  const closeGame = () => {
    setActive(false);
    setCaught([]);
  };

  const catchStar = (index: number) => {
    setCaught((prev) => (prev.includes(index) ? prev : [...prev, index]));
  };

  const completed = caught.length === cosmicStars.length;

  return (
    <>
      {/* Floating launcher button in the bottom right corner */}
      <button
        type="button"
        onClick={active ? closeGame : startGame}
        className={`fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-mono font-medium shadow-2xl backdrop-blur-xl transition-all duration-300 hover:scale-105 ${
          active
            ? "border-red-400/50 bg-red-950/80 text-red-300"
            : "border-primary/40 bg-background/85 text-primary hover:border-primary hover:shadow-[0_0_20px_rgba(0,245,212,0.3)]"
        }`}
      >
        {active ? (
          <>
            <X className="h-3.5 w-3.5" />
            <span>Exit Starlight Mode</span>
          </>
        ) : (
          <>
            <Sparkles className="h-3.5 w-3.5 animate-spin-slow text-primary" />
            <span>
              Cosmic Starlight ({caught.length}/{cosmicStars.length})
            </span>
          </>
        )}
      </button>

      {/* When active: full-screen interactive overlay with collectable stars */}
      {active && (
        <div className="fixed inset-0 z-40 pointer-events-auto bg-background/20 backdrop-blur-[1px]">
          {/* Header Banner */}
          <div className="absolute top-20 left-1/2 -translate-x-1/2 glass px-5 py-2.5 rounded-full flex items-center gap-3 border border-primary/30 shadow-[0_0_30px_rgba(0,245,212,0.2)] animate-pulse-glow">
            {completed ? (
              <div className="flex items-center gap-2 text-primary text-xs font-mono">
                <Trophy className="h-4 w-4" />
                <span>Cosmic Voyager Achieved! All 12 stars collected.</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-foreground text-xs font-mono">
                <Star className="h-4 w-4 text-primary animate-spin-slow" />
                <span>
                  Click the glowing stars to collect: {caught.length}/{cosmicStars.length}
                </span>
              </div>
            )}
          </div>

          {/* Render Clickable Stars */}
          {cosmicStars.map((star, idx) => {
            const isCaught = caught.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => catchStar(idx)}
                style={{
                  top: star.top,
                  left: star.left,
                  animationDelay: `${star.delay}s`,
                }}
                disabled={isCaught}
                aria-label={`Cosmic Star ${idx + 1}`}
                className={`absolute p-2.5 rounded-full transition-all duration-500 ${
                  isCaught
                    ? "opacity-20 scale-50 pointer-events-none text-muted-foreground"
                    : "cursor-pointer hover:scale-150 animate-bounce text-primary drop-shadow-[0_0_12px_rgba(0,245,212,0.8)]"
                }`}
              >
                <Star className={`h-6 w-6 ${isCaught ? "fill-muted" : "fill-primary"}`} />
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}
