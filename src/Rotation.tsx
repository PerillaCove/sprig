import { useEffect, useRef, useState } from "react";
import { labels } from "./labels";
import { Balance } from "./Orchard";
import { savings, type Harvest } from "./harvest";
import Reverse from "./Reverse";
import "./rotation.css";

const copy = labels.rotation;

// One holder at a time. Work can finish without another payment.
const story = [
  { event: "start", holder: "you" },
  { event: "loan", holder: "grower" },
  { event: "wheel", holder: "craftsman" },
  { event: "garden", holder: "craftsman" },
  { event: "firstSale", holder: "grower" },
  { event: "railway", holder: "builder" },
  { event: "train", holder: "builder" },
  { event: "secondSale", holder: "grower" },
  { event: "repayment", holder: "you" },
] as const;
export type Holder = (typeof story)[number]["holder"];

type Props = {
  trigger: HTMLButtonElement;
  current: Harvest;
  onClose: () => void;
};

function turnFrames(
  trigger: HTMLButtonElement,
  coin: HTMLSpanElement,
): Keyframe[] {
  const front = trigger.getBoundingClientRect();
  const back = coin.parentElement!.getBoundingClientRect();
  const x = front.left - back.left + (front.width - back.width) / 2;
  const y = front.top - back.top + (front.height - back.height) / 2;
  // Let the hover tilt settle by the time the coin is edge-on.
  // Explicit visibility keeps WebKit from showing the SVG in reverse.
  return [
    {
      transform: `translate(${x}px,${y}px) perspective(1200px) rotateY(0deg) scale(${front.height / back.height})`,
      rotate: getComputedStyle(trigger.parentElement!).rotate,
      "--front": "visible",
      "--back": "hidden",
    },
    { rotate: "none" },
    {
      transform: "translate(0,0) perspective(1200px) rotateY(180deg) scale(1)",
      rotate: "none",
      "--front": "hidden",
      "--back": "visible",
    },
  ];
}

export default function Rotation({ trigger, current, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const disc = useRef<HTMLSpanElement>(null);
  const turn = useRef<Animation | null>(null);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const { event, holder } = story[step];
  const previous = story[step - 1]?.holder;
  const complete = step === story.length - 1;
  const built = story.slice(0, step + 1).map((moment) => moment.event);

  function flipBack() {
    const animation = turn.current;
    if (!animation) return onClose();
    if (animation.playbackRate < 0) return;
    // The viewport or hover state may have changed during the story.
    if (
      animation.playState === "finished" &&
      animation.effect instanceof KeyframeEffect
    )
      animation.effect.setKeyframes(turnFrames(trigger, disc.current!));
    setPaused(true);
    dialog.current?.setAttribute("data-closing", "");
    animation.onfinish = onClose;
    animation.reverse();
  }

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    element.focus({ preventScroll: true });
    return () => {
      element.close();
      trigger.focus({ preventScroll: true });
    };
  }, [trigger]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const coin = disc.current!;
    const flip = coin.animate(turnFrames(trigger, coin), {
      duration: 940,
      easing: "cubic-bezier(.34,.04,.18,1)",
      fill: "both",
    });
    turn.current = flip;
    return () => flip.cancel();
  }, [trigger]);

  useEffect(() => {
    if (paused || complete) return;
    const timer = window.setTimeout(() => setStep(step + 1), 3000);
    return () => clearTimeout(timer);
  }, [paused, complete, step]);

  const control = complete ? copy.replay : paused ? copy.resume : copy.pause;
  return (
    <dialog
      onCancel={(event) => {
        event.preventDefault();
        flipBack();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } =
          event.currentTarget.getBoundingClientRect();
        const { clientX, clientY } = event;
        if (
          clientX < left ||
          clientX > right ||
          clientY < top ||
          clientY > bottom
        )
          flipBack();
      }}
      ref={dialog}
      className="sprig-story"
      aria-label={copy.title}
    >
      <a
        className="sprig-story-title"
        href="https://perillacove.com/writing/integrated-rotation/"
        target="_blank"
        rel="noopener noreferrer"
      >
        {copy.title}
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M4 16 16 4M5 4h11v11" />
        </svg>
      </a>
      <button
        type="button"
        className="sprig-medal"
        aria-label={copy.back}
        onClick={flipBack}
      >
        <span ref={disc} className="sprig-turn" aria-hidden="true">
          <span className="sprig-obverse">
            <svg viewBox="0 0 400 400">
              <use href="#sprig-obverse" />
            </svg>
            <span className="sprig-balance">
              <Balance power={current.power} />
            </span>
          </span>
          <span className="sprig-reverse">
            <Reverse
              holder={holder}
              wheel={built.includes("wheel")}
              garden={built.includes("garden")}
              railway={built.includes("railway")}
              train={built.includes("train")}
            />
          </span>
        </span>
      </button>
      <div className="sprig-tale">
        <div aria-live="polite" aria-atomic="true">
          <output>
            {previous && holder !== previous && (
              <>
                {copy[previous]} <span>→</span>
              </>
            )}
            <b>{savings}sp</b>
            <span>{previous && holder !== previous ? "→" : "·"}</span>
            {copy[holder]}
          </output>
          <p>{copy[event]}</p>
        </div>
        <div className="sprig-progress">
          <button
            type="button"
            aria-label={control}
            onClick={() => {
              if (complete) {
                setStep(0);
                setPaused(false);
              } else setPaused(!paused);
            }}
          >
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              aria-hidden="true"
              fill="currentColor"
            >
              {complete ? (
                <path
                  d="M4 10a8 8 0 1 1 1 7M4 4v6h6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              ) : (
                <path
                  d={paused ? "M6 3v18l14-9Z" : "M6 4h4v16H6zm8 0h4v16h-4z"}
                />
              )}
            </svg>
          </button>
          {story.map(({ event }, i) => (
            <button
              key={event}
              aria-label={copy[event]}
              type="button"
              aria-current={i === step ? "step" : undefined}
              data-past={i < step || undefined}
              onClick={() => {
                setPaused(true);
                setStep(i);
              }}
            >
              <i />
            </button>
          ))}
          <button
            type="button"
            aria-label={copy.next}
            disabled={complete}
            onClick={() => {
              setPaused(true);
              setStep(step + 1);
            }}
          >
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m9 5 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      <button type="button" className="sprig-return" onClick={flipBack}>
        {copy.back}
      </button>
    </dialog>
  );
}
