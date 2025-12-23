"use client";

import { useState, FormEvent } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real app, you would send this to your backend/email service
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", company: "", email: "", phone: "", message: "" });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-emerald-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600">
              Contact Us
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">
              Let&apos;s Make Your Project{" "}
              <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                Come True
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-600">
              Get in touch with our team for quotes, samples, technical support, and project consultation. 
              We&apos;re here to help bring your vision to life.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            {/* Contact Form */}
            <div className="rounded-3xl border-2 border-neutral-200 bg-white p-8 shadow-lg">
              <h2 className="text-2xl font-bold">Send Us a Message</h2>
              <p className="mt-2 text-sm text-neutral-600">
                Fill out the form below and we&apos;ll get back to you as soon as possible.
              </p>
              
              {submitted ? (
                <div className="mt-8 rounded-lg border-2 border-green-200 bg-green-50 p-6 text-center">
                  <CheckCircle className="mx-auto h-12 w-12 text-green-600" />
                  <p className="mt-4 text-lg font-semibold text-green-900">
                    Thank you for your inquiry!
                  </p>
                  <p className="mt-2 text-sm text-green-700">
                    We&apos;ll contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="text-sm font-semibold text-neutral-800">
                      Name *
                      <input
                        required
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="mt-2 w-full rounded-lg border-2 border-neutral-200 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none"
                        placeholder="Your name"
                      />
                    </label>
                    <label className="text-sm font-semibold text-neutral-800">
                      Company
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="mt-2 w-full rounded-lg border-2 border-neutral-200 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none"
                        placeholder="Company name"
                      />
                    </label>
                  </div>
                  
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="text-sm font-semibold text-neutral-800">
                      Email *
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="mt-2 w-full rounded-lg border-2 border-neutral-200 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none"
                        placeholder="you@example.com"
                      />
                    </label>
                    <label className="text-sm font-semibold text-neutral-800">
                      Phone
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="mt-2 w-full rounded-lg border-2 border-neutral-200 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none"
                        placeholder="+1 (555) 000-0000"
                      />
                    </label>
                  </div>
                  
                  <label className="text-sm font-semibold text-neutral-800">
                    Project Details *
                    <textarea
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="mt-2 w-full rounded-lg border-2 border-neutral-200 px-4 py-3 text-sm focus:border-blue-500 focus:outline-none"
                      placeholder="Tell us about your project: dimensions, glass type, volume, location, timeline, and any specific requirements..."
                    />
                  </label>
                  
                  <button
                    type="submit"
                    className="w-full rounded-full bg-black px-6 py-4 text-sm font-semibold text-white transition hover:bg-neutral-800 flex items-center justify-center gap-2"
                  >
                    <Send className="h-4 w-4" />
                    Send Inquiry
                  </button>
                  
                  <p className="text-xs text-neutral-500 text-center">
                    * Required fields. We typically respond within 24 hours.
                  </p>
                </form>
              )}
            </div>

            {/* Contact Information */}
            <aside className="space-y-6">
              <div className="rounded-2xl border-2 border-blue-100 bg-gradient-to-br from-blue-50 to-emerald-50 p-8">
                <h2 className="text-2xl font-bold">Get in Touch</h2>
                <p className="mt-2 text-sm text-neutral-600">
                  Multiple ways to reach us. Choose what works best for you.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 rounded-xl border-2 border-neutral-200 bg-white p-6">
                  <div className="rounded-lg bg-blue-100 p-3">
                    <Mail className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900">Email</h3>
                    <a
                      href="mailto:sales@jiameiglass.com"
                      className="mt-1 block text-sm text-blue-600 hover:underline"
                    >
                      sales@jiameiglass.com
                    </a>
                    <p className="mt-1 text-xs text-neutral-500">
                      For sales inquiries and quotes
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border-2 border-neutral-200 bg-white p-6">
                  <div className="rounded-lg bg-emerald-100 p-3">
                    <Phone className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900">Phone</h3>
                    <a
                      href="tel:+1234567890"
                      className="mt-1 block text-sm text-emerald-600 hover:underline"
                    >
                      +1 (234) 567-8900
                    </a>
                    <p className="mt-1 text-xs text-neutral-500">
                      Monday - Friday, 9:00 AM - 6:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border-2 border-neutral-200 bg-white p-6">
                  <div className="rounded-lg bg-purple-100 p-3">
                    <MapPin className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-900">Address</h3>
                    <p className="mt-1 text-sm text-neutral-700">
                      Horizon Technology Group<br />
                      Industrial Zone<br />
                      Shenzhen, China
                    </p>
                    <p className="mt-1 text-xs text-neutral-500">
                      Manufacturing & Headquarters
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border-2 border-neutral-200 bg-white p-6">
                <h3 className="font-semibold text-neutral-900">Business Hours</h3>
                <div className="mt-3 space-y-2 text-sm text-neutral-600">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="font-medium">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="font-medium">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="font-medium">Closed</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 p-6 text-white">
                <p className="text-sm font-semibold">Horizon Technology Group</p>
                <p className="mt-1 text-xs opacity-90 italic">
                  Make Your Dream Come True
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
