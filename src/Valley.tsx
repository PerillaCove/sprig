import { memo } from "react";

// Repeated plants share a silhouette. A fixed sequence keeps the planting
// and the highlights in the same place as the harvest changes.
const scatter = (i: number) =>
  (((Math.sin(i * 12.9898 + 9) * 43758.5453) % 1) + 1) % 1;

function Shore() {
  return (
    <>
      <defs>
        <g id="sprig-rock">
          <path
            d="M-94 0l8-25 36-18 83-5 45 15L95 0 35 6-58 5Z"
            fill="#263c45"
          />
          <path d="M-88-25l38-18 83-5 45 15-39 6-57-3-36 9Z" fill="#a88673" />
          <path
            d="M-88-25l34 4 36-9-9 17-60 8ZM-19-10l55-12 35 4-14 9-51 5Z"
            fill="#51616a"
          />
          <path
            d="M-64-36l21-9 60-3 16-5 42 18-54-4-27 5-17-4Z"
            fill="#648442"
          />
          <path
            d="M-81-27l30 3 37-10M48-28l31-4 9 19"
            stroke="#edaf87"
            strokeWidth="2"
            fill="none"
          />
        </g>
        <g id="sprig-crown">
          <path
            d="M-46-6q-16-24 3-34t23-18Q-7-82 21-60q28-8 32 22Q76-20 57-7Q22 1 3-5-13 9-25-4Z"
            fill="#12483c"
          />
          <path
            d="M-54-21q0-19 22-26 4-18 32-20 14-3 22 9Q52-64 54-36L42-42 31-35 19-41 4-26-11-30-23-20-38-29Z"
            fill="#417b44"
          />
          <path
            d="M-39-42Q-12-85 21-57L6-56 1-47-11-50-17-39-26-43Z"
            fill="#96a73c"
          />
          <path fill="#c0b645" d="M-42-32l6-10 6 2-1 6ZM24-54l16 2 4 6-13 1Z" />
        </g>
        <g id="sprig-tree">
          <path
            d="M-14 0Q-3-30-9-47L-42-93l32 26-3-58L0-76l29-42-22 48L47-85 5-55Q1-18 16 1Z"
            fill="#3b3031"
          />
          <path d="M4 0Q-4-33 0-62L-9-97-4-57-4-18Z" fill="#996244" />
          <use href="#sprig-crown" transform="translate(-43 -71) scale(.79)" />
          <use href="#sprig-crown" transform="translate(32 -67) scale(.95)" />
          <use href="#sprig-crown" transform="translate(-12 -98) scale(.98)" />
        </g>
      </defs>
      {[0, 1].map((side) => (
        <g key={side} transform={side ? "translate(1600 0) scale(-1 1)" : ""}>
          <path fill="#134b46" d="M0 375Q102 360 289 501L546 566 547 581H0Z" />
          <path
            fill="#79a542"
            d="M0 488Q146 475 355 535T565 584Q244 547 0 581Z"
          />
          {Array.from({ length: 19 }, (_, i) => (
            <use
              key={i}
              href="#sprig-tree"
              transform={`translate(${530 - i * 30} ${565 - i * 5}) scale(${(0.3 + i * 0.075) * (0.69 + 0.45 * scatter(i + side * 8))})`}
            />
          ))}
          <path
            d="M0 548Q202 527 296 584L462 603 396 647 224 707 0 760Z"
            fill="#193f3b"
          />
          <path fill="#9dbe63" d="M0 512Q170 519 321 573L233 580 6 540Z" />
          <path
            fill="#83e4d8"
            opacity=".65"
            d="M0 794v-52L432 621 355 589 598 582 406 604 489 618 397 672Z"
          />
          {[
            [525, 578, 0.77],
            [411, 589, 0.96],
            [311, 583, 1.16],
            [223, 592, 1.32],
            [366, 633, 1.1],
            [244, 640, 1.38],
            [99, 598, 1.82],
            [175, 690, 1.5],
            [82, 729, 1.24],
            [470, 593, 0.23],
            [574, 606, 0.31],
            [388, 675, 0.45],
            [308, 720, 0.6],
          ].map(([x, y, s], i) => (
            <use
              key={i}
              href="#sprig-rock"
              transform={`translate(${x - side * 32} ${y + side * (i % 3) * 7}) scale(${s} ${s * (1 + scatter(i) * 0.6)})`}
            />
          ))}
          <use
            href="#sprig-tree"
            transform={
              side
                ? "translate(183 526) scale(1.65)"
                : "translate(117 534) scale(2.3)"
            }
          />
          <path fill="#204631" d="M0 638Q172 632 262 739L473 800H0Z" />
          {Array.from({ length: 11 }, (_, i) => (
            <use
              key={i}
              href="#sprig-spray"
              transform={`translate(${i * 45} ${673 + i * 14}) rotate(${-145 + scatter(i + side) * 108}) scale(${1 - scatter(i + 12) * 0.49})`}
            />
          ))}
          {Array.from({ length: 27 }, (_, i) => (
            <circle
              key={i}
              cx={scatter(i + side * 24) * 291}
              cy={665 + scatter(i + 69) * 80}
              r={2 + scatter(i + 16) * 3}
              fill={i % 2 ? "#ff8b6d" : "#ffe085"}
            />
          ))}
        </g>
      ))}
    </>
  );
}
function Bough({ side, year }: { side: "left" | "right"; year: number }) {
  return (
    <svg
      className={`sprig-bough sprig-${side}`}
      viewBox="0 0 540 560"
      aria-hidden="true"
    >
      <g className="sprig-twig">
        <path
          fill="#12251e"
          d="M0 0H128Q249 110 509 54Q320 125 188 77Q291 234 380 266Q241 219 125 80L0 44Z"
        />
        <path
          fill="#4b3e26"
          d="M0 46Q156 64 202 135L127 81Q270 235 375 264Q276 229 171 99L123 65ZM205 77Q335 109 455 70Q298 98 205 77Z"
        />
        <path
          fill="none"
          stroke="#423c25"
          strokeWidth="7"
          d="M59 18Q105 161 33 391M73 99Q136 267 204 288M247 164Q252 223 226 269M304 89Q373 160 469 167"
        />
        {[
          [395, 78, -29, 0.97],
          [335, 91, 22, 0.9],
          [285, 88, -32, 1.05],
          [345, 130, 12, 0.84],
          [220, 152, 3, 1.18],
          [274, 214, 24, 0.85],
          [199, 118, 72, 0.89],
          [134, 116, 25, 1.07],
          [70, 128, 59, 1.2],
          [136, 229, 28, 0.8],
          [65, 258, 61, 1.17],
          [50, 342, 40, 0.72],
          [8, 362, 84, 1.09],
          [10, 104, 122, 0.98],
          [60, 31, 8, 1.25],
          [205, 38, -12, 1.04],
          [100, 66, -16, 1.08],
        ].map(([x, y, a, s], i) => (
          <use
            key={i}
            href="#sprig-spray"
            transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}
          />
        ))}
        {[
          [211, 293, 0.8, -14],
          [391, 173, 0.53, 12],
          [40, 452, 0.98, 12],
          [113, 182, 0.72, 18],
          [310, 245, 0.52, -18],
          [65, 306, 0.83, 14],
        ].map(([x, y, s, a], i) => (
          <use
            key={i}
            className="sprig-bearing"
            href="#sprig-small-pear"
            opacity={i < year * 2 ? 1 : 0}
            transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}
          />
        ))}
        <use href="#sprig-spray" transform="translate(58 186) rotate(22)" />
        <use href="#sprig-spray" transform="translate(269 67) rotate(6)" />
      </g>
    </svg>
  );
}

