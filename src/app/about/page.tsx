import Image from "next/image";
import { Award, Leaf, Globe, Factory, Users, Target } from "lucide-react";

export const metadata = {
  title: "About | Geosup",
  description:
    "Learn about Geosup – a research and technology company specializing in geospatial solutions, advanced mapping technologies, and innovative engineering services.",
};

const pillars = [
  {
    icon: Factory,
    title: "Build Trust",
    body: "Foster trust by demonstrating accountability and integrity in every interaction with customers, partners, and team members. Communicate with clarity, honor your commitments, support one another, listen actively, speak transparently, and consistently treat others with respect.",
    color: "blue",
  },
  {
    icon: Award,
    title: "Always be Growing",
    body: "We continuously challenge ourselves to improve, embrace experimentation, and actively seek meaningful, actionable feedback. We listen, learn from setbacks, and demonstrate resilience in the face of challenges. We remain open to new ideas, take thoughtful risks, and evaluate our actions with balance, honesty, and accountability.",
    color: "emerald",
  },
  {
    icon: Leaf,
    title: "Be Bold",
    body: "We think boldly and act with vision. We challenge conventional thinking and continuously reimagine how to shape the future. We innovate with confidence, anticipate what lies ahead, remove obstacles, and step into unfamiliar territory with courage and purpose.",
    color: "green",
  },
  {
    icon: Globe,
    title: "Be Curious",
    body: "We are driven by curiosity. It inspires us to explore deeply, challenge assumptions, innovate continuously, and discover better solutions. We never stop learning and consistently seek new knowledge to improve ourselves and the impact we create.",
    color: "purple",
  },
  {
    icon: Users,
    title: "Expert Team",
    body: "Our strength lies in a team of highly skilled professionals who bring deep technical expertise and practical experience to every project. We invest in talent, foster continuous learning, and encourage collaboration to deliver innovative and high-quality solutions. By combining academic insight with industry experience, our team turns complex challenges into impactful results.",
    color: "rose",
  },
  {
    icon: Target,
    title: "Innovation Driven",
    body: "Innovation is at the core of everything we do. We continuously explore new ideas, leverage cutting-edge technologies, and develop creative solutions to solve complex challenges. By embracing change and forward-thinking approaches, we deliver impactful results that shape the future and drive meaningful progress.",
    color: "orange",
  },
];

const capabilities = [
  "Vision Base Navigation",
  "Traffic Monitoring",
  " Aerial & 3D City Mapping",
  "Cultural Heritage",
  "Mine Mapping",
  "Rescue Mission",
  "GIS Surveying",
  "Agriculture & Forestry",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-emerald-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600">
                about Us
              </p>
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
                Exploring Knowledge{" "}
                <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                   Shaping the Future
                </span>
              </h1>
              <p className="text-lg text-neutral-600">
                We’re a research-driven center working at the intersection of UAV technology and artificial intelligence.
                Our work includes UAV system design, AI-powered aerial analytics, and applied research aimed at solving real-world problems.
              </p>
              <p className="text-lg text-neutral-600">
                By combining engineering precision with scientific inquiry, we develop intelligent aerial systems for industries, infrastructure, and innovation
              </p>
            </div>
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
                <Image
                  src="/uploads/co2.webp"
                  alt="About"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                  priority
                  // style={{
                  // WebkitMaskImage: "radial-gradient(circle, black 50%, transparent 51%)",
                  // maskImage: "radial-gradient(circle, black 50%, transparent 51%)",
                  //       }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-neutral-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Our Values
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">What Drives Us</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((item) => {
              const Icon = item.icon;
              const colorClasses = {
                blue: "bg-blue-100 text-blue-600",
                emerald: "bg-emerald-100 text-emerald-600",
                green: "bg-green-100 text-green-600",
                purple: "bg-purple-100 text-purple-600",
                rose: "bg-rose-100 text-rose-600",
                orange: "bg-orange-100 text-orange-600",
              };
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div className={`inline-flex rounded-lg p-3 ${colorClasses[item.color as keyof typeof colorClasses]}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm text-neutral-600">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-3xl border-2 border-blue-100 bg-gradient-to-br from-blue-50 to-emerald-50 p-8 md:p-12">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-3xl font-bold">Our Capabilities</h2>
                <p className="mt-4 text-lg text-neutral-600">
                  Our R&D company, based at the University of Tehran, delivers innovative geospatial solutions and advanced engineering services. We specialize in Software Development, Orthophoto, LiDAR, and Photogrammetry to turn research into practical applications.
                </p>
              </div>
              <div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {capabilities.map((capability) => (
                    <li key={capability} className="flex items-center gap-2 text-neutral-700">
                      <div className="h-2 w-2 rounded-full bg-blue-600" />
                      {capability}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="bg-gradient-to-r from-blue-600 to-emerald-600 py-16">
        <div className="mx-auto max-w-4xl px-6 text-center text-white">
          <h2 className="text-3xl font-bold sm:text-4xl">Our Mission</h2>
          <p className="mt-6 text-lg opacity-90">
            To provide innovative geospatial solutions that enhance decision-making, improve operational efficiency, 
            and support sustainable development across industries through advanced mapping and spatial technologies.
          </p>
          <p className="mt-4 text-xl font-semibold">
            Geosup — <span className="italic">Navigate the Future</span>
          </p>
        </div>
      </section>
    </div>
  );
}
