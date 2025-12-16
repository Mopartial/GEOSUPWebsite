export const metadata = {
  title: "Contact | Jiamei Glass",
  description: "Contact Jiamei Glass for quotes, samples, and project support.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-sky-50 text-neutral-900">
      <div className="mx-auto max-w-4xl px-6 py-14">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-500">
          Contact
        </p>
        <h1 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">
          Let&apos;s make your glass project real.
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-neutral-600">
          Share your drawings, specs, and schedule. Our team will respond with feasibility,
          lead times, and pricing options.
        </p>

        <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Project brief</h2>
            <form className="mt-4 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-neutral-800">
                  Name
                  <input
                    className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                    placeholder="Your name"
                  />
                </label>
                <label className="text-sm font-medium text-neutral-800">
                  Company
                  <input
                    className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                    placeholder="Studio / contractor"
                  />
                </label>
              </div>
              <label className="text-sm font-medium text-neutral-800">
                Email
                <input
                  type="email"
                  className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                  placeholder="you@example.com"
                />
              </label>
              <label className="text-sm font-medium text-neutral-800">
                Project details
                <textarea
                  rows={4}
                  className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                  placeholder="Dimensions, glass type, volume, location, and timeline."
                />
              </label>
              <button
                type="button"
                className="mt-2 inline-flex rounded-full bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
              >
                Send inquiry (demo)
              </button>
              <p className="text-xs text-neutral-500">
                This form is a demo. Connect it to your email or CRM to receive submissions.
              </p>
            </form>
          </div>

          <aside className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6 text-sm text-neutral-700 shadow-sm">
            <h2 className="text-base font-semibold text-neutral-900">Contact details</h2>
            <p>
              <span className="font-medium">Email:</span> sales@jiameiglass.com
            </p>
            <p>
              <span className="font-medium">Phone:</span> +1 (555) 012-4567
            </p>
            <p>
              <span className="font-medium">Address:</span> Jiamei Glass Manufacturing, Industrial
              Zone, Shenzhen
            </p>
            <p className="pt-2 text-xs text-neutral-500">
              Jiamei — <span className="italic">make your dream</span>.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}