function Sky() {
  return (
    <>
      <defs>
        <linearGradient id="sprig-sky" x2="0" y2="1">
          <stop stopColor="var(--sprig-blue)" />
          <stop
            offset=".34"
            stopColor="color-mix(in srgb,var(--sprig-blue) 58%, #a5b5f1)"
          />
          <stop offset=".57" stopColor="#abbde0" />
          <stop offset=".75" stopColor="#efacb6" />
          <stop
            offset=".95"
            stopColor="color-mix(in srgb,var(--sprig-red) 74%, #ffba80)"
          />
          <stop offset="1" stopColor="#ffb185" />
        </linearGradient>
        <radialGradient id="sprig-light">
          <stop stopColor="#fff2b2" />
          <stop offset=".26" stopColor="#ffbd66" stopOpacity=".86" />
          <stop offset="1" stopColor="var(--sprig-red)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sprig-water" x2="0" y2="1">
          <stop stopColor="#f9ac9a" />
          <stop offset=".17" stopColor="#8ca8cb" />
          <stop offset=".52" stopColor="#329aa7" />
          <stop offset="1" stopColor="#075563" />
        </linearGradient>
        <linearGradient id="sprig-shine" x2="0" y2="1">
          <stop stopColor="#ffdb98" />
          <stop offset="1" stopColor="#fa928b" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sprig-clouds" x2=".2" y2="1">
          <stop stopColor="#e1e8ff" stopOpacity=".25" />
          <stop offset=".8" stopColor="#ffd5d0" stopOpacity=".86" />
          <stop offset="1" stopColor="#ffcba9" />
        </linearGradient>
        <g id="sprig-spray">
          <path
            d="M0 0q63-6 149 16"
            fill="none"
            stroke="#6d692e"
            strokeWidth="3"
          />
          {[
            [14, 0, 210, 1],
            [33, 3, -54, 0.94],
            [39, 2, 65, 1.1],
            [82, 5, -35, 0.95],
            [85, 7, 51, 0.87],
            [115, 11, 8, 0.94],
          ].map(([x, y, a, s], i) => (
            <g
              key={i}
              transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}
            >
              <path
                d="M0 0Q20-34 77 0Q37 36 0 0"
                fill={i % 2 ? "#216043" : "#184738"}
              />
              <path
                d="M0 0Q20-30 77 0Q37-7 0 0"
                fill={i % 2 ? "#62943a" : "#497936"}
              />
              <path
                d="M0 0Q34-7 70 0M19-2l20-10M24-3l21 12"
                fill="none"
                stroke="#a8b449"
                opacity=".62"
              />
            </g>
          ))}
        </g>
      </defs>
      <path d="M0 0h1600v535H0Z" fill="url(#sprig-sky)" />
      <g fill="url(#sprig-clouds)">
        <path d="M0 170L98 193Q161 154 222 217 294 185 376 273L581 302 0 259ZM400 309l277 18-155 3Z" />
        <path d="M1035 249L1176 212Q1203 185 1253 183 1341 90 1464 137L1600 125V180Z" />
        <path d="M0 332Q300 261 375 352 402 338 452 373L612 387 288 385ZM960 389L1162 339Q1225 283 1307 299 1404 215 1600 252V320Z" />
        <path d="M217 430l124-21 43 10 166 4-90 10ZM1040 432l218-57 36 9 49-5 257-23Z" />
      </g>
      <g stroke="#263757" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M1112 301q13-2 22 9 5-12 18-15M1172 282q10-4 15 6 3-8 14-11M1102 265q7 0 11 5 2-7 10-9" />
      </g>
      <circle cx="506" cy="489" r="242" fill="url(#sprig-light)" />
      <g transform="translate(506 489)">
        <circle className="sprig-upright" r="29" fill="#fff7c5" />
      </g>
      <path
        fill="#9b7189"
        d="M0 352L301 434 378 469 462 493 501 530H0ZM820 535q108-6 163-52l40 1 61-41 41-4 105-73 370 34v150Z"
      />
      <path
        fill="#526782"
        d="M0 346Q214 333 347 463L391 471 495 538H0ZM948 537L1074 475 1106 472 1184 423 1297 406 1600 297V537Z"
      />
      <path
        fill="#28606b"
        d="M0 381L308 465 427 539H0ZM1045 536L1125 494Q1343 393 1600 376V555Z"
      />
      <path fill="url(#sprig-water)" d="M0 532H1600V800H0Z" />
      <path
        fill="url(#sprig-shine)"
        d="M466 532H544L565 566 546 571 586 580 572 587 611 596 579 604 625 610 608 625 660 637 609 642 675 669 638 681 704 738 359 736Z"
      />
      <g className="sprig-ripples" strokeLinecap="round">
        {Array.from({ length: 82 }, (_, i) => (
          <path
            key={i}
            d={`M${345 + scatter(i) * 818} ${536 + scatter(i + 46) * 223}h${10 + scatter(i + 35) * 78}`}
            stroke={i % 3 ? "#d0faf5" : "#ffc6b5"}
            opacity={0.12 + scatter(i + 93) * 0.4}
            strokeWidth={0.8 + (i % 3) * 0.55}
          />
        ))}
        {Array.from({ length: 24 }, (_, i) => (
          <path
            key={i}
            d={`M${462 + scatter(i) * 92} ${535 + i * 5}h${6 + scatter(i + 35) * 41}`}
            stroke="#fff8c3"
            strokeWidth="2"
          />
        ))}
      </g>
      <g transform="translate(0 19)">
        <g className="sprig-duck">
          <g>
            <path
              d="M863 699Q885 705 931 698L919 707 883 709Z"
              fill="#114152"
              opacity=".55"
            />
            <path
              d="M872 680Q898 664 921 678L941 667Q939 703 884 697L866 693Z"
              fill="#f7e7c6"
            />
            <path
              d="M882 681Q904 671 919 681L937 674Q919 694 886 686Z"
              fill="#735240"
            />
            <path d="M854 658L830 665 856 668Z" fill="#ffb447" />
            <path
              d="M852 665C848 633 889 634 881 666L884 677 864 677Z"
              fill="#155348"
            />
            <circle cx="862" cy="655" r="3" fill="#0a2528" />
            <path
              d="M862 674L883 677 893 698Q862 698 862 674Z"
              fill="#91462b"
            />
            <path
              d="M861 672l22 3M867 699h61m-38 11h28m-67-8h10"
              stroke="#c0efe6"
              strokeWidth="2"
              fill="none"
            />
          </g>
          <g className="sprig-front" opacity="0">
            <ellipse
              cx="885.5"
              cy="702"
              rx="28"
              ry="6"
              fill="#114152"
              opacity=".55"
            />
            <ellipse cx="885.5" cy="682" rx="27" ry="16" fill="#f7e7c6" />
            <ellipse cx="885.5" cy="681" rx="19" ry="17" fill="#91462b" />
            <path
              d="M874 674C875 667 870 663 870 655C870 635 901 635 901 655C901 663 896 667 897 674Z"
              fill="#155348"
            />
            <circle cx="876" cy="655" r="2.5" fill="#0a2528" />
            <circle cx="895" cy="655" r="2.5" fill="#0a2528" />
            <path
              d="M875 665Q885 653 896 665Q886 671 875 665Z"
              fill="#ffb447"
            />
            <path
              d="M874 674q11 3 23 0M855 699h61m-44 10h27"
              stroke="#c0efe6"
              strokeWidth="2"
              fill="none"
            />
          </g>
        </g>
      </g>
    </>
  );
}

const Landscape = memo(function Landscape() {
  return (
    <svg
      className="sprig-landscape"
      viewBox="0 0 1600 800"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <Sky />
      <Shore />
    </svg>
  );
});

export default function Valley({ year }: { year: number }) {
  return (
    <>
      <Landscape />
      <Bough year={year} side="left" />
      <Bough year={year} side="right" />
    </>
  );
}
