"use client";

import { useState } from "react";

interface Layer {
  id: string;
  label: string;
  description: string;
  labelSide: "left" | "right";
  labelY: number;
  lineEndX: number;
  lineEndY: number;
}

const LAYERS: Layer[] = [
  {
    id: "top-bun",
    label: "toasted brioche bun",
    description: "golden sesame-seed crown",
    labelSide: "right",
    labelY: 72,
    lineEndX: 310,
    lineEndY: 78,
  },
  {
    id: "lettuce",
    label: "crispy iceberg lettuce",
    description: "fresh & chilled",
    labelSide: "left",
    labelY: 138,
    lineEndX: 190,
    lineEndY: 142,
  },
  {
    id: "tomato",
    label: "heirloom tomato",
    description: "thick-sliced & juicy",
    labelSide: "right",
    labelY: 172,
    lineEndX: 310,
    lineEndY: 176,
  },
  {
    id: "cheese",
    label: "american cheese",
    description: "double smash-melt",
    labelSide: "left",
    labelY: 208,
    lineEndX: 190,
    lineEndY: 211,
  },
  {
    id: "patty",
    label: "smash beef patty",
    description: "80/20 chuck blend",
    labelSide: "right",
    labelY: 248,
    lineEndX: 310,
    lineEndY: 252,
  },
  {
    id: "onion",
    label: "caramelized onions",
    description: "slow-cooked & sweet",
    labelSide: "left",
    labelY: 288,
    lineEndX: 190,
    lineEndY: 291,
  },
  {
    id: "sauce",
    label: "blue brother sauce",
    description: "secret house blend",
    labelSide: "right",
    labelY: 316,
    lineEndX: 310,
    lineEndY: 318,
  },
  {
    id: "bottom-bun",
    label: "toasted bottom bun",
    description: "butter-griddled base",
    labelSide: "left",
    labelY: 352,
    lineEndX: 190,
    lineEndY: 350,
  },
];

