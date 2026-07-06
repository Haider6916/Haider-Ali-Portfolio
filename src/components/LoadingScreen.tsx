import { useEffect, useState } from "react";

const QUOTE =
  "Great developers are not born; they are built through consistent learning and disciplined habits.";
const AUTHOR = "Haider Ali";

type LoadingScreenProps = {
  onComplete: () => void;
};

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [displayed, setDisplayed] = useState("");
  const [showAuthor, setShowAuthor] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [pageReady, setPageReady] = useState(false);
  const [typingDone, setTypingDone] = useState(false);

  useEffect(() => {
    const onLoad = () => setPageReady(true);
    if (document.readyState === "complete") {
      setPageReady(true);
    } else {
      window.addEventListener("load", onLoad);
      return () => window.removeEventListener("load", onLoad);
    }
  }, []);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index += 1;
      setDisplayed(QUOTE.slice(0, index));
      if (index >= QUOTE.length) {
        clearInterval(interval);
        setTypingDone(true);
        setTimeout(() => setShowAuthor(true), 400);
      }
    }, 38);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!pageReady || !typingDone) return;

    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(onComplete, 700);
    }, 900);

    return () => clearTimeout(timer);
  }, [pageReady, typingDone, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-page px-6 transition-opacity duration-700 ${
        fadeOut ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-accent/15 blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 h-48 w-48 rounded-full bg-teal-500/10 blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-2xl text-center">
        <div className="mb-8 flex justify-center">
          <div className="h-1 w-48 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300 ease-out"
              style={{
                width: `${Math.min(100, (displayed.length / QUOTE.length) * 100)}%`,
              }}
            />
          </div>
        </div>

        <blockquote className="min-h-[7rem] sm:min-h-[5rem]">
          <p className="font-display text-lg font-medium leading-relaxed text-heading sm:text-xl md:text-2xl">
            &ldquo;{displayed}
            <span className="ml-0.5 inline-block h-[1.1em] w-0.5 animate-pulse bg-accent align-middle" />
            &rdquo;
          </p>
        </blockquote>

        <footer
          className={`mt-6 transition-all duration-500 ${
            showAuthor ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          <cite className="not-italic">
            <span className="text-accent">—</span>{" "}
            <span className="font-display text-base font-semibold text-heading sm:text-lg">
              {AUTHOR}
            </span>
          </cite>
        </footer>

        <p className="mt-10 text-xs font-medium uppercase tracking-[0.25em] text-muted">
          Loading portfolio
        </p>
      </div>
    </div>
  );
}
