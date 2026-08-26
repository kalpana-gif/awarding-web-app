"use client";

import type { ButtonHTMLAttributes, CSSProperties } from "react";

type SendMessageButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  sent?: boolean;
  label?: string;
  sentLabel?: string;
};

function LetteredLabel({ label, offset = 0 }: { label: string; offset?: number }) {
  return (
    <span className="send-message-button__label" aria-hidden="true">
      {Array.from(label).map((letter, index) => (
        <span key={`${letter}-${index}`} style={{ "--letter-index": index + offset } as CSSProperties}>{letter === " " ? "\u00a0" : letter}</span>
      ))}
    </span>
  );
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path fill="currentColor" d="M14.22 21.63c-1.18 0-2.85-.83-4.17-4.8l-.72-2.16-2.16-.72c-3.96-1.32-4.79-2.99-4.79-4.17 0-1.17.83-2.85 4.79-4.18l8.49-2.83c2.12-.71 3.89-.5 4.98.58 1.09 1.08 1.3 2.86.59 4.98l-2.83 8.49c-1.33 3.98-3 4.81-4.18 4.81ZM7.64 7.03c-2.78.93-3.77 2.03-3.77 2.75 0 .72.99 1.82 3.77 2.74l2.52.84c.22.07.4.25.47.47l.84 2.52c.92 2.78 2.03 3.77 2.75 3.77.72 0 1.82-.99 2.75-3.77l2.83-8.49c.51-1.54.42-2.8-.23-3.45-.65-.65-1.91-.73-3.44-.22L7.64 7.03Z" />
      <path fill="currentColor" d="M10.11 14.4c-.19 0-.38-.07-.53-.22a.75.75 0 0 1 0-1.06l3.58-3.59a.75.75 0 0 1 1.06 1.06l-3.58 3.59c-.14.15-.34.22-.53.22Z" />
    </svg>
  );
}

function SentIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path fill="currentColor" d="M12 22.75C6.07 22.75 1.25 17.93 1.25 12S6.07 1.25 12 1.25 22.75 6.07 22.75 12 17.93 22.75 12 22.75Zm0-20C6.9 2.75 2.75 6.9 2.75 12S6.9 21.25 12 21.25 21.25 17.1 21.25 12 17.1 2.75 12 2.75Z" />
      <path fill="currentColor" d="M10.58 15.58c-.2 0-.39-.08-.53-.22l-2.83-2.83a.75.75 0 0 1 1.06-1.06l2.3 2.3 5.14-5.14a.75.75 0 1 1 1.06 1.06l-5.67 5.67c-.14.14-.33.22-.53.22Z" />
    </svg>
  );
}

export function SendMessageButton({ sent = false, label = "Submit enquiry", sentLabel = "Sent!", className = "", ...props }: SendMessageButtonProps) {
  return (
    <button {...props} className={`send-message-button ${className}`} data-state={sent ? "sent" : "default"} aria-label={sent ? sentLabel : label}>
      <span className="send-message-button__state send-message-button__state--default" aria-hidden="true">
        <span className="send-message-button__icon"><SendIcon /></span>
        <LetteredLabel label={label} />
      </span>
      <span className="send-message-button__state send-message-button__state--sent" aria-hidden="true">
        <span className="send-message-button__icon"><SentIcon /></span>
        <LetteredLabel label={sentLabel} offset={4} />
      </span>
    </button>
  );
}
