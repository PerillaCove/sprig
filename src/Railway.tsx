import { memo } from "react";

const track = "M0 393Q300 539 600 393";

const Express = memo(function Express() {
  return (
    <g className="sprig-express">
      <defs>
        <linearGradient id="sprig-car" x2="0" y2="1">
          <stop stopColor="#ffeded" />
          <stop offset=".32" stopColor="white" />
          <stop offset=".8" stopColor="#d7eff9" />
          <stop offset="1" stopColor="#91bdde" />
        </linearGradient>
        <linearGradient id="sprig-stripe">
          <stop stopColor="var(--sprig-blue)" />
          <stop offset="1" stopColor="var(--sprig-red)" />
        </linearGradient>
        <g id="sprig-carriage">
          <rect x="254" y="433" width="92" height="21" fill="#10253c" />
          <rect
            x="257"
            y="428"
            width="86"
            height="31"
            rx="4"
            fill="url(#sprig-car)"
          />
          <rect x="257" y="434" width="86" height="12" fill="#132e50" />
          <path d="M258 451h84" stroke="var(--sprig-blue)" strokeWidth="4" />
          {Array.from({ length: 6 }, (_, i) => (
            <rect
              key={i}
              x={262 + i * 13}
              y="436"
              width="10"
              height="7"
              rx="1.6"
              fill={i % 3 ? "#95dbea" : "#ffdea0"}
            />
          ))}
          <path d="M259 429h82" stroke="#ffdaae" strokeWidth="2" />
        </g>
        <g id="sprig-nose">
          <path
            fill="url(#sprig-car)"
            d="M259 428H300C330 428 332 443 360 449Q375 459 351 459H259Q256 459 256 456V431Q256 428 259 428Z"
          />
          <path
            fill="#152845"
            d="M256 434H300L307 446H256ZM307 431C332 431 329 445 357 449L327 448Q320 436 307 431"
          />
          <path d="M319 435l13 10 11 2Z" fill="#64b6d9" />
          <path
            fill="url(#sprig-stripe)"
            d="M256 449H312L329 454 356 455H304L288 453H256Z"
          />
          <path
            stroke="#a7eff9"
            strokeWidth="6"
            strokeDasharray="10 4"
            d="M262 440h39"
          />
          <path
            d="M357 452l6 1"
            strokeWidth="3"
            stroke="#fffbcb"
            strokeLinecap="round"
          />
        </g>
      </defs>
      <use
        href="#sprig-nose"
        transform="rotate(12 300 -196) translate(600 0) scale(-1 1)"
      />
      <use href="#sprig-carriage" transform="rotate(4 300 -196)" />
      <use href="#sprig-carriage" transform="rotate(-4 300 -196)" />
      <use href="#sprig-nose" transform="rotate(-12 300 -196)" />
    </g>
  );
});

export const Bridge = memo(function Bridge({ train }: { train: boolean }) {
  return (
    <g className="sprig-arrive">
      <path
        fill="#1a354d"
        d="M36 406Q300 530 564 406V560H479V485Q452 437 423 495V560H405V506Q382 446 354 506V560H332V513C332 471 268 471 268 513V560H246V506Q218 446 195 506V560H177V495Q148 437 121 485V560H36Z"
      />
      <path
        d="M188 524V506C191 455 252 454 252 506V552M262 542V513C262 463 338 463 338 513V542M348 552V506C348 454 409 455 412 506V524"
        fill="none"
        strokeWidth="6"
        stroke="#bd9480"
      />
      <path d={track} stroke="#162d47" strokeWidth="21" fill="none" />
      <path d={track} stroke="#78afc3" strokeWidth="8" fill="none" />
      <path
        d={track}
        stroke="#ffe39e"
        strokeWidth="4"
        strokeDasharray="5 10"
        fill="none"
      />
      {train && <Express />}
    </g>
  );
});
