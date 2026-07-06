import { FormEvent, useState } from "react";
import {
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import CallMeButton from "./CallMeButton";
import { profile } from "../data/resume";

const inputClass =
  "w-full rounded-xl border border-theme bg-slate-100/80 px-4 py-3 text-sm text-heading outline-none transition focus:border-accent/50 focus:ring-1 focus:ring-accent/30 dark:bg-white/5";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
            Contact
          </p>
          <h2 className="font-display text-3xl font-bold text-heading sm:text-4xl">
            Let&apos;s build something great
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Open to senior roles, freelance clients, and remote or hybrid opportunities.
            Call me or send a message. I typically respond within 24 hours.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <CallMeButton variant="card" />

            <div className="glass space-y-4 rounded-2xl p-6">
              <ContactItem
                icon={<Mail size={18} />}
                label="Email"
                value={profile.email}
                href={`mailto:${profile.email}`}
              />
              <ContactItem
                icon={<Phone size={18} />}
                label="Phone"
                value={profile.phone}
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
              />
              <ContactItem
                icon={<MapPin size={18} />}
                label="Location"
                value={profile.location}
              />
              <ContactItem
                icon={<Github size={18} />}
                label="GitHub"
                value="Haider6916"
                href={profile.github}
              />
              <ContactItem
                icon={<Linkedin size={18} />}
                label="LinkedIn"
                value="haider-ali15"
                href={profile.linkedin}
              />
            </div>
          </div>

          <div className="glass rounded-2xl p-6 sm:p-8 lg:col-span-3">
            {sent ? (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                <CheckCircle2 size={48} className="mb-4 text-accent" />
                <h3 className="font-display text-xl font-bold text-heading">
                  Opening your email client…
                </h3>
                <p className="mt-2 text-sm text-muted">
                  If it didn&apos;t open, email me directly at{" "}
                  <a href={`mailto:${profile.email}`} className="text-accent underline">
                    {profile.email}
                  </a>
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 text-sm text-accent hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-display text-xl font-semibold text-heading">
                  Send a message
                </h3>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm text-muted">
                      Your Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      className={inputClass}
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm text-muted">
                      Your Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className={inputClass}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm text-muted">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    className={`${inputClass} resize-none`}
                    placeholder="Tell me about your project or opportunity..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary inline-flex w-full items-center justify-center gap-2 !rounded-xl sm:w-auto sm:px-8"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-3">
      <div className="text-accent">{icon}</div>
      <div>
        <p className="text-xs text-muted">{label}</p>
        <p className="text-sm font-medium text-heading">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="block rounded-xl p-2 transition hover:bg-slate-100/80 dark:hover:bg-white/5"
      >
        {content}
      </a>
    );
  }

  return <div className="p-2">{content}</div>;
}
