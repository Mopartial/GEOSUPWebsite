"use client";

import HomeCarousel from "@/components/HomeCarousel";
import Link from "next/link";
import { Award, Globe, Leaf, Phone } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="px-6 pt-16 pb-12 sm:px-8 sm:pt-20 sm:pb-16 lg:px-12 lg:pt-24 lg:pb-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-10 text-center sm:gap-12 lg:gap-14">
        <h1 className="text-3xl font-bold leading-tight sm:text-5xl lg:text-5xl">
          <span className="text-2xl sm:text-3xl lg:text-4xl">Research Center of</span><br/>
          <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
            Geospatial Sensors
          </span><br/>
          <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
            and Unmanned Platforms
          </span>
        </h1>
        <HomeCarousel />
        <div className="flex flex-col items-center gap-6">
          <p className="text-lg text-neutral-600 sm:text-xl">
            We are a research-driven center at the intersection of UAV technology and AI, developing intelligent aerial solutions for industry and innovation.
            By combining engineering precision with advanced analytics, we create practical technologies that solve real-world challenges.
          </p>
          <Link
            href="/contact"
            className="flex items-center gap-2 rounded-full border-2 border-blue-700 bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-blue-700"
          >
            <Phone className="h-4 w-4" />
            Contact us
          </Link>
          <div className="grid gap-8 sm:gap-10 sm:grid-cols-3">
            <div className="flex items-start gap-3 text-left">
              <div className="rounded-lg bg-blue-100 p-2.5">
                <Award className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-lg font-semibold text-neutral-900">Innovation Driven</p>
                <p className="text-base text-neutral-600">Smart geospatial technologies</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-left">
              <div className="rounded-lg bg-emerald-100 p-2.5">
                <Leaf className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-lg font-semibold text-neutral-900">Sustainable Impact</p>
                <p className="text-base text-neutral-600">Data-driven decision making</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-left">
              <div className="rounded-lg bg-sky-100 p-2.5">
                <Globe className="h-6 w-6 text-sky-600" />
              </div>
              <div>
                <p className="text-lg font-semibold text-neutral-900">Geospatial Excellence</p>
                <p className="text-base text-neutral-600">Advanced mapping solutions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
