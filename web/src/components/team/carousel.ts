// The team carousel's movement, ported line by line from today's team/team.js.
//
// What it does:
//  - places the seven cards on a 3D ring, with the chosen card facing you
//  - plays by itself (10 seconds a card), with a progress ring on the profile button
//  - pauses when a card is opened, while the mouse rests on it, while a card has
//    keyboard focus, and whenever the carousel scrolls out of view
//  - swipe or drag, the arrow keys, the profile buttons and the side cards all move it
//  - Escape turns an open card back to the front
//  - links like /#claude open that person's card
//  - in still mode (reduced motion, or "Motion off" in the header) it never plays
//    by itself and cards change without the ring turning or the galaxy opening
//
// Changes from team.js: it honours the site-wide motion switch, it loads the galaxy
// (universe.ts) only when it is about to be needed, and it can be stopped again,
// which Next.js needs when a visitor moves to another page.

import { isStill } from "@/lib/motion";
import type { Signature } from "./universe";

const SECONDS = 10; // how long each card stays when playing by itself

export function startCarousel(team: HTMLElement): () => void {
  const find = <T extends Element>(selector: string) => team.querySelector<T>(selector)!;
  const carousel = find<HTMLElement>(".team-carousel");
  const stage = find<HTMLElement>("#stage");
  const say = find<HTMLElement>("#say");
  const playButton = find<HTMLButtonElement>("#play");
  const chipRow = find<HTMLElement>(".chips");
  const canvas = find<HTMLCanvasElement>("#universe");
  const cards = [...stage.querySelectorAll<HTMLElement>(".card")];
  const chips = [...chipRow.querySelectorAll<HTMLButtonElement>(".chip")];
  const N = cards.length;

  // Every listener below is removed in one go when the carousel stops.
  const stopper = new AbortController();
  const listen = { signal: stopper.signal };
  let stopped = false;

  const mod = (a: number, n: number) => ((a % n) + n) % n;
  cards.forEach((c) =>
    c.style.setProperty("--t", `rgb(${c.dataset.tint!.split(",").map((v) => Math.round(Number(v) * 255))})`),
  );
  const profileIndex = () => cards.findIndex((c) => "#" + c.id === location.hash);
  const initial = Math.max(0, profileIndex());
  let pos = initial; // the card facing you; may be between two while turning
  let at = initial; // the chosen card
  let playing = !isStill() && profileIndex() < 0;
  let held = 0; // seconds the current card has been showing
  let tween = 0; // bumps whenever a new slide starts, so older slides stop
  let drag: { id: number; x: number; y: number; t: number; from: number; on: boolean } | null = null;
  let hover = false;

  /* ---- The galaxy between cards (loaded the first time it's needed) ---- */
  let signature: Signature | null = null;
  let loading: Promise<void> | null = null;
  function loadGalaxy() {
    if (signature || loading || isStill()) return loading;
    loading = import("./universe")
      .then((m) => {
        if (!stopped) signature = m.createSignature(canvas);
      })
      .catch(() => {
        // Without the galaxy the cards still change; nothing else to do.
      });
    return loading;
  }
  function playGalaxy(color: number[]) {
    const play = () =>
      signature?.play({ x: stage.clientWidth / 2, y: stage.clientHeight / 2, color, secs: 1.25, swap() {} });
    if (signature) play();
    else loadGalaxy()?.then(play);
  }

  /* ---- Place every card on the ring ---- */
  const lay = () => {
    const narrow = stage.clientWidth <= 700;
    cards.forEach((c, i) => {
      const d = mod(i - pos + N / 2, N) - N / 2;
      const a = Math.abs(d),
        s = Math.sign(d),
        n = Math.min(a, 1);
      c.style.visibility = a > 2.4 ? "hidden" : "visible";
      c.style.zIndex = String(20 - Math.round(a * 4));
      c.style.transform = `translateX(${s * (n * (narrow ? 78 : 64) + Math.max(0, a - 1) * 26)}%) translateZ(${-n * (narrow ? 210 : 330) - Math.max(0, a - 1) * 240}px) rotateY(${-s * (n * 52 + Math.max(0, a - 1) * 10)}deg)`;
      c.style.setProperty("--dim", Math.min(0.82, a * 0.5).toFixed(3));
    });
  };

  // Flip a card to its back (true) or front (false).
  const turn = (c: HTMLElement, back: boolean) => {
    c.classList.toggle("turned", back);
    c.querySelector<HTMLElement>(".front")!.inert = back;
    c.querySelector<HTMLElement>(".back")!.inert = !back;
    if (back) c.querySelector(".read")!.scrollTop = 0;
  };

  // Mark the chosen card and its profile button. Only the chosen card can be used.
  const mark = () => {
    cards.forEach((c, i) => {
      const on = i === at;
      c.classList.toggle("on", on);
      c.inert = !on;
      turn(c, false);
    });
    chips.forEach((b, i) => b.setAttribute("aria-current", String(i === at)));
  };

  const slide = (to: number, ms: number, ease: (x: number) => number) => {
    const from = pos,
      t0 = performance.now(),
      me = ++tween;
    const step = (t: number) => {
      if (me !== tween || stopped) return;
      const x = Math.min(1, Math.max(0, (t - t0) / ms));
      pos = from + (to - from) * ease(x);
      lay();
      if (x < 1) requestAnimationFrame(step);
      else {
        pos = mod(Math.round(to), N);
        lay();
      }
    };
    requestAnimationFrame(step);
  };
  const soft = (x: number) => x * x * (3 - 2 * x),
    out = (x: number) => 1 - (1 - x) ** 3;

  /* dir: 1 next, -1 previous. The ring turns while the galaxy opens, and the new card gathers out of it */
  function go(i: number, dir: number) {
    i = mod(i, N);
    if (i === at && Math.abs(pos - at) < 0.01) return;
    const was = pos;
    at = i;
    held = 0;
    let d = mod(i - was + N / 2, N) - N / 2;
    if (dir > 0 && d < 0) d += N;
    if (dir < 0 && d > 0) d -= N;
    mark();
    if (isStill()) {
      ++tween;
      pos = i;
      lay();
    } else {
      slide(was + d, 720, soft);
      playGalaxy(cards[i].dataset.tint!.split(",").map(Number));
    }
    if (!playing || isStill()) say.textContent = cards[i].getAttribute("aria-label");
  }

  const show = () => {
    chips[at].style.setProperty("--p", "0");
    playButton.textContent = playing ? "Pause" : "Play";
    stage.classList.toggle("paused", !playing);
    chipRow.classList.toggle("paused", !playing);
  };
  const pause = () => {
    playing = false;
    held = 0;
    show();
  };
  const next = () => {
    pause();
    go(at + 1, 1);
  };
  const prev = () => {
    pause();
    go(at - 1, -1);
  };

  find<HTMLButtonElement>("#next").addEventListener("click", next, listen);
  find<HTMLButtonElement>("#prev").addEventListener("click", prev, listen);
  chips.forEach((b, i) =>
    b.addEventListener(
      "click",
      () => {
        pause();
        go(i, 0);
      },
      listen,
    ),
  );
  playButton.addEventListener(
    "click",
    () => {
      playing = !playing;
      held = 0;
      show();
    },
    listen,
  );

  // "Read my introduction" and "Back to the front"
  cards.forEach((c) => {
    c.querySelector(".open")!.addEventListener(
      "click",
      () => {
        pause();
        turn(c, true);
        c.querySelector<HTMLElement>(".read")!.focus({ preventScroll: true });
      },
      listen,
    );
    c.querySelector(".close")!.addEventListener(
      "click",
      () => {
        turn(c, false);
        held = 0;
        c.querySelector<HTMLElement>(".open")!.focus({ preventScroll: true });
      },
      listen,
    );
  });

  // Keyboard: left and right arrows move, Escape closes an open card.
  team.addEventListener(
    "keydown",
    (e) => {
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key === "Escape" && cards[at].classList.contains("turned"))
        cards[at].querySelector<HTMLElement>(".close")!.click();
      else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const focusCard = stage.contains(document.activeElement);
        const focusChip = document.activeElement?.classList.contains("chip");
        if (e.key === "ArrowRight") next();
        else prev();
        if (focusCard) cards[at].querySelector<HTMLElement>(".open")!.focus({ preventScroll: true });
        if (focusChip) chips[at].focus({ preventScroll: true });
      } else return;
      e.preventDefault();
    },
    listen,
  );

  /* ---- Finger or mouse: the ring follows, then lets go into the transition ---- */
  stage.addEventListener(
    "pointerdown",
    (e) => {
      if (e.button || drag) return;
      if (e.pointerType === "mouse" && (e.target as Element).closest(".read")) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, from: pos, on: false };
    },
    listen,
  );
  stage.addEventListener(
    "pointermove",
    (e) => {
      hover = e.pointerType === "mouse";
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!drag.on) {
        // Only take over once the finger clearly moves sideways, so pages still scroll.
        if (Math.abs(dx) < 9 || Math.abs(dx) < Math.abs(e.clientY - drag.y)) return;
        drag.on = true;
        ++tween;
        drag.from = pos;
        stage.setPointerCapture(e.pointerId);
        stage.classList.add("drag");
      }
      pos = drag.from - dx / (cards[0].offsetWidth * 0.9);
      lay();
    },
    listen,
  );
  const drop = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const D = drag,
      dx = e.clientX - D.x,
      fast = Math.abs(dx) / (e.timeStamp - D.t) > 0.45;
    drag = null;
    stage.classList.remove("drag");
    if (!D.on) return;
    // A drag shouldn't also count as a click on whatever it ended on.
    const suppress = (k: Event) => {
      k.stopPropagation();
      k.preventDefault();
    };
    stage.addEventListener("click", suppress, { capture: true, once: true });
    setTimeout(() => stage.removeEventListener("click", suppress, true), 0);
    if (e.type === "pointerup" && (Math.abs(dx) > cards[0].offsetWidth * 0.2 || (fast && Math.abs(dx) > 24)))
      if (dx < 0) next();
      else prev();
    else slide(at + Math.round((pos - at) / N) * N, 500, out);
  };
  stage.addEventListener("pointerup", drop, listen);
  stage.addEventListener("pointercancel", drop, listen);
  stage.addEventListener("pointerleave", () => (hover = false), listen);

  // A side card can be clicked too.
  stage.addEventListener(
    "click",
    (e) => {
      if ((e.target as Element).closest(".card.on") || e.detail === 0) return;
      const b = cards[at].getBoundingClientRect();
      if (e.clientX > b.right) next();
      else if (e.clientX < b.left) prev();
    },
    listen,
  );

  /* ---- Playing by itself ---- */
  let last = 0,
    visible = false,
    frame = 0;
  const tick = (t: number) => {
    if (!visible || stopped) return;
    const dt = Math.min(0.1, (t - last) / 1000);
    last = t;
    if (playing && isStill()) pause(); // the visitor switched motion off while it played
    const wait =
      !playing ||
      drag ||
      hover ||
      signature?.busy ||
      cards[at].classList.contains("turned") ||
      document.activeElement?.matches?.(".card :focus-visible");
    if (!wait) held += dt;
    if (!wait) chips[at].style.setProperty("--p", Math.min(1, held / SECONDS).toFixed(3));
    if (held >= SECONDS) go(at + 1, 1);
    frame = requestAnimationFrame(tick);
  };
  // Only count down while at least half the carousel is on screen.
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      team.classList.toggle("in-view", visible);
      cancelAnimationFrame(frame);
      if (visible) {
        loadGalaxy(); // get the galaxy ready before the first change
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    },
    { threshold: [0, 0.5] },
  );
  observer.observe(stage);

  /* ---- Old links to a single profile, like /#claude or /team#claude ---- */
  function selectLinkedProfile() {
    const i = profileIndex();
    if (i < 0) return;
    pause();
    go(i, 0);
    team.scrollIntoView({ block: "start", behavior: "instant" });
  }
  addEventListener("hashchange", selectLinkedProfile, listen);

  team.classList.add("interactive");
  const fit = () => {
    carousel.style.setProperty("--stage-height", stage.clientHeight + "px");
    lay();
  };
  const resizer = new ResizeObserver(fit);
  resizer.observe(stage);
  mark();
  fit();
  show();
  if (profileIndex() >= 0) {
    // The browser first jumps to the card itself (it has the same id as the link);
    // a moment later we scroll to the top of the team section so the whole card shows.
    const later = () => setTimeout(() => !stopped && selectLinkedProfile(), 150);
    if (document.readyState === "complete") later();
    else addEventListener("load", later, { ...listen, once: true });
  }

  // Stop everything (called when the visitor leaves the page).
  return () => {
    stopped = true;
    ++tween;
    stopper.abort();
    observer.disconnect();
    resizer.disconnect();
    cancelAnimationFrame(frame);
    signature?.end();
    team.classList.remove("interactive", "in-view");
  };
}
