import { buildTechnologies } from "../data/resume";

export default function TechMarquee() {
  const items = [...buildTechnologies, ...buildTechnologies];

  return (
    <section className="overflow-hidden border-y border-theme bg-section-alt py-8">
      <div className="mb-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Built With
        </p>
        <p className="mt-1 text-sm text-muted">
          Languages and technologies shipped in production
        </p>
      </div>

      <div className="marquee-mask relative">
        <div className="marquee-track">
          {items.map((tech, i) => (
            <span key={`${tech}-${i}`} className="marquee-item">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
