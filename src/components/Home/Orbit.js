import React, { useEffect, useRef } from "react";

// A repeatable sky keeps stars in place across page changes.
const stars = Array.from({ length: 175 }, (_, i) => {
  const n = Math.sin(i * 7919) * 43758;
  return (
    <circle
      key={i}
      cx={700 * (n - Math.floor(n))}
      cy={(i * 137) % 500}
      r={i % 11 === 0 ? 1.45 : 0.7}
      opacity={0.22 + (i % 7) / 10}
    />
  );
});

export function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <svg width="100%" height="100%">
        <pattern
          id="stars"
          width="700"
          height="500"
          patternUnits="userSpaceOnUse"
          fill="#eeeaff"
        >
          {stars}
          <path d="M100 94l1 5 5 1-5 1-1 5-1-5-5-1 5-1z" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#stars)" />
      </svg>
      <i />
      <i />
      <i />
    </div>
  );
}

export default function Orbit({ still }) {
  const eyes = useRef(null);
  useEffect(() => {
    const gaze = eyes.current;
    if (still) {
      gaze.style.transform = "";
      return;
    }
    function look(e) {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      gaze.style.transform = `translate(${(x - 0.65) * 24}px,${(y - 0.5) * 20}px)`;
    }
    window.addEventListener("pointermove", look);
    return () => window.removeEventListener("pointermove", look);
  }, [still]);
  return (
    <svg className="orbit" viewBox="0 0 600 550" aria-hidden="true">
      <defs>
        <radialGradient id="shell" cx=".32" cy=".19" r=".86">
          <stop stopColor="white" />
          <stop offset=".39" stopColor="#edf3ff" />
          <stop offset=".64" stopColor="#abb7e0" />
          <stop offset=".86" stopColor="#6559a4" />
          <stop offset=".96" stopColor="#b896ff" />
          <stop offset="1" stopColor="#f5dcff" />
        </radialGradient>
        <radialGradient id="glass" cx=".38" cy=".9" r=".93">
          <stop stopColor="#17234c" />
          <stop offset=".55" stopColor="#03061b" />
          <stop offset=".85" stopColor="#121932" />
          <stop offset="1" stopColor="#474478" />
        </radialGradient>
        <linearGradient id="metal">
          <stop stopColor="#797da7" />
          <stop offset=".23" stopColor="#141738" />
          <stop offset=".68" stopColor="#353762" />
          <stop offset="1" stopColor="#9879ff" />
        </linearGradient>
        <linearGradient id="violet" x2=".8" y2="1">
          <stop stopColor="#e1ddff" />
          <stop offset=".35" stopColor="#927aff" />
          <stop offset=".83" stopColor="#39278d" />
          <stop offset="1" stopColor="#bd98ff" />
        </linearGradient>
        <linearGradient id="jet" x2="0" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".16" stopColor="#71edff" />
          <stop offset="1" stopColor="#8255ff" stopOpacity="0" />
        </linearGradient>
        <filter id="halo" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <g id="lights" fill="#87fcff">
          <rect x="200" y="191" width="24" height="47" rx="12" />
          <rect x="297" y="191" width="24" height="47" rx="12" />
          <path
            d="M248 235q11 14 24 0"
            fill="none"
            stroke="#87fcff"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>
        <g id="ear">
          <rect
            x="408"
            y="162"
            width="49"
            height="99"
            rx="24"
            fill="url(#metal)"
          />
          <ellipse cx="452" cy="211" rx="27" ry="47" fill="url(#shell)" />
          <ellipse
            cx="460"
            cy="211"
            rx="17"
            ry="34"
            fill="url(#violet)"
            stroke="#555486"
            strokeWidth="2"
          />
          <ellipse
            cx="463"
            cy="211"
            rx="10"
            ry="23"
            fill="url(#glass)"
            stroke="#83faff"
            strokeWidth="3"
          />
        </g>
      </defs>
      <g transform="rotate(-20 300 300)" fill="none" stroke="#c5baff">
        <ellipse cx="300" cy="300" rx="359" ry="131" opacity=".33" />
        <ellipse
          cx="300"
          cy="300"
          rx="387"
          ry="159"
          opacity=".21"
          strokeDasharray="3 8"
        />
        <circle cx="15" cy="204" r="6" fill="#d3faff" className="beacon" />
        <circle cx="602" cy="391" r="4" fill="white" className="beacon" />
      </g>
      <g transform="translate(510 66) rotate(24)">
        <circle r="34" fill="url(#violet)" />
        <path
          d="M-31 -9C-138 18 138 18 31 -9"
          fill="none"
          stroke="#c9b9ff"
          strokeWidth="5"
        />
      </g>
      <g className="float-bot">
        <g transform="rotate(9 300 300)">
          <path
            d="M269 435L302 555L340 435"
            fill="url(#jet)"
            filter="url(#halo)"
            className="thrust"
          />
          <path d="M283 448L303 521L325 448" fill="url(#jet)" />
          <ellipse cx="304" cy="442" rx="50" ry="21" fill="url(#metal)" />
          <ellipse
            cx="304"
            cy="454"
            rx="35"
            ry="7"
            fill="#91fbff"
            className="beacon"
          />
          <g className="bot-arm">
            <circle cx="220" cy="345" r="32" fill="url(#metal)" />
            <ellipse
              cx="175"
              cy="368"
              rx="35"
              ry="69"
              transform="rotate(44 175 368)"
              fill="url(#shell)"
            />
            <path d="M139 370q25 1 39 38" stroke="#535681" fill="none" />
          </g>
          <circle cx="389" cy="346" r="34" fill="url(#metal)" />
          <ellipse
            cx="431"
            cy="383"
            rx="36"
            ry="72"
            transform="rotate(-33 431 383)"
            fill="url(#shell)"
          />
          <path d="M427 432q15-32 44-28" stroke="#535681" fill="none" />
          <path
            d="M209 330C207 269 400 260 399 332Q394 448 305 451Q223 450 209 330"
            fill="url(#shell)"
          />
          <path d="M224 388q58 35 156 4" fill="none" stroke="#484c8288" />
          <circle
            cx="282"
            cy="366"
            r="27"
            fill="url(#metal)"
            stroke="white"
            strokeWidth="3"
          />
          <path
            d="M282 347Q284 364 301 366Q284 368 282 385Q280 368 263 366Q280 364 282 347"
            fill="#83ffff"
            className="beacon"
          />
          <g className="bot-head">
            <path d="M376 123L398 49" stroke="url(#metal)" strokeWidth="9" />
            <circle cx="398" cy="49" r="14" fill="#b4fbff" className="beacon" />
            <use href="#ear" transform="translate(581 0) scale(-1 1)" />
            <path
              d="M141 195Q144 77 287 77C405 77 445 127 445 211Q445 319 296 320Q129 320 141 195"
              fill="url(#shell)"
              stroke="#e2eaff"
              strokeWidth="2"
            />
            <path d="M370 94Q444 184 383 298" stroke="#6d6d99" fill="none" />
            <use href="#ear" />
            <path
              d="M151 211C151 148 182 133 258 132C348 131 386 150 382 214C378 274 343 288 257 285Q151 284 151 211"
              fill="url(#glass)"
              stroke="url(#metal)"
              strokeWidth="8"
            />
            <path
              d="M164 196Q171 143 251 146Q185 155 164 196"
              fill="#dae8ff"
              opacity=".46"
            />
            <g ref={eyes} className="gaze">
              <g className="blink">
                <use href="#lights" filter="url(#halo)" />
                <use href="#lights" />
              </g>
            </g>
            <path
              d="M188 248h15m115 0h15"
              stroke="#bb96ff"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
