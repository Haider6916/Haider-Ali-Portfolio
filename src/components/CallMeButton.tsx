import { useState } from "react";
import { Check, Phone } from "lucide-react";
import { profile } from "../data/resume";

const PHONE_COPY = profile.phone.replace(/\s/g, "");

type CallMeButtonProps = {
  variant?: "primary" | "secondary" | "card";
  className?: string;
  onClick?: () => void;
};

export default function CallMeButton({
  variant = "secondary",
  className = "",
  onClick,
}: CallMeButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_COPY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
      onClick?.();
    } catch {
      const input = document.createElement("textarea");
      input.value = PHONE_COPY;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (variant === "card") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`group flex w-full items-center gap-4 rounded-2xl bg-gradient-to-br from-accent to-teal-600 p-6 text-left transition hover:shadow-xl hover:shadow-accent/20 ${className}`}
      >
        <div className="rounded-xl bg-white/20 p-3">
          {copied ? (
            <Check size={28} className="text-white" />
          ) : (
            <Phone size={28} className="text-white" />
          )}
        </div>
        <div>
          <p className="font-display text-lg font-bold text-white">
            {copied ? "Number Copied!" : "Call Me"}
          </p>
          <p className="text-sm text-emerald-100">
            {copied ? profile.phone : "Click to copy Haider Ali's number"}
          </p>
        </div>
      </button>
    );
  }

  if (variant === "primary") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`btn-primary !px-5 !py-2 text-sm ${className}`}
      >
        {copied ? "Copied!" : "Call Me"}
      </button>
    );
  }

  return (
    <button type="button" onClick={handleClick} className={`btn-secondary ${className}`}>
      {copied ? (
        <span className="inline-flex items-center gap-2">
          <Check size={16} />
          Copied!
        </span>
      ) : (
        "Call Me"
      )}
    </button>
  );
}

export function copyPhoneNumber() {
  return navigator.clipboard.writeText(PHONE_COPY);
}
