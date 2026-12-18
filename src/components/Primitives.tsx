import { Modal } from "./modal";
import { useId, useRef, useState, type MouseEventHandler } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mail, Pause, Play, Plus, Volume2, VolumeX, X } from "lucide-react";
import { FOOTER_DATA } from "../data/siteData";
import { AppLink } from "../context/RouterContext";

export function SectionTag({
  label,
  variant = "dark",
}: {
  label: string;
  variant?: "dark" | "blue" | "light";
}) {
  const classes =
    variant === "blue"
      ? "bg-[#0b56b8] text-white"
      : variant === "light"
        ? "bg-[#172238] text-[#f8fafc] border border-white/20"
        : "bg-[#101829] text-[#f8fafc] border border-white/15";

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 text-[11px] font-mono-qt tracking-[0.14em] uppercase ${classes}`}
    >
      <span
        className={`inline-block w-1.5 h-1.5 shrink-0 ${
          variant === "blue" ? "bg-[#7dd3fc]" : "bg-[#38bdf8]"
        }`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}

export function PixelArrowIcon({ className = "w-4 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 14"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M 0 6 L 0 8 L 12 8 L 12 10 L 14 10 L 14 8 L 16 8 L 16 6 L 14 6 L 14 4 L 12 4 L 12 6 Z M 10 2 L 12 2 L 12 4 L 10 4 Z M 10 2 L 8 2 L 8 0 L 10 0 Z M 10 12 L 12 12 L 12 10 L 10 10 Z M 10 12 L 8 12 L 8 14 L 10 14 Z" />
    </svg>
  );
}

export function SplitCtaLink({
  to,
  label,
  variant = "blue",
  size = "md",
  className = "",
  onClick,
}: {
  to: string;
  label: string;
  variant?: "blue" | "dark" | "white";
  size?: "sm" | "md";
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  const padText = size === "sm" ? "px-4 py-2.5 text-[14px]" : "px-5 py-3.5 text-[15px]";
  const padIcon = size === "sm" ? "w-10" : "w-12";

  const theme =
    variant === "dark"
      ? "bg-[#060911] text-[#f8fafc] border border-white/25 hover:bg-[#172238]"
      : variant === "white"
        ? "bg-white text-[#0f172a] border border-slate-300 hover:bg-slate-100"
        : "bg-[#0b56b8] text-white hover:bg-[#084392]";

  const divider = variant === "white" ? "border-slate-300" : "border-white/20";

  return (
    <AppLink
      to={to}
      onClick={onClick}
      className={`group inline-flex items-stretch font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${theme} ${className}`}
    >
      <span className={`inline-flex items-center font-display ${padText}`}>{label}</span>
      <span
        className={`inline-flex items-center justify-center border-l ${divider} ${padIcon} overflow-hidden`}
      >
        <span className="inline-flex transition-transform duration-200 ease-out group-hover:translate-x-1">
          <PixelArrowIcon className="w-4 h-3.5" />
        </span>
      </span>
    </AppLink>
  );
}

export function ResilientImg({
  src,
  alt,
  className = "",
  fallbackTitle,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (failedSrc === src || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#101829] to-[#060911] border border-white/15 text-xs font-mono-qt text-slate-300 p-4 text-center ${className}`}
        role="img"
        aria-label={alt || fallbackTitle || "Visual asset"}
      >
        <span>{fallbackTitle || alt || "Quantira Visual"}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}

