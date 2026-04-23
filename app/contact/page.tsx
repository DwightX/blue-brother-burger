import Image from "next/image";
import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="max-w-2xl mx-auto px-8 pt-32 pb-24">

      {/* Photo */}
      <div className="w-full aspect-[4/3] relative overflow-hidden border border-[rgba(0,0,255,0.08)] mb-12">
        <Image
          src="/dwight.jpg"
          alt="Dwight Carter"
          fill
          className="object-cover object-top"
          priority
        />
      </div>

      {/* Name + origin */}
      <div className="mb-10">
        <p className="text-[#0000ff] opacity-40 text-xs tracking-widest uppercase mb-2">Founder</p>
        <h1 className="text-[#0000ff] text-2xl font-extrabold mb-1">Dwight Carter</h1>
        <p className="text-[#0000ff] opacity-40 text-xs">Origins — Southern California</p>
      </div>

      <div className="border-t border-[rgba(0,0,255,0.08)] mb-10" />

      {/* Contact */}
      <div className="space-y-6 mb-10">
        <div>
          <p className="text-[#0000ff] opacity-40 text-[10px] uppercase tracking-widest mb-1">Email</p>
          <a
            href="mailto:bluebrotherburger@gmail.com"
            className="text-[#0000ff] text-sm hover:opacity-60 transition-opacity"
          >
            bluebrotherburger@gmail.com
          </a>
        </div>

        <div>
          <p className="text-[#0000ff] opacity-40 text-[10px] uppercase tracking-widest mb-1">Location</p>
          <p className="text-[#0000ff] text-sm">Clearwater, Florida</p>
        </div>
      </div>

      <div className="border-t border-[rgba(0,0,255,0.08)] mb-10" />

      {/* Socials */}
      <div className="space-y-4">
        <p className="text-[#0000ff] opacity-40 text-[10px] uppercase tracking-widest">Socials</p>
        <div className="space-y-3">
          {[
            { label: "Instagram", href: "https://instagram.com/bluebrotherburger" },
            { label: "TikTok",    href: "https://tiktok.com/@bluebrotherburger"   },
            { label: "X",         href: "https://x.com/bluebrotherburger"         },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between group"
            >
              <span className="text-[#0000ff] text-sm opacity-70 group-hover:opacity-100 transition-opacity">
                {label}
              </span>
              <span className="text-[#0000ff] opacity-20 text-xs group-hover:opacity-60 transition-opacity">↗</span>
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-[rgba(0,0,255,0.08)] mt-10 pt-8">
        <Link href="/" className="text-[#0000ff] opacity-40 text-xs hover:opacity-100 transition-opacity">
          ← Back
        </Link>
      </div>

    </main>
  );
}
