import { useState, type ReactNode } from "react";
import { labels as copy } from "./labels";
import Orchard from "./Orchard";
import Rotation from "./Rotation";
import { years } from "./harvest";
import "./sprig.css";

// Each step represents a tenfold change. The numbers beside the lines give the exact amounts.
function Trend({
  metric,
  year,
}: {
  metric: "harvest" | "price";
  year: number;
}) {
  const points = years.map((row) => ({
    x: 4 + (row.year - 1) * 27,
    y: 15 - 11 * Math.log10(row[metric] / years[1][metric]),
  }));
  return (
    <svg
      className={`sprig-trend sprig-${metric}`}
      viewBox="0 0 62 30"
      aria-hidden="true"
    >
      <polyline
        points={points.map((p) => `${p.x},${p.y}`).join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      {points.map(({ x, y }, i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={year === i + 1 ? 4 : 2.4}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

type Props = {
  navigation?: ReactNode;
  subtitle?: string;
  passage?: ReactNode;
};

export default function Sprig({ navigation, subtitle, passage }: Props) {
  const [year, setYear] = useState(1);
  const [coin, setCoin] = useState<HTMLButtonElement | null>(null);
  const current = years[year - 1];

  return (
    <main className="sprig-page">
      {navigation}

      <Orchard current={current} subtitle={subtitle} onFlip={setCoin} />
      {coin && (
        <Rotation
          trigger={coin}
          current={current}
          onClose={() => setCoin(null)}
        />
      )}
      <div className="sprig-foot">
        <section aria-label={copy.time} className="sprig-controls">
          <p className="sprig-caption" aria-live="polite">
            {copy.captions[year - 1]}
          </p>
          <div className="sprig-comparison">
            <div className="sprig-timeline">
              <div className="sprig-rail">
                <span
                  style={{
                    width: `${((year - 1) / (years.length - 1)) * 100}%`,
                  }}
                />
                <input
                  type="range"
                  aria-label={copy.time}
                  min={1}
                  max={years.length}
                  value={year}
                  aria-valuetext={copy.year(year)}
                  onChange={(event) =>
                    setYear(event.currentTarget.valueAsNumber)
                  }
                />
              </div>
              {years.map((row) => (
                <button
                  key={row.year}
                  type="button"
                  aria-current={row === current ? "step" : undefined}
                  onClick={() => setYear(row.year)}
                >
                  {copy.year(row.year)}
                </button>
              ))}
            </div>
            <table>
              <colgroup>
                <col className="sprig-labels" />
                <col span={years.length} />
              </colgroup>
              <thead className="sprig-headings">
                <tr>
                  <td />
                  {years.map((row) => (
                    <th key={row.year} scope="col">
                      {copy.year(row.year)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(["harvest", "price"] as const).map((metric) => (
                  <tr key={metric}>
                    <th scope="row">
                      <span>
                        {copy[metric]}
                        <Trend metric={metric} year={year} />
                      </span>
                    </th>
                    {years.map((row) => (
                      <td
                        key={row.year}
                        data-current={row === current || undefined}
                      >
                        {metric === "harvest"
                          ? copy.pears(row.harvest)
                          : `${row.price}sp`}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="sprig-conclusion">
            {copy.conclusion.start}{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://perillacove.com/writing/portals-and-butterflies/#forged-in-fire"
            >
              {copy.conclusion.link}
            </a>{" "}
            {copy.conclusion.end}
          </p>
        </section>
        {passage}
      </div>
    </main>
  );
}
