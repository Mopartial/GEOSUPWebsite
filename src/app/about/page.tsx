import Image from "next/image";
import { Award, Leaf, Globe, Factory, Users, Target } from "lucide-react";

export const metadata = {
  title: "About | Horizon Technology Group",
  description:
    "Learn about Horizon Technology Group - Leading manufacturer of energy-saving glass, healthy board products, and premium architectural glass solutions.",
};

const pillars = [
  {
    icon: Factory,
    title: "Advanced Manufacturing",
    body: "State-of-the-art production facilities with ISO-certified quality control systems. Precision manufacturing for energy-saving glass and healthy board products.",
    color: "blue",
  },
  {
    icon: Award,
    title: "Premium Quality",
    body: "Rigorous quality standards ensuring superior performance, durability, and environmental compliance across all product lines.",
    color: "emerald",
  },
  {
    icon: Leaf,
    title: "Sustainability Focus",
    body: "Eco-friendly production processes with emphasis on energy efficiency, waste reduction, and sustainable material sourcing.",
    color: "green",
  },
  {
    icon: Globe,
    title: "Global Presence",
    body: "Serving customers worldwide with reliable logistics, technical support, and after-sales service across multiple regions.",
    color: "purple",
  },
  {
    icon: Users,
    title: "Expert Team",
    body: "Dedicated professionals with extensive experience in glass technology, product development, and customer service.",
    color: "rose",
  },
  {
    icon: Target,
    title: "Innovation Driven",
    body: "Continuous research and development to deliver cutting-edge solutions that meet evolving market demands and industry standards.",
    color: "orange",
  },
];

const capabilities = [
  "Energy-Saving Glass Manufacturing",
  "Healthy Board Products",
  "Tempered Safety Glass",
  "Laminated Glass Solutions",
  "Low-E Coated Glass",
  "Custom Architectural Glass",
  "CNC Edge Finishing",
  "IGU Assembly",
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
                About Horizon Technology Group
              </p>
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
                Making Your Dreams Come True with{" "}
                <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                  Innovative Glass Technology
                </span>
              </h1>
              <p className="text-lg text-neutral-600">
                Horizon Technology Group is a leading manufacturer specializing in energy-saving glass, 
                healthy board products, and premium architectural glass solutions. With cutting-edge 
                technology and sustainable practices, we deliver exceptional quality products that 
                meet the highest industry standards.
              </p>
              <p className="text-lg text-neutral-600">
                Our commitment to innovation, quality, and customer satisfaction has established us 
                as a trusted partner for architects, builders, and manufacturers worldwide.
              </p>
            </div>
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
                <Image
                  src="/jiamei rc/佳美科技集团介绍英文版）_page_02.png"
                  alt="Horizon Technology Group - Company Overview"
                  width={600}
                  height={400}
                  className="h-full w-full object-cover"
                  priority
                />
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
                  Comprehensive manufacturing capabilities covering the entire spectrum of glass 
                  products and solutions for modern architecture and construction.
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
            To provide innovative, high-quality glass solutions that enhance architectural beauty, 
            improve energy efficiency, and contribute to sustainable building practices worldwide.
          </p>
          <p className="mt-4 text-xl font-semibold">
            Horizon — <span className="italic">Make Your Dream</span>
          </p>
        </div>
      </section>
    </div>
  );
}