export function AmbientVideoPlayer({
  src,
  poster,
  captions,
  caption,
  aspectClass = "aspect-video",
  className = "",
}: {
  src: string;
  poster?: string;
  captions?: string;
  caption: string;
  aspectClass?: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMuted(vid.muted);
  };

  return (
    <div
      className={`group relative overflow-hidden border border-white/20 bg-[#060911] ${aspectClass} ${className}`}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        muted={muted}
        playsInline
        preload="none"
        className="w-full h-full object-cover"
      >
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
      </video>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060911]/90 via-[#060911]/45 to-transparent" />
      <div className="absolute inset-x-3 bottom-3 sm:inset-x-5 sm:bottom-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 bg-[#060911]/90 backdrop-blur-md border border-white/20 px-3 py-1.5 min-w-0">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              playing ? "bg-[#38bdf8]" : "bg-slate-400"
            }`}
            aria-hidden="true"
          />
          <span className="font-mono-qt text-[11px] tracking-wider uppercase text-white truncate">
            {caption}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? `Pause video: ${caption}` : `Play video: ${caption}`}
            className="w-11 h-11 bg-[#060911]/90 hover:bg-[#0b56b8] border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? `Unmute video: ${caption}` : `Mute video: ${caption}`}
            className="w-11 h-11 bg-[#060911]/90 hover:bg-[#0b56b8] border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}

export function VideoModal({
  youtubeId,
  localVideoSrc,
  title,
  captions,
  onClose,
}: {
  youtubeId: string | null;
  localVideoSrc?: string | null;
  title?: string;
  captions?: string;
  onClose: () => void;
}) {
  if (!youtubeId && !localVideoSrc) return null;

  const label = title || "Quantira video";
  return (
    <Modal label={label} onClose={onClose}>
      <div className="w-full max-w-4xl max-h-[90dvh] overflow-auto bg-[#0b111e] border border-white/25">
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/15">
          <p className="font-display font-medium text-white">{label}</p>
          <button type="button" onClick={onClose} aria-label="Close video modal"
            className="inline-flex items-center justify-center w-11 h-11 hover:bg-white/10">
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <div className="aspect-video w-full bg-[#060911]">
          {localVideoSrc ? (
            <video src={localVideoSrc} controls playsInline preload="metadata" className="w-full h-full">
              {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
            </video>
          ) : (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
              title={label}
              className="w-full h-full border-0"
              allowFullScreen
            />
          )}
        </div>
      </div>
    </Modal>
  );
}

export function VideoPlayTrigger({
  thumbnail,
  alt,
  label,
  badge = "WATCH VIDEO",
  onPlay,
  className = "",
}: {
  thumbnail: string;
  alt: string;
  label: string;
  badge?: string;
  onPlay: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={label}
      className={`group relative block w-full overflow-hidden bg-[#101829] border border-white/20 cursor-pointer ${className}`}
    >
      <ResilientImg
        src={thumbnail}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-[#060911]/45 group-hover:bg-[#060911]/60 transition-colors flex flex-col items-center justify-center gap-3">
        <span className="relative inline-flex items-center justify-center w-14 h-14 bg-[#0b56b8] text-white border border-white/30 shadow-lg transition-transform duration-200 group-hover:scale-110">
          <Play className="w-6 h-6 fill-current ml-0.5" />
        </span>
        <span className="px-3 py-1 bg-[#060911]/90 border border-white/25 font-mono-qt text-[10px] tracking-[0.16em] uppercase text-[#f8fafc]">
          {badge}
        </span>
      </div>
    </button>
  );
}

export interface FaqEntry {
  q: string;
  a: string;
  category?: string;
}

export function FaqAccordionList({
  items,
  theme = "dark",
  defaultOpenIndex = 0,
}: {
  items: FaqEntry[];
  theme?: "dark" | "light";
  defaultOpenIndex?: number | null;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(defaultOpenIndex);
  const baseId = useId();

  return (
    <div className="space-y-3.5">
      {items.map((faq, idx) => {
        const isOpen = openIdx === idx;
        const triggerId = `${baseId}-trigger-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div
            key={faq.q}
            className={`overflow-hidden border transition-colors duration-200 ${
              theme === "dark"
                ? isOpen
                  ? "border-[#38bdf8] bg-[#101829]"
                  : "border-white/15 bg-[#0b111e] hover:border-white/35"
                : isOpen
                  ? "border-[#0b56b8] bg-slate-50"
                  : "border-slate-300 bg-white hover:border-slate-500"
            }`}
          >
            <button
              id={triggerId}
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className={`w-full px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer transition-colors ${
                isOpen
                  ? "bg-[#0b56b8] text-white"
                  : theme === "dark"
                    ? "text-[#f8fafc] hover:bg-white/[0.04]"
                    : "text-[#0f172a] hover:bg-slate-50"
              }`}
            >
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <span
                  className={`font-mono-qt text-xs tabular-nums shrink-0 mt-1 sm:mt-0 px-2 py-0.5 ${
                    isOpen
                      ? "bg-[#060911]/35 text-white"
                      : theme === "dark"
                        ? "bg-[#172238] text-[#7dd3fc] border border-white/15"
                        : "bg-[#0b56b8]/10 text-[#0b56b8]"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-base sm:text-lg font-medium leading-snug">
                  {faq.q}
                </span>
              </div>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={`shrink-0 w-9 h-9 flex items-center justify-center border ${
                  isOpen
                    ? "border-white/35 bg-[#060911]/35 text-white"
                    : theme === "dark"
                      ? "border-white/20 bg-[#172238] text-white"
                      : "border-slate-300 bg-slate-100 text-[#0f172a]"
                }`}
                aria-hidden="true"
              >
                <Plus className="w-4 h-4" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div
                    className={`px-4 py-4 sm:px-6 sm:py-5 text-sm sm:text-[15px] leading-relaxed border-t ${
                      theme === "dark"
                        ? "text-slate-200 border-white/15 bg-[#101829]"
                        : "text-slate-700 border-slate-200 bg-slate-50"
                    }`}
                  >
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function QuickContactWidget() {
  return (
    <a
      href={`mailto:${FOOTER_DATA.email}`}
      aria-label="Email Quantira"
      title="Email Quantira"
      className="fixed bottom-4 right-4 z-40 grid size-11 place-items-center border border-white/25 bg-[#101829] text-white shadow-lg transition-colors hover:border-[#38bdf8] hover:bg-[#0b56b8] sm:bottom-5 sm:right-5"
    >
      <Mail className="size-5" aria-hidden="true" />
    </a>
  );
}
