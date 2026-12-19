"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { inauguration } from "@/lib/media";
import { dignitaries, inaugurationEvent as ev } from "@/lib/inauguration";
import { Section, SectionLabel } from "@/components/ui/Section";
import { TransitionLink } from "@/components/layout/PageTransition";

/** How long each photograph is held before the next one fades in. */
const HOLD_MS = 3500;
/**
 * How many photographs either side of the current one stay mounted.
 *
 * All 39 are never in the document at once: that is 8 MB of decoded image
 * for a section most visitors scroll past. Two either side is enough for
 * the outgoing frame to finish its cross-fade and for the next one to have
 * been fetched before it is called for; the browser's cache makes a
 * revisit instant.
 */
const WINDOW = 2;
/** A swipe shorter than this is a tap or a scroll, not a page turn. */
const SWIPE_PX = 44;

const QUIET = "(prefers-reduced-motion: reduce)";
function subscribeMotion(onChange: () => void) {
  const mq = window.matchMedia(QUIET);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * The website inauguration, on the home page.
 *
 * A slideshow of the ceremony on the left and the record of it on the
 * right: what the day was, who attended, and the way through to the full
 * set in the gallery. The photographs are the same ones the gallery's
 * Website Inauguration group is built from — lib/media/inauguration — and
 * the wording and the guest list are lib/inauguration.
 *
 * The split is 58/42 from 1280 up, where there is room for it. Between
 * 1024 and 1280 — an iPad in landscape, a small laptop — it evens out to
 * 50/50: at 58/42 the four designations wrapped to three lines each in a
 * 420px column. Anything narrower, and any screen taller than it is wide,
 * stacks with the photographs first. See the `split` variants in
 * globals.css for why orientation is part of that and not just width.
 */
export default function InaugurationFeature() {
  return (
    <Section id="inauguration" label="Website inauguration" className="bg-ink">
      <div className="grid items-center gap-12 split:grid-cols-12 split-wide:gap-16">
        <div className="split:col-span-6 split-wide:col-span-7">
          <Slideshow />
        </div>

        <div className="split:col-span-6 split-wide:col-span-5">
          <SectionLabel>{ev.eyebrow}</SectionLabel>

          <h2
            data-split
            className="mt-7 text-[clamp(1.75rem,1.2rem+1.9vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-bone text-balance"
          >
            {ev.title}
          </h2>

          <p
            data-reveal="up"
            className="mt-5 max-w-prose text-[clamp(0.9375rem,0.88rem+0.22vw,1.0625rem)] leading-[1.65] text-mist"
          >
            The official website of BSM Security and Outsource Services was inaugurated on{" "}
            <time dateTime={ev.dateISO} className="font-semibold text-bone">
              {ev.date}
            </time>{" "}
            in the esteemed presence of distinguished dignitaries, marking an important milestone
            in the organisation&rsquo;s journey.
          </p>

          <p
            data-reveal="up"
            className="mt-9 flex items-center gap-3 font-mono text-[10px] uppercase leading-[1.4] tracking-[0.18em] text-brass"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brass" aria-hidden="true" />
            {ev.presenceLabel}
          </p>

          {/* A list, because that is what it is: four names of equal weight.
              Hairlines rather than cards — four bordered boxes in a column
              read as a menu, and this is a record of who was present. */}
          <ul className="mt-5">
            {dignitaries.map((d) => (
              <li
                key={d.name}
                data-reveal="up"
                className="border-t border-line py-4 last:border-b sm:py-[1.125rem]"
              >
                <p className="font-display text-[clamp(1rem,0.95rem+0.2vw,1.125rem)] font-semibold leading-snug text-bone">
                  {d.name}
                </p>
                {d.roles.map((role) => (
                  <p
                    key={role}
                    className="mt-1 text-[clamp(0.8125rem,0.78rem+0.14vw,0.875rem)] leading-[1.5] text-mist"
                  >
                    {role}
                  </p>
                ))}
              </li>
            ))}
          </ul>

          <p
            data-reveal="up"
            className="mt-8 border-l-2 border-brass/70 bg-gradient-to-r from-brass/[0.07] to-transparent py-3 pl-4 pr-3 text-[clamp(0.875rem,0.84rem+0.16vw,0.9375rem)] leading-[1.6] text-bone"
          >
            {ev.closing}
          </p>

          <TransitionLink
            href={ev.galleryHref}
            data-reveal="up"
            className="group mt-8 inline-flex items-center gap-3 border-b border-brass/35 pb-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-brass transition-colors duration-300 hover:border-brass hover:text-brass-lit"
          >
            {ev.galleryCta}
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </TransitionLink>
        </div>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */

/**
 * The ceremony, one photograph at a time.
 *
 * Every frame is 3:2 and the window is 3:2, so a photograph is shown whole:
 * nobody standing at the edge of a group is cropped out of it.
 *
 * Under reduced motion it does not play by itself and the frames cut rather
 * than dissolve; the arrows, the keyboard and a swipe still work. The
 * play/pause control is always there, because content that moves on its own
 * must be stoppable.
 */
function Slideshow() {
  const total = inauguration.length;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const touchX = useRef<number | null>(null);
  const touchY = useRef(0);

  /* Whether the visitor has asked for less motion. Through the store rather
     than an effect: it is state the browser owns, not this component, and
     reading it in an effect would mean a second render for everyone. The
     server snapshot is false — it has no window to ask — and the client
     corrects it on hydration, before the first turn of the slideshow. A
     change to the setting is picked up without a reload. */
  const still = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(QUIET).matches,
    () => false,
  );

  const go = useCallback(
    (step: number) => setIndex((i) => (i + step + total) % total),
    [total],
  );

  /* Autoplay: a single timer, restarted whenever the index changes, so a
     photograph reached by hand is held for its full turn rather than the
     remainder of the previous one's. It stops while a pointer is over the
     slideshow or the keyboard is inside it, and while the pause button or
     the visitor's reduced-motion setting says so. */
  const [hovered, setHovered] = useState(false);
  const running = playing && !hovered && !still;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => go(1), HOLD_MS);
    return () => window.clearTimeout(t);
  }, [running, index, go]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

  /* A swipe turns the page; a drag down the screen is left alone, so the
     slideshow never swallows a scroll. */
  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
    touchY.current = e.touches[0].clientY;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    const dy = e.changedTouches[0].clientY - touchY.current;
    touchX.current = null;
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(dy)) return;
    go(dx < 0 ? 1 : -1);
  };

  const near = (i: number) => {
    const d = Math.abs(i - index);
    return Math.min(d, total - d) <= WINDOW;
  };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Photographs of the website inauguration ceremony"
      tabIndex={0}
      onKeyDown={onKey}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHovered(false);
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      /* Never taller than about three quarters of the screen. The cap is
         written as a width because the frame's height follows its width:
         on a phone held sideways the photograph was half as tall again as
         the screen, so one frame could not be seen at once. On every
         upright screen and every desktop it is far above the width the
         column gives, and so does nothing. */
      className="group/show relative mx-auto max-w-[calc(74svh*1.5)] rounded-[1.5rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/60 focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
    >
      {/* 3:2, the shape of every frame in the set, so the window never has to
          crop one. The ratio is on the box, so nothing shifts as the
          photographs arrive. */}
      <div className="frame relative aspect-[3/2] w-full overflow-hidden bg-void">
        {inauguration.map((shot, i) => {
          if (!near(i)) return null;
          const current = i === index;
          return (
            <img
              key={shot.src}
              src={shot.src}
              alt={current ? shot.alt : ""}
              aria-hidden={current ? undefined : true}
              /* The first frame is what the section opens on, so it is
                 fetched with the page rather than when it scrolls into
                 view; the rest arrive as their turn approaches. */
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "low"}
              decoding="async"
              draggable={false}
              className={`absolute inset-0 h-full w-full select-none object-cover ${
                still ? "" : "transition-opacity duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
              } ${current ? "opacity-100" : "opacity-0"}`}
            />
          );
        })}

        {/* A floor under the controls, so a white shirt in the photograph
            never leaves the arrows unreadable. */}
        <span
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-void/85 via-void/35 to-transparent"
          aria-hidden="true"
        />

        <SlideButton side="left" onClick={() => go(-1)} label="Previous photograph" />
        <SlideButton side="right" onClick={() => go(1)} label="Next photograph" />

        {/* Counter and pause, over the foot of the photograph. */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-4 sm:p-5">
          <p className="font-mono text-[11px] tracking-[0.16em] text-bone">
            <span className="text-brass">{String(index + 1).padStart(2, "0")}</span>
            <span className="text-bone/50"> / {total}</span>
          </p>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing && !still ? "Pause the slideshow" : "Play the slideshow"}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-void/50 text-bone backdrop-blur-sm transition-colors duration-300 hover:border-brass hover:text-brass"
          >
            {playing && !still ? (
              <Pause className="h-3.5 w-3.5" strokeWidth={1.75} />
            ) : (
              <Play className="h-3.5 w-3.5 translate-x-px" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Where you are in the set: one tick per photograph. Decorative — the
          arrows, a swipe and the arrow keys are the controls, and 39 ticks
          would be 6px apart, far too fine to aim at. */}
      <div className="mt-4 flex items-center gap-[3px]" aria-hidden="true">
        {inauguration.map((shot, i) => (
          <span
            key={shot.src}
            className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${
              i === index ? "bg-brass" : i < index ? "bg-brass/30" : "bg-white/10"
            }`}
          />
        ))}
      </div>

      {/* Announced to a screen reader on each change; the photographs
          themselves are decorative to it while they move. */}
      <p className="sr-only" aria-live="polite">
        Photograph {index + 1} of {total}. {inauguration[index].alt}
      </p>
    </div>
  );
}

function SlideButton({
  side,
  onClick,
  label,
}: {
  side: "left" | "right";
  onClick: () => void;
  label: string;
}) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-void/50 text-bone backdrop-blur-sm transition-[color,border-color,opacity] duration-300 hover:border-brass hover:text-brass focus-visible:opacity-100 sm:h-12 sm:w-12 lg:opacity-0 lg:group-hover/show:opacity-100 lg:group-focus-within/show:opacity-100 ${
        side === "left" ? "left-3 sm:left-4" : "right-3 sm:right-4"
      }`}
    >
      <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
    </button>
  );
}
