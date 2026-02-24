"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import HeroSection from "@/components/HeroSection";

type ProductCard = {
  id: string;
  name: string;
  description: string | null;
  // priceCents: number;
  imageUrl: string | null;
};

const fallbackProducts: ProductCard[] = [
  {
    id: "demo-1",
    name: "Video Stabilization",
    description: "A system that removes camera shake to produce smooth and stable footage.",
    // priceCents: 45000,
    imageUrl: "/uploads/Stabilization.webp",
  },
  {
    id: "demo-2",
    name: "Drone Recognition",
    description: "A YOLOv11-based system for fast and accurate drone detection and classification in visible images.",
    // priceCents: 45000,
    imageUrl: "/uploads/UAV.webp",
  },
  {
    id: "demo-3",
    name: "Vision-Based Navigation",
    description: "A vision-based navigation system for unmanned vehicles operating without GPS.",
    // priceCents: 35000,
    imageUrl: "/uploads/navigation.webp",
  },
  {
    id: "demo-4",
    name: "High-Precision GPS/PPK Module",
    description: "A Raspberry Pi–based positioning system delivering centimeter-level accuracy for drone mapping and precise navigation.",
    // priceCents: 28000,
    imageUrl: "/uploads/PPK.webp",
  },
  {
    id: "demo-5",
    name: "Building Change Detection",
    description: "An image-based method for detecting and quantifying structural changes over time.",
    // priceCents: 52000,
    imageUrl: "/uploads/Building.webp",
  },
  {
    id: "demo-6",
    name: "Intelligent Crack Detection",
    description: "Deep learning–based system for automated road crack detection and maintenance.",
    // priceCents: 52000,
    imageUrl: "/uploads/Crack.webp",
  },
];

export default function Home() {
  const [products, setProducts] = useState<ProductCard[]>([]);
  const sections = [
    {
      title: "Mine Mapping",
      description: "GeoSUP provides enterprise-grade UAV surveying solutions for modern mining and quarry operations, combining high-resolution orthomosaics, centimeter-accurate digital surface models (DSM), and advanced volumetric analysis to convert terrain data into actionable intelligence. Through precise stockpile measurement and continuous site monitoring, we help operations reduce risk, optimize earthmoving, and improve cost efficiency.",
      image: "/uploads/mine.webp",
    },
    {
      title: "GIS Surveying",
      description: "GeoSUP delivers advanced GIS surveying solutions using UAVs, LiDAR, and GPS technologies to capture high-precision spatial data, including locations, elevations, and terrain features. This data is processed and analyzed in GIS platforms to generate actionable maps, optimize resource management, and support informed environmental and infrastructure decisions.",
      image: "/uploads/gis.webp",
    },
    {
      title: "Aerial & 3D City Mapping",
      description: "GeoSUP harnesses mapping drones to transform land surveying and construction workflows, saving time and costs compared to traditional methods. Our UAV solutions enable precise, safe, and timely data capture, automatically generating orthomosaics, 3D point clouds, digital surface models (DSMs), maps, and advanced analytics. Drone-collected data can be immediately used for measurements, volume calculations, stockpile assessments, emergency mapping, and high-altitude or corridor surveys.",
      image: "/uploads/3D.webp",
    },
    {
      title: "Agriculture & Forestry",
      description: "GeoSUP provides real-time, reliable crop monitoring solutions, enabling agricultural and forestry professionals to make informed decisions based on actual field conditions. Our drones, equipped with advanced sensors, cover thousands of hectares in a single flight and support the full data value chain—from aerial acquisition to tailored analysis. GeoSUP has already collaborated with key agro-industry players and research institutes, flying over forests, orchards, row crops, and vegetables worldwide to deliver actionable insights.",
      image: "/uploads/Agriculture.webp",
    },
  ];

  useEffect(() => {
    // Load products
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products?.length ? data.products : fallbackProducts);
      })
      .catch(() => setProducts(fallbackProducts));
  }, []);

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <HeroSection />

      {/* Enterprise Feature Blocks */}
      <section className="bg-gradient-to-b from-neutral-100 to-neutral-50 py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="space-y-12 md:space-y-16 lg:space-y-20">
            {sections.map((section, index) => (
              <article
                key={`placeholder-block-${index}`}
                className={`flex flex-col items-center gap-8 lg:gap-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="w-full md:w-1/2">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
                    {section.image ? (
                      <Image
                        src={section.image}
                        alt={section.title}
                        width={1200}
                        height={900}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                    ) : (
                      <div className="h-full w-full bg-neutral-200/60" />
                    )}
                  </div>
                </div>

                <div className="w-full md:w-1/2">
                  <div className="space-y-6">
                    <h3 className="text-2xl font-semibold text-neutral-900">{section.title}</h3>
                    <p className="text-justify text-base leading-relaxed text-neutral-600">
                      {section.description}
                    </p>
                    <Link
                      href="/learn-more"
                      className="group inline-flex items-center gap-2 rounded-full border-2 border-blue-600 bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:scale-[1.02] hover:bg-white hover:text-blue-600 active:scale-[0.98]"
                    >
                      <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                      Learn More
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="bg-neutral-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              New Research
            </p>
            {/* <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Our Article</h2> */}
            <p className="mx-auto mt-4 max-w-2xl text-neutral-600">
              Explore our latest scientific publications and technical advancements in geospatial intelligence, UAV innovation, advanced mapping, and AI-driven spatial analytics.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.id}
                className="group rounded-2xl border border-neutral-400 bg-white p-6 shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="aspect-square w-full overflow-hidden rounded-xl bg-neutral-100">
                  {product.imageUrl ? (
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      width={400}
                      height={400}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-neutral-400">
                      No image
                    </div>
                  )}
                </div>
                <div className="mt-5 space-y-2">
                  <h3 className="text-xl font-bold text-neutral-900">{product.name}</h3>
                  <p className="text-sm text-neutral-600 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between pt-4">
                    <span className="text-xl font-bold text-blue-600">
                      {/* {formatPrice(product.priceCents)} */}
                    </span>
                    {/* <button
                      onClick={() => addToCart(product)}
                      disabled={addingToCart.has(product.id)}
                      className={`rounded-full border-2 px-4 py-2 text-xs font-semibold transition ${
                        addingToCart.has(product.id)
                          ? "border-green-500 bg-green-50 text-green-700"
                          : "border-neutral-300 text-neutral-800 hover:border-blue-500 hover:bg-blue-50"
                      }`}
                    >
                      {addingToCart.has(product.id) ? (
                        <span className="flex items-center gap-2">
                          <Check className="h-4 w-4" />
                          Added
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <ShoppingBag className="h-4 w-4" />
                          Add to Cart
                        </span>
                      )}
                    </button> */}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {products.length === 0 && (
            <div className="text-center py-12">
              <p className="text-neutral-600">Loading ...</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-emerald-600 py-16">
        <div className="mx-auto max-w-4xl px-6 text-center text-white">
          <h2 className="text-3xl font-bold sm:text-4xl">Exploring Knowledge, Shaping the Future</h2>
          <p className="mt-4 text-lg opacity-90">
            We advance research that bridges science and technology, turning ideas into discoveries that impact society and industry.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-600 transition hover:bg-neutral-100"
            >
              Get a Quote
            </Link>
            <Link
              href="/about"
              className="rounded-full border-2 border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
