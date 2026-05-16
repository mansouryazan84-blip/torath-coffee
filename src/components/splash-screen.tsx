import { useEffect, useState } from "react";
import logo from "@/assets/torath-logo.png";
import { useApp } from "@/lib/app-context";

export function SplashScreen({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"enter" | "hold" | "exit">("enter");
  const { t } = useApp();

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("hold"), 600);
    const t2 = setTimeout(() => setPhase("exit"), 2400);
    const t3 = setTimeout(onDone, 2900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onDone]);

  const isVisible = phase !== "exit";

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-500 ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      style={{ background: "var(--splash-bg, oklch(0.13 0.04 45))" }}
    >
      {/* Decorative radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.55 0.18 50 / 0.18), transparent 70%)",
        }}
      />

      {/* Ornamental rings */}
      <div
        className="absolute rounded-full border border-amber-700/20"
        style={{
          width: "clamp(260px, 50vw, 420px)",
          height: "clamp(260px, 50vw, 420px)",
          animation: "spin 18s linear infinite",
        }}
      />
      <div
        className="absolute rounded-full border border-amber-600/10"
        style={{
          width: "clamp(340px, 65vw, 560px)",
          height: "clamp(340px, 65vw, 560px)",
          animation: "spin 28s linear infinite reverse",
        }}
      />

      {/* Logo */}
      <div
        className={`relative transition-all duration-700 ${
          phase === "enter"
            ? "opacity-0 scale-75 translate-y-4"
            : "opacity-100 scale-100 translate-y-0"
        }`}
      >
        {/* Outer gold ring */}
        <div
          className="absolute -inset-3 rounded-full opacity-70"
          style={{
            background:
              "conic-gradient(from 0deg, oklch(0.75 0.15 60 / 0.0), oklch(0.78 0.16 65 / 0.6), oklch(0.55 0.18 50 / 0.0) 60%, oklch(0.78 0.16 65 / 0.4))",
            filter: "blur(6px)",
            animation: "spin 6s linear infinite",
          }}
        />
        <div
          className="relative flex h-32 w-32 items-center justify-center rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 25%, oklch(0.32 0.07 50), oklch(0.18 0.05 45) 75%)",
            boxShadow:
              "0 0 80px oklch(0.6 0.2 55 / 0.35), inset 0 2px 0 oklch(0.55 0.13 60 / 0.4), inset 0 -8px 24px oklch(0.1 0.02 40 / 0.6)",
            border: "1px solid oklch(0.55 0.13 60 / 0.45)",
          }}
        >
          <img src={logo} alt="Turath" className="h-20 w-20 object-contain drop-shadow-2xl" />
        </div>
      </div>

      {/* Text */}
      <div
        className={`mt-8 text-center transition-all duration-700 delay-200 ${
          phase === "enter" ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
        }`}
      >
        <h1
          className="text-5xl font-bold tracking-widest uppercase"
          style={{
            color: "oklch(0.93 0.08 55)",
            letterSpacing: "0.22em",
            fontFamily: "Georgia, serif",
          }}
        >
          {t("turath café", "تراث كافي")}
        </h1>
      </div>

      {/* Loading dots */}
      <div
        className={`mt-12 flex gap-2 transition-all duration-700 delay-400 ${
          phase === "enter" ? "opacity-0" : "opacity-100"
        }`}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full animate-bounce"
            style={{
              background: "oklch(0.7 0.15 50)",
              animationDelay: `${i * 160}ms`,
              animationDuration: "1s",
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
