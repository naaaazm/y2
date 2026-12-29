"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { copy, languages, type ErrorKey, type FeatureIcon, type Lang } from "./copy";
import { formatDuration, inspectLink, MediaError, saveMedia, type Media } from "./media";
import { pathFor } from "./seo";
import logo from "@/public/assets/logo.png";

// Placeholders: clickable, but they do not lead anywhere yet.
const menuItems = ["YouTube Downloader", "YouTube to MP4 Converter", "Facebook Video Downloader"];
const footerItems = ["About", "Contact", "Terms of Service", "Privacy Policy", "Facebook Reels Downloader", "YouTube Shorts Downloader"];

type SaveState = "idle" | "saving" | "saved" | "blocked";

function Mark({ className = "h-[46px] w-[46px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#f20a51" />
      <path d="M12.5 6.8v11.4a1 1 0 0 0 1.5.9l9.3-5.7a1 1 0 0 0 0-1.8L14 5.9a1 1 0 0 0-1.5.9z" fill="#ffffff" />
      <path d="M6.5 18.5v4a3.5 3.5 0 0 0 3.5 3.5h12a3.5 3.5 0 0 0 3.5-3.5v-4" fill="none" stroke="#ffc2d4" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

function Icon({ name, className = "h-10 w-10" }: { name: FeatureIcon; className?: string }) {
  const paths: Record<string, ReactNode> = {
    unlimited: (
      <g strokeWidth="3.2">
        <path d="M18.5 17A9.8 9.8 0 1 0 18.5 31L31.5 17A9.8 9.8 0 1 1 31.5 31z" />
      </g>
    ),
    simple: (
      <g strokeWidth="3">
        <path d="M29.9 19h9a4.2 4.2 0 0 1 2.9 7.2c1.5 2 1.4 4.6-.2 6.5 1.1 2.2.7 4.7-1 6.4.4 4.7-1.6 8.3-4.8 8.3H22.5a5 5 0 0 1-2.1-.5L14.5 44l-3.7-.8a4 4 0 0 1-3.2-3.9V27a4 4 0 0 1 2.2-3.6C19.5 18.6 22.2 14.5 22.9 5.2a3.7 3.7 0 0 1 7.4 0c.5 4.5.2 9-.4 13.8z" />
      </g>
    ),
    quality: (
      <g strokeWidth="3.2">
        <rect x="1.6" y="7.7" width="46.8" height="34.5" rx="4.5" />
        <g strokeWidth="3.6" strokeLinecap="butt" strokeLinejoin="miter">
          <ellipse cx="15.2" cy="20.5" rx="4.7" ry="3.7" />
          <ellipse cx="15.2" cy="28.9" rx="5.4" ry="4.1" />
          <path d="M28.5 15.4v18.8M40.6 15.4 29 27.8M32.6 23.3l7.8 10.9" />
        </g>
      </g>
    ),
    fast: (
      <>
        <path d="M8 42.2c-4 0-6.5-4-6.5-10.2a23.5 24 0 0 1 47 0c0 6.2-2.5 10.2-6.5 10.2-3.5 0-9-3-17-3s-13.5 3-17 3z" />
        <path d="M7.8 31.3h4.8M37.5 31.3h4.5M12.7 19l2.7 2.7M25 14.2v4.3" />
        <path d="M37.2 18.9 27.2 32.5a2.3 2.3 0 1 1-3.6-3.2z" fill="currentColor" strokeWidth="1.5" />
      </>
    ),
    browser: (
      <>
        <circle cx="25" cy="25" r="23.2" />
        <path d="M41 9 9 40.5" />
      </>
    ),
    devices: (
      <>
        <rect x="1.6" y="7.7" width="46.8" height="34.5" rx="3" />
        <path d="M7.8 23.3V13.9h9.3M42.2 26.5v9.4h-9.3" />
      </>
    ),
  };
  return (
    <svg viewBox="0 0 50 50" className={className} fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function PlatformIcon({ name }: { name: "facebook" | "shorts" }) {
  return (
    <svg viewBox="0 0 28 28" className="h-7 w-7" aria-hidden="true">
      {name === "facebook" ? (
        <>
          <rect width="28" height="28" rx="1.5" fill="#4460a0" />
          <path d="M15 28V17.4h-3.6v-4.1H15v-3.1C15 6.5 17.2 4.4 20.5 4.4c1.5 0 2.9.1 3.3.2v3.8h-2.3c-1.8 0-2.1.9-2.1 2.1v2.8h4.2l-.6 4.1h-3.6V28z" fill="#fff" />
        </>
      ) : (
        <>
          <path d="M8.2 11.2 19.8 5.3M8.2 22.7l11.6-5.9" stroke="#f00" strokeWidth="10.6" strokeLinecap="round" />
          <path d="M10.7 9.3v9.4l7.8-4.7z" fill="#fff" />
        </>
      )}
    </svg>
  );
}

export default function Home({ lang }: { lang: Lang }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [link, setLink] = useState("");
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<ErrorKey | null>(null);
  const [media, setMedia] = useState<Media | null>(null);
  const [save, setSave] = useState<SaveState>("idle");
  const current = useRef(0);
  const t = copy[lang];

  async function check(e: FormEvent) {
    e.preventDefault();
    const id = ++current.current;
    setChecking(true);
    setError(null);
    setMedia(null);
    setSave("idle");
    try {
      const found = await inspectLink(link);
      if (id === current.current) setMedia(found);
    } catch (err) {
      if (id === current.current) setError(err instanceof MediaError ? err.key : "unreadable");
    } finally {
      if (id === current.current) setChecking(false);
    }
  }

  async function download() {
    if (!media) return;
    const id = current.current;
    setSave("saving");
    try {
      await saveMedia(media);
      if (id === current.current) setSave("saved");
    } catch {
      if (id === current.current) setSave("blocked");
    }
  }

  const facts = media
    ? [
        [t.format, media.ext.toUpperCase()],
        [t.length, formatDuration(media.duration)],
        ...(media.width ? [[t.size, `${media.width} × ${media.height}`]] : []),
      ]
    : [];


  const langSelect = (className: string) => (
    <select aria-label={t.language} value={lang} onChange={(e) => window.location.assign(pathFor(e.target.value as Lang))} className={className}>
      {languages.map((l) => (
        <option key={l.code} value={l.code}>
          {l.label}
        </option>
      ))}
    </select>
  );

  return (
    <div className="min-h-screen">
      <header className="relative mx-auto max-w-[890px] px-3 min-[920px]:px-0">
        <div className="flex h-[66px] items-center justify-between">
          <a href="#" className="flex h-[50px] items-center">
            <Image src={logo} alt="" className="ml-2.5 h-[50px] w-[50px]" />
            <span className="pl-2.5 text-[20px] font-bold leading-[50px]">Y2mate.in</span>
          </a>
          <button
            type="button"
            className="flex h-[34px] w-11 flex-col items-center justify-center gap-1 rounded border border-accent min-[860px]:hidden"
            aria-label={t.menu}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {[0, 1, 2].map((i) => (
              <span key={i} className="block h-0.5 w-[22px] rounded-[1px] bg-accent" />
            ))}
          </button>
          <nav id="site-nav" className="hidden items-center text-[14px] min-[860px]:flex">
            <div className="flex gap-[4.5px]">
              {menuItems.map((label) => (
                <button key={label} type="button" className="cursor-pointer whitespace-nowrap px-[15px] leading-[66px] hover:text-accent">
                  {label}
                </button>
              ))}
            </div>
            <span className="relative flex items-center">
              {langSelect("cursor-pointer appearance-none [field-sizing:content] bg-transparent py-0 pl-[15px] pr-[30px] leading-[66px] hover:text-accent")}
              <span aria-hidden="true" className="pointer-events-none absolute right-[15px] top-1/2 -mt-0.5 border-x-4 border-t-4 border-x-transparent border-t-ink" />
            </span>
          </nav>
        </div>
        {menuOpen && (
          <nav className="mb-3 flex flex-col rounded border border-line bg-white text-[15px] min-[860px]:hidden">
            {menuItems.map((label) => (
              <button key={label} type="button" onClick={() => setMenuOpen(false)} className="cursor-pointer border-b border-line px-4 py-3 text-left">
                {label}
              </button>
            ))}
            {langSelect("min-h-12 bg-transparent px-3")}
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-[890px]">
        <section className="rounded border border-line bg-white p-[15px] text-center shadow-[0_1px_1px_0_#0000000d]">
          <h1 className="mt-[26px] text-[30px] font-light leading-[42px] md:mt-[30px] md:text-[34px] md:leading-[47.6px]">{t.title}</h1>

          <form onSubmit={check} noValidate className="mx-auto mt-8 max-w-[600px] md:mt-[46px]">
            <label htmlFor="link" className="sr-only">
              {t.label}
            </label>
            <div className="relative">
              <input
                id="link"
                type="url"
                autoComplete="off"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder={t.placeholder}
                aria-invalid={error !== null}
                aria-describedby="link-help"
                className="block h-[60px] w-full rounded border-[5px] border-brand-edge bg-white pl-2.5 pr-[60px] text-[13.3px] text-black focus-visible:outline-offset-2 placeholder:text-[#757575] md:pl-5 md:pr-[130px] md:text-[16px]"
              />
              <button
                disabled={checking}
                aria-label={checking ? t.checking : t.check}
                className="absolute right-0 top-0 flex h-[60px] w-[60px] items-center justify-center rounded-r bg-brand text-[14px] text-white transition-colors hover:bg-accent disabled:opacity-70 md:w-[120px]"
              >
                <span className="hidden md:inline">{checking ? t.checking : t.check}</span>
                {!checking && (
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                    <path d="M1 6h7V3.2a1 1 0 0 1 1.65-.76l5.4 4.8a1 1 0 0 1 0 1.5l-5.4 4.8A1 1 0 0 1 8 12.8V10H1a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z" />
                  </svg>
                )}
              </button>
            </div>
            <p
              id="link-help"
              role={error ? "alert" : undefined}
              className={`p-1.5 text-[12px] leading-[19.2px] md:text-[14px] md:leading-[22.4px] ${error ? "font-semibold text-accent" : "text-muted"}`}
            >
              {error ? (
                t.errors[error]
              ) : (
                <>
                  {t.terms.text}{" "}
                  {/* Placeholder until there is a terms page to link to. */}
                  <button type="button" className="cursor-pointer text-accent hover:underline">
                    {t.terms.link}
                  </button>
                  .
                </>
              )}
            </p>
          </form>

          {media && (
            <div className="mx-auto mt-6 max-w-[600px] rounded-lg border border-line bg-white p-4 text-left shadow-[0_3px_10px_0_#21374e17] sm:p-5">
              {media.kind === "video" ? (
                <video key={media.url} src={media.url} controls preload="metadata" className="max-h-80 w-full rounded bg-black" />
              ) : (
                <audio key={media.url} src={media.url} controls preload="metadata" className="w-full" />
              )}
              <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0">
                  <p className="wrap-break-word font-semibold">{media.name}</p>
                  <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-[14px] tabular-nums">
                    {facts.map(([k, v]) => (
                      <div key={k} className="flex gap-1.5">
                        <dt className="text-muted">{k}</dt>
                        <dd className="font-semibold">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                {save === "blocked" ? (
                  <a
                    href={media.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 shrink-0 items-center justify-center rounded bg-brand px-6 font-semibold text-white hover:bg-accent"
                  >
                    {t.open}
                  </a>
                ) : (
                  <button
                    onClick={download}
                    disabled={save === "saving"}
                    className="min-h-11 shrink-0 rounded bg-brand px-6 font-semibold text-white transition-colors hover:bg-accent disabled:opacity-70"
                  >
                    {save === "saving" ? t.saving : t.save}
                  </button>
                )}
              </div>
              <p role="status" className="mt-3 text-[14px] leading-relaxed">
                {save === "saved" ? t.saved : save === "blocked" ? t.blocked : ""}
              </p>
            </div>
          )}
          <div className="h-7 md:h-[66px]" />
        </section>

        <div className="mx-auto grid max-w-[390px] gap-4 px-[15px] py-[30px] md:max-w-[670px] md:grid-cols-[327px_327px] md:px-0">
          {(["facebook", "shorts"] as const).map((kind) => (
            <button
              key={kind}
              type="button"
              className={`flex h-14 cursor-pointer items-center gap-4 rounded-lg border border-l-4 border-line bg-white px-[18px] text-left text-[14px] font-semibold leading-6 shadow-[0_3px_10px_0_#21374e17] transition-shadow hover:shadow-[0_3px_14px_0_#21374e2e] ${
                kind === "facebook" ? "border-l-[#4267b2]" : "border-l-[#e60023]"
              }`}
            >
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md p-1 ${kind === "facebook" ? "bg-[#f1f5fa]" : "bg-[#fff0f2]"}`}>
                <PlatformIcon name={kind} />
              </span>
              {t.cards[kind]}
            </button>
          ))}
        </div>

        <section className="rule rule-short px-3 py-[25px] text-center md:px-0 md:py-[30px]">
          <h2 className="text-[22px] md:my-2.5 font-bold leading-[30.8px] md:text-[26px] md:leading-[36.4px]">{t.aboutTitle}</h2>
          {t.about.map((p, i) => (
            <p key={p} className="mb-2.5 leading-[25.6px]">
              {i === 0 ? (
                <>
                  <a href="#" className="text-[#0000ee] visited:text-[#551a8b]">
                    {p.split(" ", 1)[0]}
                  </a>
                  {p.slice(p.indexOf(" "))}
                </>
              ) : (
                p
              )}
            </p>
          ))}
        </section>

        <section id="how" className="rule grid scroll-mt-4 px-3 py-[30px] md:grid-cols-[528fr_362fr] md:px-0">
          {[
            { title: t.stepsTitle, items: t.steps, ordered: true },
            { title: t.perksTitle, items: t.perks, ordered: false },
          ].map(({ title, items, ordered }) => {
            const List = ordered ? "ol" : "ul";
            return (
              <div key={title} className="md:px-[15px]">
                <h2 className="my-1.5 text-[18px] font-bold leading-[25.2px]">{title}</h2>
                <List className={`${ordered ? "list-decimal" : "list-disc"} pl-4 text-[17px] leading-[27.2px]`}>
                  {items.map((s) => (
                    <li key={s} className="mb-2.5">
                      {s}
                    </li>
                  ))}
                </List>
              </div>
            );
          })}
        </section>

        <div id="features" className="rule scroll-mt-4">
          {[t.features.slice(0, 3), t.features.slice(3)].map((row, i) => (
            <section key={i} className="grid px-3 py-[30px] md:grid-cols-3 md:px-0">
              {row.map((f) => (
                <div key={f.title} className="text-center">
                  <Icon name={f.icon} className="mx-auto h-[50px] w-[50px]" />
                  <h3 className="mt-[22px] text-[22px] font-bold leading-[30.8px] text-accent">{f.title}</h3>
                  <p className="mb-2.5 mt-2 leading-[25.6px]">{f.text}</p>
                </div>
              ))}
            </section>
          ))}
        </div>

        <section id="faq" className="rule flow-root scroll-mt-4 px-3 md:px-0">
          {t.faq.map((f) => (
            <div key={f.q}>
              <h3 className="mb-2.5 mt-5 text-[18px] leading-[25.2px]">{f.q}</h3>
              <p className="mb-2.5 leading-[25.6px]">{f.a}</p>
            </div>
          ))}
        </section>

        <section className="px-3 py-[25px] leading-[25.6px] md:px-0 md:py-[30px]">
          <p className="mb-2.5">
            <b>{t.tipLabel}</b> {t.tip[0]}
            <b>{t.tip[1]}</b>
            {t.tip[2]}
          </p>
          <p className="mb-2.5">{t.tipExample}</p>
          <p className="mb-2.5">{t.tipNext}</p>
        </section>
      </main>

      <footer className="border-t border-[#dcdfe4] py-5 text-center text-[14px] leading-[22.4px] md:py-[60px]">
        <p>© 2026 y2mate.in</p>
        <ul className="mb-2.5 mt-5 flex flex-wrap justify-center">
          {footerItems.map((label, i) => (
            <li key={label} className="flex">
              {i > 0 && (
                <span aria-hidden="true" className="px-[7.7px] md:px-[11.7px]">
                  ·
                </span>
              )}
              <button type="button" className="cursor-pointer hover:text-accent">
                {label}
              </button>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
