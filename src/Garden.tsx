import { memo } from "react";

export const Mill = memo(function Mill() {
  return (
    <g className="sprig-arrive">
      <defs>
        <linearGradient id="sprig-canal" x2="0" y2="1">
          <stop stopColor="#bafffc" />
          <stop offset=".45" stopColor="#36cdd6" />
          <stop offset="1" stopColor="#3093aa" />
        </linearGradient>
      </defs>
      <path
        fill="#49afbc"
        d="M128 332Q158 316 219 354C246 383 224 383 272 393L305 399 283 400 298 408C200 409 238 394 193 368L136 363Z"
      />
      <path
        fill="none"
        stroke="#b1f6ea"
        strokeWidth="3"
        d="M155 342Q211 340 227 373T275 400M247 403l37 7"
      />
      <path fill="#b37246" d="M46 233H158V324L46 335Z" />
      <path fill="#f6c281" d="M102 235L139 201 174 238V321H102Z" />
      <path
        fill="#873f39"
        d="M48 234L79 199H143L181 239 170 241 138 212 103 243H48Z"
      />
      <path
        fill="#ed7650"
        d="M49 230L75 193H143L181 236H170L140 204 102 235Z"
      />
      <path
        fill="none"
        stroke="#ffd186"
        strokeWidth="3"
        d="M54 227L77 195H142L179 236M139 239v13"
      />
      <path
        fill="none"
        stroke="#b24e35"
        strokeWidth="3"
        d="M62 220h47m-35-12h45m10-13-30 39m-6-39-31 39m115 3-32-29"
      />
      <path
        fill="#623d37"
        d="M99 243H107V316H99ZM128 253V239Q138 228 148 239V253Z"
      />
      <path stroke="#ffef99" strokeWidth="4" d="M138 237V251M129 244H147" />
      <path fill="#53302d" d="M66 255H158V262H66ZM107 254H118V318H107Z" />
      <path
        fill="url(#sprig-canal)"
        d="M62 248H144Q161 248 158 290L147 330 130 344Q149 255 141 255H62Z"
      />
      <path
        className="sprig-current"
        d="M80 251H137Q157 251 144 320L138 337"
        stroke="#dcfffb"
        fill="none"
        strokeWidth="3"
        strokeDasharray="16 14"
      />
      <g transform="translate(186 306)" stroke="#643632" fill="none">
        <g className="sprig-rotor">
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 30})`}>
              <path strokeWidth="7" d="M0 0V-52" />
              <path d="M-1-11V-51" stroke="#e69854" strokeWidth="3" />
              <path fill="#bf6437" d="M-8-57H9V-46H-8Z" strokeWidth="3" />
            </g>
          ))}
          <circle r="43" strokeWidth="12" />
          <circle r="43" stroke="#e79958" strokeWidth="6" />
          <circle
            r="43"
            strokeWidth="3"
            pathLength="12"
            strokeDasharray=".12 .88"
          />
        </g>
        <circle r="12" fill="#ffd489" strokeWidth="6" />
        <circle r="4" fill="#613a36" />
      </g>
      <path
        fill="none"
        stroke="#dcfff4"
        strokeWidth="4"
        strokeLinecap="round"
        d="M148 352q6-10 13 0 6-6 12 1h26M165 362h42m-46-23-3-4m58 20 5-4"
      />
    </g>
  );
});

export const Trees = memo(function Trees() {
  return (
    <g className="sprig-arrive">
      <defs>
        <g id="sprig-palm">
          <path
            fill="#67aa4b"
            d="M0 0Q30-85 101-21L83-20 74-28 77-20Q48-34 0 0Z"
          />
          <path
            fill="#166648"
            d="M0 0Q63-46 101-21L85-17 66-22 71-16 56-19 39-18 22-10Z"
          />
          <path
            stroke="#d4e470"
            strokeWidth="2"
            d="M0 0Q52-38 90-25"
            fill="none"
          />
        </g>
        <g id="sprig-grove">
          <path
            d="M-11 27Q1-16-29-59L-2-28 15-65 9-34 42-57Q0-18 12 28"
            fill="#6f4732"
          />
          <path d="M-2 23L1-15 10-25 4-12 4 20Z" fill="#bd7744" />
          <path
            d="M-53-42Q-82-74-50-92Q-44-125-11-122Q18-144 36-111Q76-111 62-72C93-31 42-21 21-33L5-39Q-10-24-31-36Z"
            fill="#165343"
          />
          <path
            d="M-66-62Q-66-88-44-90Q-39-124-7-116Q33-141 39-100Q68-107 61-70L39-81 16-68-4-78-26-57-44-69Z"
            fill="#488944"
          />
          <path
            d="M-60-86Q-31-96-30-106Q-24-122-8-112Q7-135 26-110L11-111 2-98-8-102-17-88-35-90-52-76Z"
            fill="#a9c546"
          />
          {[
            [12, -75],
            [35, -92],
            [47, -56],
            [-47, -73],
            [-18, -87],
            [-2, -110],
            [-24, -52],
          ].map(([x, y], i) => (
            <g
              key={i}
              transform={`translate(${x} ${y}) rotate(${i % 2 ? -18 : 26})`}
            >
              <path fill="#c4dd59" d="M0-6Q-13-5-13-17Q-3-17 0-6Z" />
              <path
                fill="currentColor"
                d="M0-8C11-10 13 7 0 12C-13 13-9-8 0-8Z"
              />
              <path
                d="M-5 1Q-4-4 0-4"
                fill="none"
                stroke="#ffe894"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      </defs>
      <use
        href="#sprig-grove"
        transform="translate(461 308) scale(.81)"
        color="#f99a23"
      />
      <use
        href="#sprig-grove"
        transform="translate(377 317) scale(.53)"
        color="#ffca39"
      />
      <use
        href="#sprig-grove"
        transform="translate(245 351) scale(.45)"
        color="#f56341"
      />
      <path d="M449 401L414 309 425 309 467 402Z" fill="#67542c" />
      <g transform="translate(421 312) scale(.85)">
        {[-63, -21, 10, 36, 67].map((angle) => (
          <use key={angle} href="#sprig-palm" transform={`rotate(${angle})`} />
        ))}
        <use href="#sprig-palm" transform="scale(-1 1) rotate(-32)" />
        <use href="#sprig-palm" transform="scale(-.82 .82) rotate(9)" />
        <use href="#sprig-palm" transform="scale(-.95 .95) rotate(40)" />
        <path
          fill="#ffcc43"
          stroke="#805524"
          strokeWidth="2"
          d="M0 0Q10 31-24 34Q-2 42 7 17Q10 43-16 48Q16 52 14 16Q23 33 6 49Q30 42 17 6Z"
        />
      </g>
      {[
        [86, 358],
        [125, 398],
        [340, 372],
        [417, 399],
        [501, 349],
      ].map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <use href="#sprig-crown" transform="translate(0 25) scale(.8)" />
          {[-30, -16, 6, 21].map((dx, j) => (
            <g key={j} transform={`translate(${dx} ${(j % 2) * 13 - 7})`}>
              <circle r="7" fill={i % 2 ? "#b54778" : "#d6384d"} />
              <circle
                cx="5"
                cy="-5"
                r="5"
                fill={i % 2 ? "#f092bc" : "#ff7760"}
              />
              <circle cx="2" cy="-6" r="2" fill="#ffe0bb" />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
});
