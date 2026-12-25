import { memo } from "react";
import { labels } from "./labels";
import { supply } from "./harvest";
import type { Holder } from "./Rotation";
import { Mill, Trees } from "./Garden";
import { Bridge } from "./Railway";

const copy = labels.rotation;

const emblems = {
  you: (
    <g stroke="none">
      <path
        fill="currentColor"
        d="M-10-6C-9-22 14-21 14-4Q5-5 3-11Q0-5-6-4L-5 4Q-11 2-10-6ZM-9-5C-22-4-13 9-21 10Q-10 13-9 2Z"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        d="M12-6Q13 5 4 9Q-3 8-6 0M0 8V11L-9 15M6 9V11L13 15M-2-1Q0 1 2-1M6-1Q7 1 9-1"
      />
      <circle cx="-11" cy="-5" r="2.6" fill="#ff9581" />
    </g>
  ),
  grower: (
    <path d="M0 14V-1Q0-14 15-14Q15 0 0 0M0 8Q0-6-15-6Q-15 8 0 8M-8 14H8" />
  ),
  craftsman: (
    <path d="M-1-2L-14 11L-10 15L3 2M-8-11Q-3-17 4-11L14-1L8 5L-3-6Z" />
  ),
  builder: (
    <>
      <path d="M-16-9H-5C7-9 7-2 16 2Q21 6 14 6H-16M-12 11H12" />
      <path d="M-15-3H-8M-3-4Q2-4 8 1H3Z" fill="currentColor" />
      <path d="M-16 2H-4L2 5" stroke="#ff9581" strokeWidth="2" />
    </>
  ),
};
const stations = Object.keys(emblems) as Holder[];

function Rim({ holder }: { holder: Holder }) {
  return (
    <>
      {stations.map((person, i) => (
        <g
          key={person}
          className="sprig-station"
          data-lit={person === holder || undefined}
          transform={`rotate(${i * 90} 300 300) translate(300 58) rotate(${-i * 90})`}
        >
          <circle r="26" fill="#112b40" stroke="currentColor" strokeWidth="2" />
          <g
            stroke="currentColor"
            strokeWidth="2.8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {emblems[person]}
          </g>
        </g>
      ))}
      <g
        className="sprig-share"
        style={{ transform: `rotate(${stations.indexOf(holder) * 90}deg)` }}
      >
        <circle cx="300" cy="23" r="19" fill="url(#sprig-halo)" />
        <path
          d="M300 12v19"
          stroke="#ffab4a"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <circle cx="300" cy="23" r="5" fill="#fff9c3" />
      </g>
    </>
  );
}

