/** Shared silhouette for the specimen, small fruit and the orchard branches. */
export default function Pear() {
  return (
    <>
      <radialGradient id="sprig-skin" cx=".32" cy=".36" r=".73">
        <stop stopColor="#f4f789" />
        <stop offset=".32" stopColor="#d1e554" />
        <stop offset=".62" stopColor="#9fbe32" />
        <stop offset=".83" stopColor="#6e941d" />
        <stop offset=".94" stopColor="#507528" />
        <stop offset="1" stopColor="#98b53a" />
      </radialGradient>
      <radialGradient id="sprig-blush" cx=".08" cy=".71" r=".6">
        <stop stopColor="#ffc447" stopOpacity=".94" />
        <stop offset="1" stopColor="#ffcf4b" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="sprig-leaf" x2=".9" y2=".5">
        <stop stopColor="#b4d653" />
        <stop offset=".58" stopColor="#67a432" />
        <stop offset="1" stopColor="#23723a" />
      </linearGradient>
      <pattern
        id="sprig-freckles"
        width="26"
        height="23"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(18)"
      >
        <path
          d="M3 4h.2m12 7h.2M8 20h.1m14-3h.3"
          stroke="#764116"
          strokeWidth="1.45"
          strokeLinecap="round"
        />
        <path
          d="M8 12h.1M18 4h.4m-11 11h.4M6 5h.2m11 16h.2"
          stroke="#fffdd0"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M12 2h.2m12 5h.2M1 14h.1m18 2h.3"
          stroke="#547325"
          strokeLinecap="round"
        />
      </pattern>
      <path
        id="sprig-body"
        d="M-2-49C21-52 21-31 32-11 40 4 56 14 55 40 54 68 29 83 3 79-23 83-53 75-56 45-60 16-35 2-28-15-20-34-22-49-2-49Z"
      />
      <g id="sprig-small-pear">
        <path
          d="M-4-44Q-8-61 8-81L14-78Q-4-61 1-44Z"
          fill="#94602e"
          stroke="#5c371d"
          strokeWidth="1.4"
        />
        <path
          d="M8-80l5 2M-3-54q0-12 13-24"
          fill="none"
          stroke="#efbe67"
          strokeWidth="1.6"
        />
        <path
          d="M-2-59Q-14-74-40-72Q-55-71-68-55C-47-56-28-30-2-59Z"
          fill="url(#sprig-leaf)"
        />
        <path
          d="M-2-59Q-26-66-66-55C-45-56-28-30-2-59Z"
          fill="#185934"
          opacity=".61"
        />
        <path
          d="M-1-58Q-24-67-63-56m44-6-9-8m1 8-13 12m-2-11-10-6"
          fill="none"
          stroke="#cce576"
          strokeWidth="1.15"
          opacity=".8"
        />
        <use href="#sprig-body" fill="url(#sprig-skin)" />
        <use href="#sprig-body" fill="url(#sprig-blush)" />
      </g>
      <g id="sprig-pear">
        <use href="#sprig-small-pear" />
        <path
          d="M-7-47Q-2-43 6-47M-4 78q5-5 11 0"
          fill="none"
          stroke="#76531c"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M-17-29C-9-47 0-42-5-27-10-10-19 7-26 6-31 4-21-16-17-29M-37 8C-50 18-55 44-46 46-40 46-41 32-30 16-24 6-30 2-37 8"
          fill="#fffdd0"
          opacity=".34"
        />
        <path
          d="M-25-22C-13-56-13-43-6-48M-55 46Q-58 23-40 4M52 53q10-24-12-52"
          stroke="#f7faae"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          opacity=".73"
        />
        <use href="#sprig-body" fill="url(#sprig-freckles)" opacity=".53" />
        <path
          d="M-42 19l-2 4M-16-27l-1 3"
          stroke="#ffffce"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </>
  );
}
