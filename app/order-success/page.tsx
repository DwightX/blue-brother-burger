import Link from "next/link";

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  return (
    <main className="min-h-screen flex items-center justify-center px-8">
      <div className="max-w-sm w-full">

        <p className="text-[#0000ff] opacity-40 text-xs tracking-widest uppercase mb-6">Confirmed</p>

        <h1 className="text-[#0000ff] text-xl font-extrabold mb-4">Order received.</h1>

        <p className="text-[#0000ff] opacity-60 text-sm leading-relaxed mb-8">
          We&apos;ll send pick-up details to your email. See you Saturday.
        </p>

        <div className="border border-[rgba(0,0,255,0.1)] p-5 mb-8 space-y-4">
          {[
            { label: "Location", value: "Clearwater, Florida (address in email)" },
            { label: "Day",      value: "Saturday · 11am – 4pm or sell-out" },
            { label: "Bring",    value: "Your order confirmation email" },
          ].map(({ label, value }) => (
            <div key={label}>
              <p className="text-[#0000ff] opacity-40 text-[10px] uppercase tracking-widest">{label}</p>
              <p className="text-[#0000ff] text-xs mt-0.5">{value}</p>
            </div>
          ))}
        </div>

        {session_id && (
          <p className="text-[#0000ff] opacity-20 text-[10px] mb-6 break-all">{session_id}</p>
        )}

        <Link
          href="/"
          className="text-[#0000ff] text-xs opacity-50 hover:opacity-100 transition-opacity underline underline-offset-2"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
