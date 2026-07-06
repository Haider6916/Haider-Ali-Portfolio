import { Quote, Star } from "lucide-react";
import { testimonials } from "../data/resume";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
            Testimonials
          </p>
          <h2 className="font-display text-3xl font-bold text-heading sm:text-4xl">
            What clients think about me
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-1">
          {testimonials.map((item) => (
            <article
              key={item.author}
              className="glass relative overflow-hidden rounded-2xl p-8 sm:p-10"
            >
              <Quote
                size={48}
                className="absolute right-6 top-6 text-accent/15"
                aria-hidden
              />
              <div className="mb-4 flex gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <blockquote className="relative text-lg leading-relaxed text-subtle sm:text-xl">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <footer className="mt-6 border-t border-theme pt-6">
                <p className="font-display font-semibold text-heading">{item.author}</p>
                <p className="text-sm text-muted">{item.role}</p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
