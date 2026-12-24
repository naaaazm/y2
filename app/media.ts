import type { ErrorKey } from "./copy";

const VIDEO = ["mp4", "webm", "mov", "m4v", "ogv"];
const AUDIO = ["mp3", "m4a", "ogg", "wav", "aac", "flac", "opus"];

export type Media = {
  url: string;
  name: string;
  ext: string;
  kind: "video" | "audio";
  duration: number;
  width: number;
  height: number;
};

export class MediaError extends Error {
  constructor(public key: ErrorKey) {
    super(key);
  }
}

/** Reads a direct media link with the browser's own player. No server involved. */
export function inspectLink(input: string): Promise<Media> {
  let url: URL;
  try {
    url = new URL(input.trim());
  } catch {
    return Promise.reject(new MediaError("invalid"));
  }
  if (!/^https?:$/.test(url.protocol)) return Promise.reject(new MediaError("invalid"));

  const rawName = url.pathname.split("/").pop() ?? "";
  let name = rawName;
  try {
    name = decodeURIComponent(rawName);
  } catch {
    // Keep the raw name when it holds a stray percent sign.
  }
  const ext = name.includes(".") ? name.split(".").pop()!.toLowerCase() : "";
  const kind = VIDEO.includes(ext) ? "video" : AUDIO.includes(ext) ? "audio" : null;
  if (!kind) return Promise.reject(new MediaError("page"));

  return new Promise((resolve, reject) => {
    const el = document.createElement(kind);
    const finish = (done: () => void) => {
      clearTimeout(timer);
      el.onloadedmetadata = el.onerror = null;
      done();
      el.removeAttribute("src");
      el.load();
    };
    const timer = setTimeout(() => finish(() => reject(new MediaError("unreadable"))), 20000);
    el.preload = "metadata";
    el.onerror = () => finish(() => reject(new MediaError("unreadable")));
    el.onloadedmetadata = () =>
      finish(() =>
        resolve({
          url: url.href,
          name,
          ext,
          kind,
          duration: el.duration,
          width: el instanceof HTMLVideoElement ? el.videoWidth : 0,
          height: el instanceof HTMLVideoElement ? el.videoHeight : 0,
        }),
      );
    el.src = url.href;
  });
}

/** Throws when the host blocks cross-origin reads. */
export async function saveMedia(media: Media) {
  const res = await fetch(media.url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const href = URL.createObjectURL(await res.blob());
  const a = document.createElement("a");
  a.href = href;
  a.download = media.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(href), 10000);
}

export function formatDuration(seconds: number) {
  if (!Number.isFinite(seconds)) return "–";
  const s = Math.round(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}
