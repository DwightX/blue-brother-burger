"use client";

import { useEffect, useRef } from "react";

const SIZE   = 12;
const SPEED  = 0.9;

function BurgerSVG() {
  return (
    <svg viewBox="0 0 100 90" width={SIZE} height={SIZE} xmlns="http://www.w3.org/2000/svg">
      {/* Top bun dome */}
      <path d="M10,42 Q8,4 50,4 Q92,4 90,42 Z" fill="#E8A060" stroke="#3D1A08" strokeWidth="2.5"/>
      {/* Top bun base band */}
      <ellipse cx="50" cy="42" rx="40" ry="7" fill="#D08040" stroke="#3D1A08" strokeWidth="2"/>

      {/* Sesame seeds */}
      <ellipse cx="30" cy="20" rx="4" ry="2" fill="#B06020" transform="rotate(-25 30 20)"/>
      <ellipse cx="50" cy="13" rx="4" ry="2" fill="#B06020"/>
      <ellipse cx="70" cy="20" rx="4" ry="2" fill="#B06020" transform="rotate(25 70 20)"/>
      <ellipse cx="22" cy="32" rx="3" ry="1.5" fill="#B06020"/>
      <ellipse cx="78" cy="32" rx="3" ry="1.5" fill="#B06020"/>

      {/* Eyes + smile */}
      <circle cx="38" cy="28" r="2" fill="#3D1A08"/>
      <circle cx="62" cy="28" r="2" fill="#3D1A08"/>
      <path d="M36,34 Q50,43 64,34" stroke="#3D1A08" strokeWidth="2" fill="none" strokeLinecap="round"/>

      {/* Lettuce */}
      <path d="M8,48 Q14,42 20,48 Q26,54 32,48 Q38,42 44,48 Q50,54 56,48 Q62,42 68,48 Q74,54 80,48 Q86,42 92,48 L92,56 Q86,50 80,56 Q74,62 68,56 Q62,50 56,56 Q50,62 44,56 Q38,50 32,56 Q26,62 20,56 Q14,50 8,56 Z" fill="#5DB840" stroke="#3D1A08" strokeWidth="1.5"/>

      {/* Tomato */}
      <ellipse cx="50" cy="58" rx="37" ry="6" fill="#E04040" stroke="#3D1A08" strokeWidth="1.5"/>

      {/* Patty */}
      <rect x="11" y="62" width="78" height="11" rx="3" fill="#3A1505" stroke="#2A0F04" strokeWidth="1.5"/>

      {/* Cheese */}
      <path d="M8,73 L14,67 L86,67 L92,73 L92,78 L8,78 Z" fill="#F4C840" stroke="#3D1A08" strokeWidth="1.5"/>

      {/* Bottom bun */}
      <ellipse cx="50" cy="81" rx="40" ry="8" fill="#E8A060" stroke="#3D1A08" strokeWidth="2"/>
      <ellipse cx="50" cy="87" rx="38" ry="4" fill="#D08040" stroke="#3D1A08" strokeWidth="1.5"/>
    </svg>
  );
}

export default function BouncingBurger() {
  const ref = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 120, y: 180 });
  const vel = useRef({ x: SPEED, y: SPEED * 0.65 });

  useEffect(() => {
    let raf: number;

    function tick() {
      const el = ref.current;
      if (!el) return;

      const maxX = window.innerWidth  - SIZE;
      const maxY = window.innerHeight - SIZE;

      pos.current.x += vel.current.x;
      pos.current.y += vel.current.y;

      if (pos.current.x <= 0 || pos.current.x >= maxX) {
        vel.current.x *= -1;
        pos.current.x  = Math.max(0, Math.min(maxX, pos.current.x));
      }
      if (pos.current.y <= 0 || pos.current.y >= maxY) {
        vel.current.y *= -1;
        pos.current.y  = Math.max(0, Math.min(maxY, pos.current.y));
      }

      el.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`;
      raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden">
      <div ref={ref} className="absolute top-0 left-0">
        <BurgerSVG />
      </div>
    </div>
  );
}
