import { useEffect, useRef } from "react";
import { Mail, MessageCircle, Phone, Send, X } from "lucide-react";
import { contactCopy, EMAIL, PHONE_DISPLAY, PHONE_E164, TELEGRAM_LABEL, TELEGRAM_URL, VIBER_URL } from "@/data/site-shared";
import type { Lang } from "@/data/site";

export function ContactModal({
  lang,
  message,
  onClose,
}: {
  lang: Lang;
  message: string;
  onClose: () => void;
}) {
  const copy = contactCopy[lang];
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  const channels = [
    { label: copy.phone, detail: PHONE_DISPLAY, href: `tel:+${PHONE_E164}`, icon: Phone },
    {
      label: copy.whatsapp,
      detail: PHONE_DISPLAY,
      href: `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(message)}`,
      icon: MessageCircle,
      external: true,
    },
    { label: copy.telegram, detail: TELEGRAM_LABEL, href: TELEGRAM_URL, icon: Send, external: true, copy: true },
    {
      label: copy.viber,
      detail: PHONE_DISPLAY,
      href: `viber://chat?number=%2B${PHONE_E164}${message ? `&text=${encodeURIComponent(message)}` : ""}`,
      icon: Phone,
    },
    {
      label: copy.email,
      detail: EMAIL,
      href: `mailto:${EMAIL}?subject=${encodeURIComponent("NOVA")}&body=${encodeURIComponent(message)}`,
      icon: Mail,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-4 sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        className="w-full max-w-md rounded-card bg-paper p-5 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="contact-title" className="font-display text-2xl font-bold">
              {copy.title}
            </h2>
            <p className="mt-2 text-sm text-muted">{copy.lead}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line"
          >
            <X className="size-5" />
          </button>
        </div>
        <ul className="mt-5 grid gap-2">
          {channels.map((channel) => {
            const Icon = channel.icon;
            return (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  onClick={() => {
                    if (channel.copy && message) navigator.clipboard?.writeText(message).catch(() => undefined);
                    onClose();
                  }}
                  className="flex items-center gap-3 rounded-2xl border border-line bg-cream px-4 py-3 transition-colors hover:border-ink"
                >
                  <span className="grid size-10 place-items-center rounded-full bg-ink text-cream">
                    <Icon className="size-4" />
                  </span>
                  <span>
                    <span className="block font-semibold">{channel.label}</span>
                    <span className="block text-sm text-muted">{channel.detail}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function Contacts() {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
      <a href={`tel:+${PHONE_E164}`} className="inline-flex items-center gap-1.5">
        <Phone className="size-4 text-copper-text" />
        {PHONE_DISPLAY}
      </a>
      <a href={TELEGRAM_URL} className="inline-flex items-center gap-1.5" target="_blank" rel="noopener noreferrer">
        <Send className="size-4 text-copper-text" />
        {TELEGRAM_LABEL}
      </a>
      <a href={VIBER_URL} className="inline-flex items-center gap-1.5">
        <Phone className="size-4 text-copper-text" />
        Viber
      </a>
      <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-1.5">
        <Mail className="size-4 text-copper-text" />
        {EMAIL}
      </a>
    </div>
  );
}