const Inlet = memo(function Inlet() {
  return (
    <>
      <defs>
        <linearGradient id="sprig-evening" x2="0" y2="1">
          <stop stopColor="#13619b" />
          <stop offset=".32" stopColor="#799fdc" />
          <stop offset=".64" stopColor="#fc9993" />
          <stop offset=".92" stopColor="#ffce85" />
        </linearGradient>
        <linearGradient id="sprig-bay" x2=".1" y2="1">
          <stop stopColor="#ffbd85" />
          <stop offset=".21" stopColor="#918fc6" />
          <stop offset=".44" stopColor="#3b96ab" />
          <stop offset=".83" stopColor="#145374" />
          <stop offset="1" stopColor="#143245" />
        </linearGradient>
        <linearGradient id="sprig-beam" x2="0" y2="1">
          <stop stopColor="#fff5bd" />
          <stop offset="1" stopColor="#fd7e85" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="sprig-halo">
          <stop stopColor="#fffbbd" />
          <stop offset=".43" stopColor="#ffb542" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffa459" stopOpacity="0" />
        </radialGradient>
        <g id="sprig-fir">
          <path d="M0 0V-65" stroke="#70483e" strokeWidth="5" />
          <path
            fill="#10434a"
            d="M0-92L-11-62-5-64-17-41-8-44-23-21-12-24-26-6 0-12 28-6 12-26 20-23 8-45 15-42 5-64 10-61Z"
          />
          <path
            fill="#487747"
            d="M0-92L9-64 4-66 12-45 4-49 19-24 10-28 25-9 5-18 6-29 0-26 3-50 0-44 2-65-2-64Z"
          />
        </g>
        <g id="sprig-chalet">
          <path fill="#ffdb9f" d="M-24 0v-21l20-15 19 14V0Z" />
          <path fill="#9d5040" d="M-28-18L-6-39H14L34-19H11L-6-31-22-18Z" />
          <path
            fill="#643735"
            d="M14-19H29V0H14ZM-13-12h12V0h-12ZM1-12h8v7H1Z"
          />
          <path
            fill="none"
            stroke="#fff1ce"
            strokeWidth="3"
            d="M-28-18L-6-39H14L34-19"
          />
        </g>
      </defs>
      <path fill="url(#sprig-evening)" d="M40 44h520v236H40Z" />
      <path
        fill="#ffe3bf"
        opacity=".67"
        d="M73 182L120 158Q167 139 171 156Q200 148 214 166L289 177ZM296 151L375 134Q412 107 469 136ZM219 192L259 187 308 194ZM343 188L496 151 568 189Z"
      />
      <circle cx="307" cy="231" r="89" fill="url(#sprig-halo)" />
      <circle cx="307" cy="231" r="25" fill="#fff3bc" />
      <path
        stroke="#4f405c"
        fill="none"
        strokeLinecap="round"
        strokeWidth="2"
        d="M236 149q6-2 10 4 3-7 9-6m-3-8q5-1 7 3 2-4 6-4M321 174q6-3 10 3 3-6 8-6"
      />
      <path
        fill="#cc858a"
        d="M37 193L202 148 242 204 254 199 309 249 376 179 388 193 538 176V270H37Z"
      />
      <path
        fill="#785779"
        d="M68 190L117 143 134 158 167 127 183 129 202 106 222 161 248 182 281 237 346 265H69ZM290 261L344 227 368 196 379 193 403 143 429 152 443 132 472 176 485 175 555 238V268H290Z"
      />
      <path
        fill="#ffbc9a"
        d="M202 106L222 161 248 182 281 237 241 202 246 214 211 177 204 158 190 186 195 152ZM403 143L379 193 368 196 344 227 391 204 415 169 429 152ZM443 132L418 173 402 192 439 166Z"
      />
      <path
        fill="#fff5eb"
        d="M116 144L134 158 167 127 183 129 202 106 218 150 208 141 214 162 198 129 187 151 186 140 162 166 166 151 139 174ZM219 166L248 182 260 202 236 186 235 193ZM373 196L403 143 429 152 443 132 472 176 454 160 449 168 441 147 424 170 419 159 403 168 401 159Z"
      />
      <path
        fill="#5e5981"
        d="M51 194L103 162 121 182 164 161 192 210 202 187 258 233 316 268H53ZM305 267L381 230 438 174 452 180 471 161 535 202V270Z"
      />
      <path
        fill="#385878"
        d="M53 172L114 194 146 192 218 240 250 243 308 268H53ZM344 266L402 237 463 193 497 201 540 172V270Z"
      />
      <path
        fill="#2e6460"
        d="M64 176Q182 194 217 251L274 269H53ZM358 269L443 216 529 185V272Z"
      />
      <path fill="url(#sprig-bay)" d="M37 267h526v301H37Z" />
      <path
        fill="url(#sprig-beam)"
        d="M297 268h23l-8 6 13 4-5 6 18 3-20 4 9 5-22 4 29 4-8 6 21 3-23 7 12 13-30 3 31 8-10 7 38 12-42 14 21 26-87 1 19-22-25-22 40-18-14-10 23-9-16-5 13-8-17-7 23-6-14-5 12-3-16-6 16-4-9-3Z"
      />
      <path
        stroke="#ffefc0"
        strokeWidth="2.3"
        opacity=".84"
        strokeLinecap="round"
        d="M262 277h34m15 4h20m-45 8h18m9 11h28m-53 10h28m-12 20h20m-43 19h26m7 6h12m-38 9h19m5 16h26m-54 5h16m-39 102h30m26 13h20"
      />
      <path
        stroke="#a3e3e2"
        opacity=".45"
        fill="none"
        strokeWidth="2"
        d="M187 274h72m78 2h90M211 291h61m60-4h42M257 312h19m-54 79h47m38-4h32m-99 27h69m-110 6h61m61-11h91m-161 90h80m-73 12h68m-26 10h36"
      />
      <path
        fill="#286361"
        d="M22 246L102 208 240 289 176 306 245 325 280 359 225 398 167 431 54 429ZM573 227L416 241 338 301 427 329 355 352 342 380 390 426 531 429Z"
      />
      <path
        fill="#8ea85c"
        d="M26 284L130 265 211 291 146 319 267 353 176 393 66 409ZM549 262Q441 245 353 299L420 313 375 344 350 379 515 415Z"
      />
      <path
        fill="#35684e"
        d="M28 360L111 325Q251 329 294 404L208 449 10 406ZM554 340Q391 304 320 395L347 444 544 417Z"
      />
      <path
        stroke="#adc35e"
        strokeWidth="6"
        fill="none"
        d="M43 365Q143 323 255 377M52 383Q143 340 229 383M373 376Q450 329 550 365M392 388Q454 352 547 388"
      />
      {[
        [98, 257, 1],
        [135, 266, 0.87],
        [166, 261, 0.66],
        [202, 272, 0.43],
        [213, 274, 0.3],
        [227, 280, 0.38],
        [390, 271, 0.33],
        [398, 269, 0.43],
        [432, 271, 0.7],
        [465, 258, 1],
        [489, 245, 0.78],
        [518, 271, 1.1],
        [129, 376, 0.75],
        [163, 383, 1],
        [224, 369, 0.58],
        [386, 360, 0.63],
        [431, 348, 0.73],
        [490, 345, 0.86],
      ].map(([x, y, k]) => (
        <use
          key={x}
          href="#sprig-fir"
          transform={`translate(${x} ${y}) scale(${k})`}
        />
      ))}
      <use href="#sprig-chalet" transform="translate(180 276) scale(.7)" />
      <use href="#sprig-chalet" transform="translate(419 273) scale(.82)" />
      <use href="#sprig-chalet" transform="translate(379 284) scale(.48)" />
      <text
        x="300"
        y="126"
        fontSize="23"
        letterSpacing="3.4"
        fill="#fff6d8"
        fontFamily="Newsreader, Georgia, serif"
        textAnchor="middle"
      >
        {copy.supply(supply)}
      </text>
    </>
  );
});

type Props = {
  holder: Holder;
  wheel: boolean;
  garden: boolean;
  railway: boolean;
  train: boolean;
};
export default function Reverse({
  holder,
  wheel,
  garden,
  railway,
  train,
}: Props) {
  return (
    <svg viewBox="0 0 600 600">
      <defs>
        <clipPath id="sprig-view">
          <circle cx="300" cy="300" r="251" />
        </clipPath>
      </defs>
      <use href="#sprig-bezel" transform="scale(1.5)" />
      <g clipPath="url(#sprig-view)">
        <Inlet />

        {wheel && <Mill />}
        {garden && <Trees />}
        {railway && <Bridge train={train} />}
      </g>
      <circle
        cx="300"
        cy="300"
        r="251"
        fill="none"
        stroke="url(#sprig-rim)"
        strokeWidth="2"
      />
      <Rim holder={holder} />
    </svg>
  );
}
