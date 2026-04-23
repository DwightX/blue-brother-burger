"use client";

import { useEffect, useState } from "react";

function toFlag(code: string): string {
  return code
    .toUpperCase()
    .replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));
}

export default function ClockFlag() {
  const [now,  setNow]  = useState<Date | null>(null);
  const [flag, setFlag] = useState("");

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then((r) => r.json())
      .then((d) => { if (d.country_code) setFlag(toFlag(d.country_code)); })
      .catch(() => {});
  }, []);

  if (!now) return null;

  const month   = now.getMonth() + 1;
  const day     = now.getDate();
  const year    = String(now.getFullYear()).slice(2);
  const hours   = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  const ampm    = hours >= 12 ? "PM" : "AM";
  const h12     = hours % 12 || 12;

  return (
    <div className="fixed bottom-6 right-8 z-40 flex items-center gap-2 pointer-events-none">
      {flag && <span className="text-sm leading-none">{flag}</span>}
      <span className="num text-[#0000ff] opacity-40 text-xs">
        {month}.{day}.{year} {h12}:{minutes}:{seconds} {ampm}
      </span>
    </div>
  );
}