export default function HamburgerDiagram() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="relative w-full max-w-2xl mx-auto select-none">
      <svg
        viewBox="0 0 500 430"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        aria-label="Blue Brother Burger diagram"
      >
        {/* ── Diagram lines & labels ── */}
        {LAYERS.map((layer) => {
          const isHovered = hovered === layer.id;
          const isLeft = layer.labelSide === "left";
          const labelX = isLeft ? 10 : 370;
          const lineStartX = isLeft ? 148 : 352;

          return (
            <g key={layer.id}>
              {/* connector line */}
              <line
                x1={lineStartX}
                y1={layer.lineEndY}
                x2={layer.lineEndX}
                y2={layer.lineEndY}
                stroke={isHovered ? "#ffffff" : "#93c5fd"}
                strokeWidth={isHovered ? 1.5 : 1}
                strokeDasharray={isHovered ? "none" : "4 3"}
                style={{ transition: "all 0.2s" }}
              />
              {/* label group */}
              <g
                style={{
                  opacity: isHovered ? 1 : 0.55,
                  transition: "opacity 0.2s",
                }}
              >
                <text
                  x={isLeft ? labelX + 2 : labelX}
                  y={layer.labelY - 2}
                  fontSize="10"
                  fontWeight={isHovered ? "800" : "600"}
                  fill={isHovered ? "#ffffff" : "#bfdbfe"}
                  fontFamily="system-ui, sans-serif"
                  textAnchor={isLeft ? "start" : "start"}
                >
                  {layer.label}
                </text>
                <text
                  x={isLeft ? labelX + 2 : labelX}
                  y={layer.labelY + 10}
                  fontSize="8.5"
                  fill={isHovered ? "#dbeafe" : "#93c5fd"}
                  fontFamily="system-ui, sans-serif"
                  textAnchor={isLeft ? "start" : "start"}
                >
                  {layer.description}
                </text>
              </g>
            </g>
          );
        })}

        {/* ══════════════════════════════
            VECTORIZED BURGER LAYERS
            center X=250, width ~160
            ══════════════════════════════ */}

        {/* ── Top Bun ── */}
        <g
          id="top-bun"
          onMouseEnter={() => setHovered("top-bun")}
          onMouseLeave={() => setHovered(null)}
          style={{ cursor: "pointer" }}
        >
          {/* bun dome */}
          <ellipse
            cx="250"
            cy="80"
            rx="80"
            ry="42"
            fill={hovered === "top-bun" ? "#1d4ed8" : "#1e40af"}
            stroke={hovered === "top-bun" ? "#ffffff" : "#3b82f6"}
            strokeWidth="2"
            style={{ transition: "all 0.2s" }}
          />
          {/* sesame seeds */}
          {[
            [235, 68],
            [255, 60],
            [275, 70],
            [245, 78],
            [265, 82],
            [222, 76],
          ].map(([cx, cy], i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx="5"
              ry="3"
              transform={`rotate(${i * 30}, ${cx}, ${cy})`}
              fill={hovered === "top-bun" ? "#93c5fd" : "#60a5fa"}
              opacity="0.7"
              style={{ transition: "all 0.2s" }}
            />
          ))}
          {/* bun bottom flat */}
          <rect
            x="170"
            y="114"
            width="160"
            height="10"
            rx="2"
            fill={hovered === "top-bun" ? "#1d4ed8" : "#1e40af"}
            stroke={hovered === "top-bun" ? "#ffffff" : "#3b82f6"}
            strokeWidth="1.5"
            style={{ transition: "all 0.2s" }}
          />
        </g>

        {/* ── Lettuce ── */}
        <g
          id="lettuce"
          onMouseEnter={() => setHovered("lettuce")}
          onMouseLeave={() => setHovered(null)}
          style={{ cursor: "pointer" }}
        >
          <path
            d="M168 128 Q185 118 200 130 Q215 120 230 132 Q245 122 260 132 Q275 120 290 130 Q305 120 332 128 L332 140 Q305 148 290 138 Q275 148 260 138 Q245 148 230 138 Q215 148 200 138 Q185 148 168 140 Z"
            fill={hovered === "lettuce" ? "#1d4ed8" : "#1e3a8a"}
            stroke={hovered === "lettuce" ? "#ffffff" : "#3b82f6"}
            strokeWidth="1.5"
            style={{ transition: "all 0.2s" }}
          />
          {/* lettuce texture lines */}
          {[190, 215, 240, 265, 295, 318].map((x, i) => (
            <line
              key={i}
              x1={x}
              y1="125"
              x2={x - 3}
              y2="143"
              stroke={hovered === "lettuce" ? "#93c5fd" : "#60a5fa"}
              strokeWidth="1"
              opacity="0.5"
            />
          ))}
        </g>

        {/* ── Tomato ── */}
        <g
          id="tomato"
          onMouseEnter={() => setHovered("tomato")}
          onMouseLeave={() => setHovered(null)}
          style={{ cursor: "pointer" }}
        >
          <rect
            x="178"
            y="142"
            width="144"
            height="18"
            rx="3"
            fill={hovered === "tomato" ? "#2563eb" : "#1d4ed8"}
            stroke={hovered === "tomato" ? "#ffffff" : "#3b82f6"}
            strokeWidth="1.5"
            style={{ transition: "all 0.2s" }}
          />
          {/* tomato seed pockets */}
          {[205, 240, 275, 308].map((x, i) => (
            <ellipse
              key={i}
              cx={x}
              cy="151"
              rx="10"
              ry="5"
              fill={hovered === "tomato" ? "#3b82f6" : "#2563eb"}
              opacity="0.6"
            />
          ))}
        </g>

        {/* ── Cheese ── */}
        <g
          id="cheese"
          onMouseEnter={() => setHovered("cheese")}
          onMouseLeave={() => setHovered(null)}
          style={{ cursor: "pointer" }}
        >
          {/* cheese drips left & right */}
          <path
            d="M175 160 L175 174 Q172 180 168 183 L168 174 Z"
            fill={hovered === "cheese" ? "#60a5fa" : "#3b82f6"}
            style={{ transition: "all 0.2s" }}
          />
          <path
            d="M325 160 L325 174 Q328 180 332 183 L332 174 Z"
            fill={hovered === "cheese" ? "#60a5fa" : "#3b82f6"}
            style={{ transition: "all 0.2s" }}
          />
          <rect
            x="175"
            y="160"
            width="150"
            height="12"
            rx="1"
            fill={hovered === "cheese" ? "#60a5fa" : "#3b82f6"}
            stroke={hovered === "cheese" ? "#ffffff" : "#93c5fd"}
            strokeWidth="1.5"
            style={{ transition: "all 0.2s" }}
          />
        </g>

        {/* ── Beef Patty ── */}
        <g
          id="patty"
          onMouseEnter={() => setHovered("patty")}
          onMouseLeave={() => setHovered(null)}
          style={{ cursor: "pointer" }}
        >
          <rect
            x="172"
            y="174"
            width="156"
            height="36"
            rx="5"
            fill={hovered === "patty" ? "#1e40af" : "#172554"}
            stroke={hovered === "patty" ? "#ffffff" : "#3b82f6"}
            strokeWidth="2"
            style={{ transition: "all 0.2s" }}
          />
          {/* sear marks */}
          {[200, 230, 260, 290].map((x, i) => (
            <line
              key={i}
              x1={x}
              y1="178"
              x2={x + 8}
              y2="206"
              stroke={hovered === "patty" ? "#93c5fd" : "#2563eb"}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.6"
            />
          ))}
          {/* patty texture bumps */}
          {[
            [195, 187],
            [218, 183],
            [240, 190],
            [263, 184],
            [285, 188],
            [305, 182],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="3.5"
              fill={hovered === "patty" ? "#2563eb" : "#1e3a8a"}
              opacity="0.5"
            />
          ))}
        </g>

        {/* ── Caramelized Onions ── */}
        <g
          id="onion"
          onMouseEnter={() => setHovered("onion")}
          onMouseLeave={() => setHovered(null)}
          style={{ cursor: "pointer" }}
        >
          <path
            d="M175 212 Q192 205 210 214 Q228 207 246 215 Q264 207 282 214 Q300 207 325 212 L325 226 Q300 232 282 224 Q264 232 246 225 Q228 232 210 226 Q192 233 175 226 Z"
            fill={hovered === "onion" ? "#1d4ed8" : "#1e3a8a"}
            stroke={hovered === "onion" ? "#ffffff" : "#3b82f6"}
            strokeWidth="1.5"
            style={{ transition: "all 0.2s" }}
          />
          {/* onion ring arcs */}
          {[200, 230, 258, 290].map((x, i) => (
            <path
              key={i}
              d={`M${x} 213 Q${x + 7} 218 ${x} 225`}
              fill="none"
              stroke={hovered === "onion" ? "#93c5fd" : "#60a5fa"}
              strokeWidth="1"
              opacity="0.6"
            />
          ))}
        </g>

        {/* ── Sauce ── */}
        <g
          id="sauce"
          onMouseEnter={() => setHovered("sauce")}
          onMouseLeave={() => setHovered(null)}
          style={{ cursor: "pointer" }}
        >
          <path
            d="M178 228 Q210 224 250 228 Q290 224 322 228 L320 242 Q285 248 250 244 Q215 248 180 242 Z"
            fill={hovered === "sauce" ? "#2563eb" : "#1d4ed8"}
            stroke={hovered === "sauce" ? "#ffffff" : "#60a5fa"}
            strokeWidth="1.5"
            style={{ transition: "all 0.2s" }}
          />
          {/* sauce drip detail */}
          {[200, 250, 300].map((x, i) => (
            <path
              key={i}
              d={`M${x} 244 Q${x + 4} 252 ${x} 258`}
              fill={hovered === "sauce" ? "#3b82f6" : "#2563eb"}
              opacity="0.5"
            />
          ))}
        </g>

        {/* ── Bottom Bun ── */}
        <g
          id="bottom-bun"
          onMouseEnter={() => setHovered("bottom-bun")}
          onMouseLeave={() => setHovered(null)}
          style={{ cursor: "pointer" }}
        >
          {/* bun top flat */}
          <rect
            x="172"
            y="260"
            width="156"
            height="10"
            rx="2"
            fill={hovered === "bottom-bun" ? "#1d4ed8" : "#1e40af"}
            stroke={hovered === "bottom-bun" ? "#ffffff" : "#3b82f6"}
            strokeWidth="1.5"
            style={{ transition: "all 0.2s" }}
          />
          {/* bun body dome (inverted) */}
          <path
            d="M172 270 Q172 310 250 318 Q328 310 328 270 Z"
            fill={hovered === "bottom-bun" ? "#1d4ed8" : "#1e40af"}
            stroke={hovered === "bottom-bun" ? "#ffffff" : "#3b82f6"}
            strokeWidth="2"
            style={{ transition: "all 0.2s" }}
          />
          {/* butter sheen */}
          <path
            d="M185 280 Q210 274 230 278"
            fill="none"
            stroke={hovered === "bottom-bun" ? "#93c5fd" : "#60a5fa"}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.4"
          />
        </g>

        {/* ── Hover tooltip badge ── */}
        {hovered && (() => {
          const layer = LAYERS.find((l) => l.id === hovered)!;
          const isLeft = layer.labelSide === "left";
          return (
            <g>
              <rect
                x={isLeft ? 6 : 358}
                y={layer.labelY - 18}
                width="130"
                height="36"
                rx="6"
                fill="#1e3a8a"
                stroke="#ffffff"
                strokeWidth="1.5"
                opacity="0.95"
              />
              <text
                x={isLeft ? 12 : 364}
                y={layer.labelY - 4}
                fontSize="10.5"
                fontWeight="800"
                fill="#ffffff"
                fontFamily="system-ui, sans-serif"
              >
                {layer.label}
              </text>
              <text
                x={isLeft ? 12 : 364}
                y={layer.labelY + 9}
                fontSize="9"
                fill="#93c5fd"
                fontFamily="system-ui, sans-serif"
              >
                {layer.description}
              </text>
            </g>
          );
        })()}
      </svg>
    </div>
  );
}
