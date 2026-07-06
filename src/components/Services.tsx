import { Cloud, Cpu, Globe, MessageSquareQuote, Smartphone, Wrench } from "lucide-react";
import { services } from "../data/resume";

const iconMap = {
  mobile: Smartphone,
  web: Globe,
  backend: Cpu,
  iot: Wrench,
  cloud: Cloud,
  consult: MessageSquareQuote,
};

export default function Services() {
  return (
    <section id="services" className="section-padding bg-section-alt">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
            Services
          </p>
          <h2 className="font-display text-3xl font-bold text-heading sm:text-4xl">
            What I can build for you
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted">
            End to end software engineering across mobile, web, backend, IoT, and cloud
            based on 5+ years of production delivery.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <article
                key={service.title}
                className="glass group rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10"
              >
                <div className="mb-4 inline-flex rounded-xl bg-accent/15 p-3 text-accent transition group-hover:scale-110 group-hover:bg-accent/25">
                  <Icon size={22} />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold text-heading">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{service.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
