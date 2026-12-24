import { useEffect, useState } from "react";
import { labels } from "./labels";
import Valley from "./Valley";
import Pear from "./Pear";
import SprigIcon from "./SprigIcon";
import { savings, shares, years, type Harvest } from "./harvest";
import "./orchard.css";

const copy = labels;

function Fruit({ count }: { count: number }) {
  const columns = count === 10 ? 5 : Math.sqrt(count);
  const rows = count / columns;
  const size = Math.min(158, 248 / columns, 170 / rows);
  return (
    <g key={count}>
      {Array.from({ length: count }, (_, i) => {
        const x = 200 + ((i % columns) - (columns - 1) / 2) * size;
        const y = 143 + (Math.floor(i / columns) - (rows - 1) / 2) * size;
        return (
          <g
            key={i}
            transform={`translate(${x} ${y}) rotate(${count === 1 ? 0 : i % 2 ? 6 : -6}) scale(${size / (count === 1 ? 160 : 180)})`}
          >
            <use
              className="sprig-fruit"
              href={count === 1 ? "#sprig-pear" : "#sprig-small-pear"}
              style={{ animationDelay: `${(i * 460) / count}ms` }}
            />
          </g>
        );
      })}
    </g>
  );
}

export function Balance({ power }: { power: number }) {
  return (
    <>
      <span>{copy.savings(savings)}</span>
      <strong>{copy.pears(power)}</strong>
    </>
  );
}

export default function Orchard({
  current,
  preview = false,
  subtitle = copy.subtitle,
  onFlip,
}: {
  current: Harvest;
  preview?: boolean;
  subtitle?: string;
  onFlip?: (coin: HTMLButtonElement) => void;
}) {
  const { year, power } = current;
  const Heading = preview ? "h2" : "h1";
  return (
    <div className="sprig-orchard" data-preview={preview || undefined}>
      <Valley year={year} />
      <header>
        <Heading>
          <span className="sprig-coin">
            <SprigIcon />
          </span>
          {copy.title}
        </Heading>
        {!preview && <p>{subtitle}</p>}
      </header>
      <div className="sprig-wheel">
        <svg aria-hidden="true" viewBox="0 0 400 400">
          <defs>
            <Pear />
            <radialGradient id="sprig-enamel" cx=".5" cy=".36" r=".64">
              <stop stopColor="#215174" />
              <stop offset=".54" stopColor="#15334c" />
              <stop offset="1" stopColor="#161e32" />
            </radialGradient>
            <linearGradient id="sprig-rim" x1="0" y1="1" x2="1" y2="0">
              <stop stopColor="var(--sprig-blue)" />
              <stop offset=".35" stopColor="#8ddfff" />
              <stop offset=".75" stopColor="#ff979d" />
              <stop offset="1" stopColor="var(--sprig-red)" />
            </linearGradient>
          </defs>
          <g id="sprig-obverse">
            <g id="sprig-bezel">
              <circle
                cx="200"
                cy="200"
                r="193"
                fill="url(#sprig-enamel)"
                stroke="url(#sprig-rim)"
                strokeWidth="3.5"
              />
              <g fill="none" stroke="url(#sprig-rim)" opacity=".9">
                <circle cx="200" cy="200" r="171" />
                <circle
                  cx="200"
                  cy="200"
                  r="184"
                  strokeWidth="9"
                  pathLength={shares}
                  strokeDasharray=".16 .84"
                  transform="rotate(-90.29 200 200)"
                />
              </g>
            </g>
            <path
              d="M200 9v21"
              stroke="var(--sprig-red)"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <circle cx="200" cy="19" r="4" fill="#ffe3b6" />
            <text
              x="200"
              y="51"
              fill="#ffb9b0"
              fontSize="17"
              textAnchor="middle"
            >
              {100 / shares}%
            </text>
            <Fruit count={power} />
          </g>
        </svg>
        <output
          className="sprig-balance"
          aria-live={preview ? "off" : "polite"}
        >
          <Balance power={power} />
        </output>
        {onFlip && (
          <button
            type="button"
            className="sprig-flip"
            aria-label={copy.flip}
            aria-haspopup="dialog"
            onClick={(event) => onFlip(event.currentTarget)}
          >
            <span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                stroke="currentColor"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M3 12a9 7 0 0 1 16-4l2 3m0-5v5h-5M21 13a9 7 0 0 1-16 4l-2-3m0 5v-5h5" />
              </svg>
              {copy.flipHint}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

export function Preview() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (
      index === years.length - 1 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = window.setTimeout(() => setIndex(index + 1), 2100);
    return () => clearTimeout(timer);
  }, [index]);
  return <Orchard current={years[index]} preview />;
}
