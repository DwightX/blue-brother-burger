"use client";

import { useState } from "react";

interface Layer {
  id: string;
  label: string;
  desc: string;
  side: "left" | "right";
  labelY: number;
  lineY: number;
}

const LAYERS: Layer[] = [
  { id: "top-bun",    label: "Toasted Brioche Bun",    desc: "golden sesame-seed crown",  side: "right", labelY: 84,  lineY: 98  },
  { id: "lettuce",    label: "Crispy Iceberg Lettuce", desc: "fresh & chilled",            side: "left",  labelY: 163, lineY: 167 },
  { id: "tomato",     label: "Heirloom Tomato",        desc: "thick-sliced & juicy",       side: "right", labelY: 188, lineY: 190 },
  { id: "cheese",     label: "American Cheese",        desc: "double smash-melt",          side: "left",  labelY: 212, lineY: 208 },
  { id: "patty",      label: "Smash Beef Patty",       desc: "80/20 chuck blend",          side: "right", labelY: 242, lineY: 242 },
  { id: "onion",      label: "Caramelized Onions",     desc: "slow-cooked & sweet",        side: "left",  labelY: 278, lineY: 275 },
  { id: "sauce",      label: "Blue Brother Sauce",     desc: "secret house blend",         side: "right", labelY: 298, lineY: 293 },
  { id: "bottom-bun", label: "Toasted Bottom Bun",     desc: "butter-griddled base",       side: "left",  labelY: 330, lineY: 322 },
];

