"use client";

import { useMemo, useState } from "react";
import logo from '../public/assets/logo.png'
import Image from "next/image";

const languages = [
  { code: "en", label: "English" },
  { code: "de", label: "Deutsch" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  ];

const translations = {
  en: {
    nav: ["YouTube Downloader", "YouTube to MP4 Converter", "YouTube to MP3 Converter"],
    subtitle: "Paste a link and hit Start to fetch MP4 or MP3 with the best quality.",
    placeholder: "Search or paste link here...",
    start: "Start",
    termsLine:
      "By using y2mate.in you can easily convert YouTube URL to mp3 (audio) or mp4 (video) files and download them for free.",
    termsLink: "Terms of Use",
    features: [
      { title: "Free & Unlimited", desc: "Convert as many videos as you want without registration." },
      { title: "All Formats", desc: "MP4, MP3, M4A, WEBM up to 8K/320kbps" },
      { title: "No Software Needed", desc: "Fully web-based — works on desktop and mobile browsers." },
    ],
    recentTitle: "Recent conversions",
    recentSubtitle: "Quick preview of how downloads look",
    autoDetect: "Auto detects best quality",
    howHeading: "How to download YouTube video",
    howSub: "Only 3-step flow : paste, start, pick the format you want.",
    steps: [
      { label: "01", title: "Enter link or keyword", desc: "Paste a YouTube URL or type keywords to search for videos." },
      { label: "02", title: "Press Start", desc: "We fetch available qualities up to 8K plus MP3 bitrates to 320kbps." },
      { label: "03", title: "Choose format & Download", desc: "Pick MP4 or MP3, then click Download. No signup required." },
    ],
    faqHeading: "Popular questions",
    faqItems: [
      { q: "Is this free to use ?", a: "Yes. Its completely free to use and has no limits." },
      {
        q: "Can I download 4K or only 1080p?",
        a: "You can choose from 8K, 4K, 2K, 1080p, 720p, or audio-only 320kbps MP3.",
      },
      {
        q: "Do I need an account?",
        a: "No account is required. Paste a link, choose MP3 or MP4, and download with one click.",
      },
    ],
    footerText: "Fast · Clean · Unlimited",
    contact: "Contact: support@y2mate.in",
  },
  es: {
    nav: ["Descargador de YouTube", "YouTube a MP4", "YouTube a MP3"],
    subtitle: "Pega un enlace y pulsa Start para obtener MP4 o MP3 con la mejor calidad.",
    placeholder: "Busca o pega el enlace aquí...",
    start: "Start",
    termsLine:
      "Con y2mate.in puedes convertir URLs de YouTube a mp3 (audio) o mp4 (video) y descargarlas gratis.",
    termsLink: "Términos de uso",
    features: [
      { title: "Gratis e ilimitado", desc: "Convierte tantos videos como quieras sin registrarte." },
      { title: "Todos los formatos", desc: "MP4, MP3, M4A, WEBM hasta 8K/320kbps" },
      { title: "Sin software", desc: "100% web — funciona en navegadores de móvil y escritorio." },
    ],
    recentTitle: "Conversiones recientes",
    recentSubtitle: "Vista rápida de cómo se ven las descargas",
    autoDetect: "Detecta la mejor calidad",
    howHeading: "Cómo descargar videos de YouTube",
    howSub: "Solo 3 pasos: pegar, iniciar, elegir el formato.",
    steps: [
      { label: "01", title: "Ingresa enlace o palabra clave", desc: "Pega la URL de YouTube o escribe palabras clave." },
      { label: "02", title: "Pulsa Start", desc: "Buscamos calidades hasta 8K y MP3 hasta 320kbps." },
      { label: "03", title: "Elige formato y descarga", desc: "Selecciona MP4 o MP3 y descarga. Sin registro." },
    ],
    faqHeading: "Preguntas frecuentes",
    faqItems: [
      { q: "¿Es gratis?", a: "Sí, es totalmente gratis y sin límites." },
      { q: "¿Puedo descargar 4K?", a: "Sí, puedes elegir 8K, 4K, 2K, 1080p, 720p o solo audio 320kbps." },
      { q: "¿Necesito una cuenta?", a: "No. Solo pega el enlace, elige MP3 o MP4 y descarga." },
    ],
    footerText: "Rápido · Limpio · Ilimitado",
    contact: "Contacto: support@y2mate.in",
  },
  fr: {
    nav: ["Téléchargeur YouTube", "YouTube vers MP4", "YouTube vers MP3"],
    subtitle: "Collez un lien et appuyez sur Start pour obtenir MP4 ou MP3 en meilleure qualité.",
    placeholder: "Recherchez ou collez le lien ici...",
    start: "Start",
    termsLine:
      "Avec y2mate.in vous pouvez convertir des URLs YouTube en mp3 (audio) ou mp4 (vidéo) et les télécharger gratuitement.",
    termsLink: "Conditions d’utilisation",
    features: [
      { title: "Gratuit et illimité", desc: "Convertissez autant de vidéos que vous voulez sans inscription." },
      { title: "Tous formats", desc: "MP4, MP3, M4A, WEBM jusqu’à 8K/320kbps" },
      { title: "Sans logiciel", desc: "100% web — fonctionne sur les navigateurs mobiles et desktop." },
    ],
    recentTitle: "Conversions récentes",
    recentSubtitle: "Aperçu rapide des téléchargements",
    autoDetect: "Détecte la meilleure qualité",
    howHeading: "Comment télécharger une vidéo YouTube",
    howSub: "Seulement 3 étapes : coller, démarrer, choisir le format.",
    steps: [
      { label: "01", title: "Coller le lien ou un mot-clé", desc: "Collez l’URL YouTube ou tapez des mots-clés." },
      { label: "02", title: "Appuyer sur Start", desc: "Nous trouvons les qualités jusqu’à 8K et MP3 jusqu’à 320kbps." },
      { label: "03", title: "Choisir le format et télécharger", desc: "Sélectionnez MP4 ou MP3 puis téléchargez. Pas de compte." },
    ],
    faqHeading: "Questions fréquentes",
    faqItems: [
      { q: "Est-ce gratuit ?", a: "Oui, totalement gratuit et sans limites." },
      { q: "Puis-je télécharger en 4K ?", a: "Oui, choisissez 8K, 4K, 2K, 1080p, 720p ou audio 320kbps." },
      { q: "Besoin d’un compte ?", a: "Non. Collez le lien, choisissez MP3 ou MP4 et téléchargez." },
    ],
    footerText: "Rapide · Propre · Illimité",
    contact: "Contact : support@y2mate.in",
  },
  de: {
    nav: ["YouTube Downloader", "YouTube zu MP4", "YouTube zu MP3"],
    subtitle: "Link einfügen und Start drücken, um MP4 oder MP3 in bester Qualität zu holen.",
    placeholder: "Suche oder füge den Link hier ein...",
    start: "Start",
    termsLine:
      "Mit y2mate.in kannst du YouTube-URLs in mp3 (Audio) oder mp4 (Video) umwandeln und kostenlos herunterladen.",
    termsLink: "Nutzungsbedingungen",
    features: [
      { title: "Kostenlos & unbegrenzt", desc: "Beliebig viele Videos ohne Registrierung konvertieren." },
      { title: "Alle Formate", desc: "MP4, MP3, M4A, WEBM bis zu 8K/320kbps" },
      { title: "Keine Software nötig", desc: "Komplett Web — funktioniert auf Mobil- und Desktop-Browsern." },
    ],
    recentTitle: "Letzte Konvertierungen",
    recentSubtitle: "Schnelle Vorschau deiner Downloads",
    autoDetect: "Erkennt beste Qualität",
    howHeading: "So lädst du YouTube-Videos herunter",
    howSub: "Nur 3 Schritte: einfügen, starten, Format wählen.",
    steps: [
      { label: "01", title: "Link oder Keyword eingeben", desc: "Füge die YouTube-URL ein oder tippe Stichwörter." },
      { label: "02", title: "Start drücken", desc: "Wir holen Qualitäten bis 8K und MP3 bis 320kbps." },
      { label: "03", title: "Format wählen & laden", desc: "Wähle MP4 oder MP3 und lade herunter. Kein Konto nötig." },
    ],
    faqHeading: "Häufige Fragen",
    faqItems: [
      { q: "Ist das kostenlos?", a: "Ja, komplett gratis und ohne Limits." },
      { q: "Kann ich in 4K laden?", a: "Ja, wähle 8K, 4K, 2K, 1080p, 720p oder nur Audio 320kbps." },
      { q: "Brauche ich ein Konto?", a: "Nein. Link einfügen, MP3 oder MP4 wählen und laden." },
    ],
    footerText: "Schnell · Sauber · Unbegrenzt",
    contact: "Kontakt: support@y2mate.in",
  },
};

const sampleDownloads = [
  {
    title: "Lofi Chill Beats to Study & Relax",
    duration: "2:13",
    quality: "MP4 · 1080p",
    size: "352 MB",
  },
  {
    title: "Top 50 Pop Hits 2024 (Official Video Mix)",
    duration: "1:05",
    quality: "MP3 · 320 kbps",
    size: "148 MB",
  },
  {
    title: "Tech Review: Best Budget Phones",
    duration: "18:04",
    quality: "MP4 · 720p",
    size: "92 MB",
  },
];

const DownloadIcon = () => (
  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#f75b7b] via-[#f20a51] to-[#d50745] text-white shadow-sm">
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v12" />
      <path d="m7 12 5 5 5-5" />
      <path d="M5 20h14" />
    </svg>
  </div>
);

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState("en");

  const copy = useMemo(
    () => translations[language as keyof typeof translations] ?? translations.en,
    [language],
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-white text-slate-900">
      <div className="pointer-events-none absolute -left-24 top-[-160px] h-96 w-96 rounded-full bg-[#f20a51]/25 blur-3xl" />
      <div className="pointer-events-none absolute right-[-120px] top-24 h-96 w-96 rounded-full bg-[#f20a51]/15 blur-3xl" />

      <main className="relative mx-auto flex max-w-5xl flex-col gap-10 px-4 pb-16 pt-5 sm:px-8 lg:px-12">
        <header className="flex flex-wrap items-center gap-4 rounded-2xl border border-transparent bg-white px-2 py-3 sm:px-4">
          <div className="flex flex-1 items-center gap-3">
            <Image src={logo} alt="logo" width={46} height={46}/>
            <p className="text-2xl font-semibold text-slate-900 font-mono">Y2mate.in</p>
          </div>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:border-[#f20a51] hover:text-[#f20a51] sm:hidden"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              stroke="currentColor"
              strokeWidth="1.8"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div
            className={`w-full flex-col items-start gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 shadow-sm sm:w-auto sm:flex-row sm:items-center sm:justify-end sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none ${
              menuOpen ? "flex" : "hidden sm:flex"
            }`}
          >
            <nav className="flex flex-col gap-3 text-sm font-semibold text-slate-800 sm:flex-row sm:items-center sm:gap-6">
              {copy.nav.map((item) => (
                <a key={item} className="transition hover:text-[#f20a51]" href="#">
                  {item}
                </a>
              ))}
            </nav>
            <select
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 pr-8 text-sm text-slate-800 shadow-sm sm:w-auto sm:py-1"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
        </header>

        <section className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm sm:p-10 font-mono">
          <div className="flex flex-col items-center gap-4 text-center">
            <h1 className="text-3xl font-light text-slate-900 sm:text-4xl">
              Y2mate: Youtube Downloader
            </h1>
            <p className="text-sm text-slate-600 sm:text-base">{copy.subtitle}</p>
          </div>

          <div className="mt-6 flex flex-col items-center gap-3">
            <div className="flex w-full flex-col gap-2 sm:max-w-3xl">
              <div className="flex w-full flex-row overflow-hidden rounded-xl border-2 border-[#f20a51]">
                <input
                  type="text"
                  placeholder={copy.placeholder}
                  className="w-full px-4 py-3 text-base outline-none placeholder:text-slate-400"
                />
                <button className="flex shrink-0 items-center justify-center gap-2 bg-[#f20a51] px-6 py-3 text-base font-semibold text-white transition hover:brightness-105">
                  {copy.start}
                  <span className="text-lg leading-none">➜</span>
                </button>
              </div>
              <p className="text-center text-sm text-slate-600">
                {copy.termsLine}{" "}
                <a className="font-semibold text-[#f20a51]" href="#">
                  {copy.termsLink}
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-3">
          {copy.features.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#f20a51]/10 bg-white/80 p-5 shadow-md backdrop-blur font-mono"
            >
              <div className="mb-2 h-10 w-10 rounded-xl bg-[#f20a51]/10 text-center text-xl leading-10 text-[#f20a51]">
                ✓
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600">{item.desc}</p>
            </div>
          ))}
        </section>

        <section className="rounded-3xl border border-[#f20a51]/10 bg-white/90 p-6 shadow-lg backdrop-blur">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#f20a51] font-mono">
                {copy.recentTitle}
              </p>
              <h2 className="text-2xl font-semibold text-slate-900 font-mono">
                {copy.recentSubtitle}
              </h2>
            </div>
            <div className="rounded-full bg-[#f20a51]/10 px-3 py-1 text-xs font-semibold text-[#f20a51]">
              {copy.autoDetect}
            </div>
          </div>

          <div className="mt-5 overflow-hidden rounded-2xl border border-slate-100">
            <div className="grid grid-cols-[1.4fr_0.6fr_0.8fr_0.6fr] bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:text-sm">
              <span>Title</span>
              <span>Duration</span>
              <span>Format</span>
              <span>Size</span>
            </div>
            <div className="divide-y divide-slate-100 bg-white ">
              {sampleDownloads.map((item) => (
                <div
                  key={item.title}
                  className="grid grid-cols-[1.4fr_0.6fr_0.8fr_0.6fr] items-center px-4 py-4 text-sm text-slate-700"
                >
                  <div className="flex flex-col">
                    <span className="font-semibold text-slate-900">
                      {item.title}
                    </span>
                    <span className="text-xs text-slate-500">
                      youtube.com/watch?v=...
                    </span>
                  </div>
                  <span>{item.duration}</span>
                  <span className="w-[80px] rounded-full bg-[#f20a51]/10 px-3 py-1 text-center text-xs font-semibold text-[#f20a51]">
                    {item.quality}
                  </span>
                  <span>{item.size}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-4 rounded-3xl border border-[#f20a51]/10 bg-white/90 p-6 shadow-lg backdrop-blur sm:grid-cols-3">
          <div className="sm:col-span-1">
            <p className="text-sm font-semibold text-[#f20a51]">
              {copy.howHeading}
            </p>
            <h2 className="text-2xl font-semibold text-slate-900 font-mono">
              Follow the quick steps
            </h2>
            <p className="text-sm text-slate-600 font-mono">
              {copy.howSub}
          </p>
        </div>
          <div className="sm:col-span-2 grid gap-3">
            {copy.steps.map((step) => (
              <div
                key={step.label}
                className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-4 font-mono"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f20a51]/10 text-sm font-bold text-[#f20a51]">
                  {step.label}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-[#f20a51]/10 bg-white/90 p-6 shadow-lg backdrop-blur font-mono">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#f20a51]">FAQ</p>
              <h2 className="text-2xl font-semibold text-slate-900">
                {copy.faqHeading}
              </h2>
            </div>
            <span className="text-sm text-slate-600">
              100% free, no signup needed.
            </span>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {copy.faqItems.map((item) => (
              <div key={item.q} className="py-4">
                <p className="text-base font-semibold text-slate-900">
                  {item.q}
                </p>
                <p className="text-sm text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between font-mono gap-3 rounded-2xl border border-[#f20a51]/10 bg-white/80 px-5 py-4 text-sm text-slate-600 shadow-md backdrop-blur">
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 text-xs font-semibold text-white">
            <Image src={logo} alt="logo" width={46} height={46}/>
            </span>
            <p className="font-semibold text-slate-800 font-mono">Y2mate.in Downloader</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <span>{copy.footerText}</span>
            <span className="hidden sm:inline">{copy.contact}</span>
        </div>
        </footer>
      </main>
    </div>
  );
}
