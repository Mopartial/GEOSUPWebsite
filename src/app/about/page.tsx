export const metadata = {
  title: "About | Jiamei Glass Manufacturing",
  description:
    "Learn about Jiamei's precision glass manufacturing, sustainability, and global service.",
};

const pillars = [
  {
    title: "Precision manufacturing",
    body: "Custom float, tempered, and laminated glass built on ISO-certified lines with inline QA.",
  },
  {
    title: "Architectural partnerships",
    body: "Curtain wall, façade, and interior glazing programs delivered with just-in-time logistics.",
  },
  {
    title: "Sustainability",
    body: "Electric furnaces, recycled cullet, and closed-loop water reuse to cut embodied carbon.",
  },
  {
    title: "Global support",
    body: "Engineering assistance, shop drawings, and post-installation service across regions.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-neutral-50 text-neutral-900">
      <div className="mx-auto max-w-5xl px-6 py-14">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-500">
          About Jiamei
        </p>
        <h1 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">
          Glass manufacturing for modern architecture and premium products.
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-neutral-600">
          Jiamei blends precision equipment with sustainable operations to deliver glass that
          performs, looks exceptional, and arrives on schedule. From architectural façades to
          specialty interior programs, we support builders, designers, and OEM partners end to
          end.
        </p>

        <div className="mt-8 grid gap-8 md:grid-cols-[1.1fr_1fr]">
          <div className="grid gap-6 sm:grid-cols-2">
          {pillars.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"
            >
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-neutral-600">{item.body}</p>
            </div>
          ))}
        </div>
          <div className="overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/124.jpg"
              alt="Jiamei glass panels in production"
              className="h-56 w-full object-cover"
            />
            <div className="px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-500">
                Jiamei — make your dream
              </p>
              <p className="mt-1 text-xs text-neutral-600">
                Precision cutting, tempering, and lamination lines built for consistent quality.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Capabilities snapshot</h2>
          <ul className="mt-3 space-y-2 text-sm text-neutral-700">
            <li>• Float, tempered, laminated, and low-E coatings</li>
            <li>• CNC edge finishing, drilling, and silk-screen printing</li>
            <li>• IGU assembly with warm-edge spacers and argon fill</li>
            <li>• Custom packaging and export-ready logistics</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