export default function BurgerDiagram() {
  const [hovered, setHovered] = useState<string | null>(null);
  const on  = (id: string) => () => setHovered(id);
  const off = () => setHovered(null);

  return (
    <div className="w-full max-w-3xl mx-auto select-none">
      <svg
        viewBox="0 0 600 420"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        aria-label="Blue Brother Burger ingredient diagram"
      >
        <defs>
          {/* ── Top bun: warm golden dome ── */}
          <radialGradient id="topBunGrad" cx="38%" cy="28%" r="72%">
            <stop offset="0%"   stopColor="#f8e070"/>
            <stop offset="20%"  stopColor="#e8a020"/>
            <stop offset="55%"  stopColor="#c47018"/>
            <stop offset="100%" stopColor="#7a3808"/>
          </radialGradient>

          {/* Top bun underside */}
          <linearGradient id="bunUnderGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#d48018"/>
            <stop offset="100%" stopColor="#9a4e0e"/>
          </linearGradient>

          {/* Bottom bun dome */}
          <radialGradient id="botBunGrad" cx="50%" cy="65%" r="68%">
            <stop offset="0%"   stopColor="#d88020"/>
            <stop offset="55%"  stopColor="#b06010"/>
            <stop offset="100%" stopColor="#7a3808"/>
          </radialGradient>

          {/* Bottom bun top surface (griddled) */}
          <linearGradient id="botBunTopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#a85c10"/>
            <stop offset="100%" stopColor="#8a4a0e"/>
          </linearGradient>

          {/* Sesame seed */}
          <radialGradient id="seedGrad" cx="38%" cy="32%" r="62%">
            <stop offset="0%"   stopColor="#fffadc"/>
            <stop offset="100%" stopColor="#cdb84a"/>
          </radialGradient>

          {/* Lettuce */}
          <linearGradient id="lettuceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#56b820"/>
            <stop offset="45%"  stopColor="#2e8010"/>
            <stop offset="100%" stopColor="#185808"/>
          </linearGradient>

          {/* Tomato */}
          <radialGradient id="tomatoGrad" cx="33%" cy="33%" r="68%">
            <stop offset="0%"   stopColor="#ff7060"/>
            <stop offset="40%"  stopColor="#d42818"/>
            <stop offset="100%" stopColor="#8b0c0c"/>
          </radialGradient>

          {/* Cheese */}
          <linearGradient id="cheeseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#ffe040"/>
            <stop offset="55%"  stopColor="#ffaa00"/>
            <stop offset="100%" stopColor="#e08800"/>
          </linearGradient>

          {/* Patty top surface */}
          <radialGradient id="pattyGrad" cx="50%" cy="38%" r="72%">
            <stop offset="0%"   stopColor="#5e3010"/>
            <stop offset="45%"  stopColor="#3a1806"/>
            <stop offset="100%" stopColor="#180804"/>
          </radialGradient>

          {/* Patty crust edge */}
          <linearGradient id="pattyCrustGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#4a2010"/>
            <stop offset="100%" stopColor="#260c04"/>
          </linearGradient>

          {/* Onion */}
          <linearGradient id="onionGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#d09030"/>
            <stop offset="100%" stopColor="#8a5c18"/>
          </linearGradient>

          {/* Sauce */}
          <linearGradient id="sauceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#d43010"/>
            <stop offset="100%" stopColor="#921a08"/>
          </linearGradient>

          {/* ── FILTERS ── */}

          {/* Bun surface: subtle bread fractal noise */}
          <filter id="bunTex" x="-4%" y="-4%" width="108%" height="108%">
            <feTurbulence type="fractalNoise" baseFrequency="0.55 0.7" numOctaves="4" seed="3" result="noise"/>
            <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise"/>
            <feBlend in="SourceGraphic" in2="grayNoise" mode="multiply" result="blended"/>
            <feComposite in="blended" in2="SourceGraphic" operator="in"/>
          </filter>

          {/* Patty: coarser meat texture */}
          <filter id="pattyTex" x="-4%" y="-4%" width="108%" height="108%">
            <feTurbulence type="turbulence" baseFrequency="0.85 0.6" numOctaves="5" seed="7" result="noise"/>
            <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise"/>
            <feBlend in="SourceGraphic" in2="grayNoise" mode="multiply" result="blended"/>
            <feComposite in="blended" in2="SourceGraphic" operator="in"/>
          </filter>

          {/* Lettuce: fine leaf texture */}
          <filter id="lettuceTex" x="-4%" y="-4%" width="108%" height="108%">
            <feTurbulence type="fractalNoise" baseFrequency="1.1 0.9" numOctaves="3" seed="11" result="noise"/>
            <feColorMatrix type="saturate" values="0.4" in="noise" result="colorNoise"/>
            <feBlend in="SourceGraphic" in2="colorNoise" mode="multiply" result="blended"/>
            <feComposite in="blended" in2="SourceGraphic" operator="in"/>
          </filter>

          {/* Tomato: smooth with slight variation */}
          <filter id="tomatoTex" x="-4%" y="-4%" width="108%" height="108%">
            <feTurbulence type="fractalNoise" baseFrequency="0.35 0.45" numOctaves="2" seed="5" result="noise"/>
            <feBlend in="SourceGraphic" in2="noise" mode="softLight" result="blended"/>
            <feComposite in="blended" in2="SourceGraphic" operator="in"/>
          </filter>

          {/* Layer drop shadow */}
          <filter id="shadow" x="-8%" y="-8%" width="120%" height="130%">
            <feDropShadow dx="0" dy="3" stdDeviation="4"
              floodColor="#000000" floodOpacity="0.45"/>
          </filter>

          {/* Deeper shadow for patty */}
          <filter id="pattyShadow" x="-8%" y="-8%" width="120%" height="135%">
            <feDropShadow dx="0" dy="5" stdDeviation="7"
              floodColor="#000000" floodOpacity="0.65"/>
          </filter>
        </defs>

        {/* ════════════════════════════════════════════
            BURGER — drawn bottom-to-top so upper
            layers visually sit on top
            ════════════════════════════════════════════ */}

        {/* ── BOTTOM BUN ── */}
        <g onMouseEnter={on("bottom-bun")} onMouseLeave={off} style={{cursor:"pointer"}}>
          {/* dome body */}
          <path d="M160 308 Q160 370 300 376 Q440 370 440 308 Z"
            fill="url(#botBunGrad)" filter="url(#bunTex)"/>
          {/* flat griddled top */}
          <rect x="160" y="298" width="280" height="16" rx="4"
            fill="url(#botBunTopGrad)" filter="url(#bunTex)"/>
          {/* griddle char marks */}
          {[195,238,283,328,372,410].map((x,i) =>
            <line key={i} x1={x} y1="299" x2={x-6} y2="312"
              stroke="#5a2a08" strokeWidth="2" opacity="0.35" strokeLinecap="round"/>
          )}
          {/* butter sheen */}
          <path d="M185 302 Q230 296 260 300" fill="none"
            stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.18"/>
          {hovered==="bottom-bun" && <rect x="160" y="298" width="280" height="78" rx="4" fill="white" fillOpacity="0.07"/>}
        </g>

        {/* ── SAUCE ── */}
        <g onMouseEnter={on("sauce")} onMouseLeave={off} style={{cursor:"pointer"}}>
          <path d="M166 280 Q195 272 230 281 Q265 272 300 281 Q335 272 370 281 Q400 272 434 280 L432 296 Q398 304 370 295 Q335 304 300 295 Q265 304 230 295 Q195 304 166 296 Z"
            fill="url(#sauceGrad)" opacity={hovered==="sauce" ? 1 : 0.92}/>
          {/* sauce herb flecks */}
          {[192,245,298,352,406].map((x,i) =>
            <ellipse key={i} cx={x} cy={288} rx="3" ry="1.5"
              fill="#ff5530" opacity="0.45" transform={`rotate(${i*37} ${x} 288)`}/>
          )}
          {hovered==="sauce" && <path d="M166 280 Q195 272 230 281 Q265 272 300 281 Q335 272 370 281 Q400 272 434 280 L432 296 Q398 304 370 295 Q335 304 300 295 Q265 304 230 295 Q195 304 166 296 Z" fill="white" fillOpacity="0.09"/>}
        </g>

        {/* ── CARAMELIZED ONIONS ── */}
        <g onMouseEnter={on("onion")} onMouseLeave={off} style={{cursor:"pointer"}} filter="url(#shadow)">
          <path d="M163 258 Q184 249 208 260 Q232 249 258 261 Q282 249 308 261 Q332 249 358 261 Q382 249 408 261 Q428 252 437 258 L437 276 Q428 284 408 274 Q382 284 358 272 Q332 284 308 272 Q282 284 258 272 Q232 284 208 272 Q184 282 163 276 Z"
            fill="url(#onionGrad)" filter="url(#bunTex)"/>
          {/* individual strands */}
          {[182,212,244,276,308,340,372,404,426].map((x,i) =>
            <path key={i} d={`M${x} 256 Q${x+6} 266 ${x+1} 276`}
              fill="none" stroke="#d09030" strokeWidth="1.8" opacity="0.5" strokeLinecap="round"/>
          )}
          {/* caramel sheen */}
          <path d="M180 261 Q240 255 300 260 Q360 255 420 261" fill="none"
            stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.2"/>
          {hovered==="onion" && <path d="M163 258 Q184 249 208 260 Q232 249 258 261 Q282 249 308 261 Q332 249 358 261 Q382 249 408 261 Q428 252 437 258 L437 276 Q428 284 408 274 Q382 284 358 272 Q332 284 308 272 Q282 284 258 272 Q232 284 208 272 Q184 282 163 276 Z" fill="white" fillOpacity="0.09"/>}
        </g>

        {/* ── BEEF PATTY ── */}
        <g onMouseEnter={on("patty")} onMouseLeave={off} style={{cursor:"pointer"}} filter="url(#pattyShadow)">
          {/* main patty body */}
          <rect x="158" y="207" width="284" height="56" rx="8"
            fill="url(#pattyGrad)" filter="url(#pattyTex)"/>
          {/* top sear crust band */}
          <rect x="158" y="207" width="284" height="9" rx="8"
            fill="url(#pattyCrustGrad)"/>
          {/* bottom sear crust band */}
          <rect x="158" y="254" width="284" height="9" rx="8"
            fill="url(#pattyCrustGrad)"/>
          {/* grill marks */}
          {[182,213,244,275,306,337,368,398].map((x,i) =>
            <line key={i} x1={x} y1="210" x2={x+16} y2="261"
              stroke="#100402" strokeWidth="5.5" opacity="0.48" strokeLinecap="round"/>
          )}
          {/* fat marbling flecks */}
          {[200,240,280,322,366].map((x,i) =>
            <ellipse key={i} cx={x} cy={232} rx="11" ry="5"
              fill="#7a3010" opacity="0.28"/>
          )}
          {/* patty edge highlight */}
          <rect x="158" y="208" width="284" height="5" rx="8"
            fill="white" fillOpacity="0.06"/>
          {hovered==="patty" && <rect x="158" y="207" width="284" height="56" rx="8" fill="white" fillOpacity="0.07"/>}
        </g>

        {/* ── CHEESE ── */}
        <g onMouseEnter={on("cheese")} onMouseLeave={off} style={{cursor:"pointer"}}>
          {/* drips left */}
          <path d="M152 196 L156 216 Q153 228 150 234 L147 222 Z" fill="url(#cheeseGrad)"/>
          <path d="M163 196 L165 213 Q162 223 159 226 L158 214 Z" fill="url(#cheeseGrad)" opacity="0.85"/>
          {/* drips right */}
          <path d="M448 196 L444 216 Q447 228 450 234 L453 222 Z" fill="url(#cheeseGrad)"/>
          <path d="M437 196 L435 212 Q437 222 440 225 L441 213 Z" fill="url(#cheeseGrad)" opacity="0.85"/>
          {/* main slice */}
          <rect x="152" y="192" width="296" height="18" rx="2" fill="url(#cheeseGrad)"/>
          {/* gloss shine */}
          <rect x="158" y="193" width="282" height="5" rx="2" fill="white" fillOpacity="0.22"/>
          {hovered==="cheese" && <rect x="152" y="192" width="296" height="18" rx="2" fill="white" fillOpacity="0.12"/>}
        </g>

        {/* ── TOMATO ── */}
        <g onMouseEnter={on("tomato")} onMouseLeave={off} style={{cursor:"pointer"}} filter="url(#shadow)">
          <rect x="163" y="173" width="274" height="23" rx="5"
            fill="url(#tomatoGrad)" filter="url(#tomatoTex)"/>
          {/* seed chambers */}
          {[193,236,279,322,367,408].map((x,i) =>
            <ellipse key={i} cx={x} cy={184} rx="14" ry="7"
              fill="#cc2200" fillOpacity="0.28"/>
          )}
          {/* seeds */}
          {[193,236,279,322,367,408].map((x,i) =>
            <ellipse key={i} cx={x} cy={184} rx="4.5" ry="2.8"
              fill="#ff9980" fillOpacity="0.65"/>
          )}
          {/* skin shine */}
          <rect x="168" y="175" width="264" height="7" rx="3.5"
            fill="white" fillOpacity="0.2"/>
          {hovered==="tomato" && <rect x="163" y="173" width="274" height="23" rx="5" fill="white" fillOpacity="0.1"/>}
        </g>

        {/* ── LETTUCE ── */}
        <g onMouseEnter={on("lettuce")} onMouseLeave={off} style={{cursor:"pointer"}} filter="url(#shadow)">
          <path d="M150 158 Q165 146 181 159 Q196 147 212 160 Q228 147 244 160 Q260 148 276 160 Q292 148 308 160 Q324 147 340 160 Q357 148 372 160 Q388 148 404 160 Q420 148 450 158 L450 175 Q420 183 404 173 Q388 183 372 173 Q357 183 340 173 Q324 183 308 173 Q292 183 276 173 Q260 183 244 173 Q228 183 212 173 Q196 183 181 173 Q165 183 150 175 Z"
            fill="url(#lettuceGrad)" filter="url(#lettuceTex)"/>
          {/* leaf veins */}
          {[168,200,232,264,296,328,360,392,424].map((x,i) =>
            <line key={i} x1={x} y1="157" x2={x-2} y2="175"
              stroke="#165006" strokeWidth="1" opacity="0.35"/>
          )}
          {/* highlight ridge */}
          <path d="M160 161 Q230 153 300 161 Q370 153 440 161" fill="none"
            stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.14"/>
          {hovered==="lettuce" && <path d="M150 158 Q165 146 181 159 Q196 147 212 160 Q228 147 244 160 Q260 148 276 160 Q292 148 308 160 Q324 147 340 160 Q357 148 372 160 Q388 148 404 160 Q420 148 450 158 L450 175 Q420 183 404 173 Q388 183 372 173 Q357 183 340 173 Q324 183 308 173 Q292 183 276 173 Q260 183 244 173 Q228 183 212 173 Q196 183 181 173 Q165 183 150 175 Z" fill="white" fillOpacity="0.1"/>}
        </g>

        {/* ── TOP BUN ── */}
        <g onMouseEnter={on("top-bun")} onMouseLeave={off} style={{cursor:"pointer"}} filter="url(#shadow)">
          {/* dome */}
          <ellipse cx="300" cy="92" rx="142" ry="68"
            fill="url(#topBunGrad)" filter="url(#bunTex)"/>
          {/* flat underside */}
          <rect x="158" y="148" width="284" height="16" rx="3"
            fill="url(#bunUnderGrad)" filter="url(#bunTex)"/>
          {/* gloss highlight */}
          <ellipse cx="272" cy="70" rx="52" ry="20"
            fill="white" fillOpacity="0.17" transform="rotate(-8 272 70)"/>
          {/* secondary soft highlight */}
          <ellipse cx="295" cy="88" rx="30" ry="10"
            fill="white" fillOpacity="0.07"/>
          {/* sesame seeds */}
          {[
            [260, 66, -18], [286, 56, 4], [312, 62, 22],
            [336, 76, -10], [248, 80, 14], [308, 84, -22],
            [274, 96,  16], [332, 96,  4], [256, 104, -8],
          ].map(([cx, cy, rot], i) => (
            <g key={i} transform={`rotate(${rot} ${cx} ${cy})`}>
              <ellipse cx={cx} cy={cy} rx="8.5" ry="4.5" fill="url(#seedGrad)"/>
              {/* seed crease */}
              <line x1={cx-5} y1={cy} x2={cx+5} y2={cy}
                stroke="#b09030" strokeWidth="0.8" opacity="0.6"/>
            </g>
          ))}
          {hovered==="top-bun" && <ellipse cx="300" cy="92" rx="142" ry="68" fill="white" fillOpacity="0.07"/>}
        </g>

        {/* ════════════════════════════════════
            DIAGRAM LABELS & CONNECTOR LINES
            ════════════════════════════════════ */}
        {LAYERS.map((layer) => {
          const isLeft  = layer.side === "left";
          const isHov   = hovered === layer.id;
          const burgerX = isLeft ? 158 : 442;
          const lineEndX = isLeft ? 148 : 452;
          const textX   = isLeft ? 12  : 460;

          return (
            <g key={layer.id + "-lbl"}>
              {/* connector line */}
              <line
                x1={burgerX} y1={layer.lineY}
                x2={lineEndX} y2={layer.lineY}
                stroke={isHov ? "#ffffff" : "#93c5fd"}
                strokeWidth={isHov ? 1.5 : 1}
                strokeDasharray={isHov ? "none" : "5 3"}
                style={{transition:"all 0.2s"}}
              />
              {/* dot at burger surface */}
              <circle
                cx={burgerX} cy={layer.lineY} r="2.5"
                fill={isHov ? "#ffffff" : "#60a5fa"}
                style={{transition:"all 0.2s"}}
              />
              {/* ingredient name */}
              <text
                x={textX} y={layer.labelY - 2}
                fontSize="11" fontWeight={isHov ? "800" : "600"}
                fill={isHov ? "#ffffff" : "#bfdbfe"}
                fontFamily="system-ui,sans-serif"
                style={{transition:"all 0.2s", opacity: isHov ? 1 : 0.7}}
              >
                {layer.label}
              </text>
              {/* description sub-line */}
              <text
                x={textX} y={layer.labelY + 11}
                fontSize="9"
                fill={isHov ? "#dbeafe" : "#93c5fd"}
                fontFamily="system-ui,sans-serif"
                style={{transition:"all 0.2s", opacity: isHov ? 1 : 0.55}}
              >
                {layer.desc}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
