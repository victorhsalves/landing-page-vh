import { lazy, Suspense, useEffect, useState } from "react";
import type { Dictionary } from "../content/types";
import { contactLinks } from "../content/links";
import { Reveal } from "./reveal";

const ContactScene = lazy(() =>
  import("./contact-scene").then((module) => ({
    default: module.ContactScene,
  })),
);

interface ContactProps {
  copy: Dictionary["contact"];
}

function DownloadIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="contact-button__external"
    >
      <path
        d="M12 4v11"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="m7 11 5 5 5-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 19h14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="contact-button__external"
    >
      <rect
        x="8"
        y="8"
        width="12"
        height="12"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M6 16H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="contact-button__external"
    >
      <path
        d="M5 12.5 9.5 17 19 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="contact-button__external"
    >
      <path
        d="M14 5h5v5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 5 10 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M19 13.5V18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EmailButton({
  email,
  title,
  copyLabel,
  copiedLabel,
}: {
  email: string;
  title: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" className="contact-button" onClick={copy}>
      <span className="contact-button__title">
        {title}
        {copied ? <CheckIcon /> : <CopyIcon />}
      </span>
      <span className="contact-button__value">{email}</span>
      <span className="visually-hidden">{copyLabel}</span>
      <span
        className={
          copied ? "contact-tooltip contact-tooltip--visible" : "contact-tooltip"
        }
        role="status"
        aria-live="polite"
      >
        {copied ? copiedLabel : ""}
      </span>
    </button>
  );
}

export function Contact({ copy }: ContactProps) {
  return (
    <section
      id="contact"
      className="section contact"
      aria-labelledby="contact-title"
    >
      <div className="contact__scene" aria-hidden="true">
        <Suspense fallback={null}>
          <ContactScene />
        </Suspense>
      </div>
      <div className="container contact__content">
        <Reveal>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="contact-title" className="section-heading__title">
            {copy.title}
          </h2>
          <p className="section__subtitle">{copy.subtitle}</p>
          <div className="contact-actions">
            <a
              className="contact-button"
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noreferrer noopener"
            >
              <span className="contact-button__title">
                {copy.whatsapp}
                <ExternalIcon />
                <span className="visually-hidden">{copy.opensNewTab}</span>
              </span>
              <span className="contact-button__value">
                {contactLinks.whatsappDisplay}
              </span>
            </a>
            <EmailButton
              email={contactLinks.email}
              title={copy.email}
              copyLabel={copy.copyEmail}
              copiedLabel={copy.copiedEmail}
            />
            <a
              className="contact-button"
              href={contactLinks.linkedin}
              target="_blank"
              rel="noreferrer noopener"
            >
              <span className="contact-button__title">
                {copy.linkedin}
                <ExternalIcon />
                <span className="visually-hidden">{copy.opensNewTab}</span>
              </span>
            </a>
            <a
              className="contact-button"
              href={contactLinks.github}
              target="_blank"
              rel="noreferrer noopener"
            >
              <span className="contact-button__title">
                {copy.github}
                <ExternalIcon />
                <span className="visually-hidden">{copy.opensNewTab}</span>
              </span>
            </a>
            <a className="contact-button" href={copy.cvFile} download>
              <span className="contact-button__title">
                {copy.downloadCv}
                <DownloadIcon />
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
