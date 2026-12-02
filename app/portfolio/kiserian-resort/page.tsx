"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function KiserianResortProject() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <main className="min-h-screen bg-white text-gray-800">
        {/* Navbar */}
        <header className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <Link href="/">
                  <Image src="/Sunware Logo.png" alt="Sunware Energy logo" width={100} height={40} className="object-contain h-10 w-auto" />
                </Link>
              </div>
              <nav className="hidden md:flex items-center space-x-8">
                <Link href="/" className="text-gray-700 hover:text-[#2ebc6e] transition">Home</Link>
                <Link href="/about" className="text-gray-700 hover:text-[#2ebc6e] transition">About</Link>
                <Link href="/services" className="text-gray-700 hover:text-[#2ebc6e] transition">Services</Link>
                <Link href="/portfolio" className="text-[#2ebc6e] font-semibold transition">Portfolio</Link>
                <Link href="/blog" className="text-gray-700 hover:text-[#2ebc6e] transition">Blog</Link>
                <Link href="/quote" className="text-gray-700 hover:text-[#2ebc6e] transition">Get a Quote</Link>
                <Link href="/contact" className="text-gray-700 hover:text-[#2ebc6e] transition">Contact</Link>
              </nav>
              <div className="md:hidden">
                <button type="button" aria-label="Toggle menu" onClick={() => setMobileOpen(!mobileOpen)} aria-controls="mobile-menu" aria-expanded={mobileOpen} className="text-gray-700 focus:outline-none text-2xl">☰</button>
              </div>
            </div>
          </div>
        </header>

        {mobileOpen && (
          <div id="mobile-menu" className="md:hidden bg-gray-50">
              <div className="px-6 pt-2 pb-4 space-y-1">
              <Link href="/" onClick={() => setMobileOpen(false)} className="block text-gray-700 py-2">Home</Link>
              <Link href="/about" onClick={() => setMobileOpen(false)} className="block text-gray-700 py-2">About</Link>
              <Link href="/services" onClick={() => setMobileOpen(false)} className="block text-gray-700 py-2">Services</Link>
              <Link href="/portfolio" onClick={() => setMobileOpen(false)} className="block text-[#2ebc6e] font-semibold py-2">Portfolio</Link>
              <Link href="/blog" onClick={() => setMobileOpen(false)} className="block text-gray-700 py-2">Blog</Link>
              <Link href="/quote" onClick={() => setMobileOpen(false)} className="block text-gray-700 py-2">Get a Quote</Link>
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="block text-gray-700 py-2">Contact</Link>
            </div>
          </div>
        )}

        <section className="py-12 bg-[#2ebc6e]">
          <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/80 mb-2">Project Detail</p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Complete Solar Solution for a Retreat in Kiserian: Carport, Solar &amp; Wiring</h1>
            <p className="mt-3 text-base sm:text-lg text-white/90">Loipoksen, Kiserian, Kajiado County</p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 lg:px-8 mt-6">
          <Link href="/portfolio" className="text-[#2ebc6e] font-semibold inline-flex items-center">
            ← Back to Portfolio
          </Link>
        </section>

        <section className="bg-white py-12">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="rounded-3xl border border-slate-200 p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Project Overview</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
                  <div className="text-2xl">📅</div>
                  <p className="mt-4 text-sm text-slate-500 uppercase tracking-[0.25em]">Completed</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">November 2026</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
                  <div className="text-2xl">📍</div>
                  <p className="mt-4 text-sm text-slate-500 uppercase tracking-[0.25em]">Location</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">Loipoksen, Kiserian, Kajiado County</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
                  <div className="text-2xl">💼</div>
                  <p className="mt-4 text-sm text-slate-500 uppercase tracking-[0.25em]">Client Type</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">Private Resort / Hospitality Property</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
                  <div className="text-2xl">🔋</div>
                  <p className="mt-4 text-sm text-slate-500 uppercase tracking-[0.25em]">System Type</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">Hybrid Solar System + Solar Carport + Electrical Wiring</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-12">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm">
              <div className="bg-[#0a7c6e] px-6 py-5">
                <h2 className="text-lg font-semibold text-white">Project Video</h2>
              </div>
              <div className="p-6">
                <div className="aspect-[9/16] w-full max-w-sm mx-auto overflow-hidden rounded-3xl bg-black shadow-lg">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/qrTfGwEjtis"
                    title="Kiserian resort solar installation video"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900">A Peaceful Retreat, Fully Powered by the Sun</h2>
            <p className="mt-4 max-w-4xl text-slate-600 leading-8">
              Set on a hillside in Loipoksen, Kiserian, overlooking the valley, this retreat is made up of several stone-built spaces:
            </p>
            <ul className="mt-4 max-w-4xl space-y-2 text-slate-600 leading-7 list-disc pl-6">
              <li>Four ensuite rooms</li>
              <li>A sitting area with a kitchen</li>
              <li>A private cabin with its own lounge and bedroom</li>
            </ul>
            <p className="mt-4 max-w-4xl text-slate-600 leading-8">
              The buildings are spread out across the property, and the owner wanted every one of them reliably powered by solar. The property needed more than panels and an inverter. It needed a structure to mount the panels on, a correctly sized solar system, and electrical wiring to connect every room.
            </p>
            <p className="mt-4 max-w-4xl text-slate-600 leading-8">
              Sunware Energy delivered all three as one complete project.
            </p>
          </div>
        </section>

        <section className="bg-slate-50 py-12">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2ebc6e]">Part 1</p>
                <h2 className="mt-2 text-xl font-bold text-slate-900">Custom Steel Solar Carport</h2>
                <p className="mt-3 text-slate-600 leading-7">Rather than mounting the panels on the roofs of the stone buildings, we designed and built a custom steel carport structure to carry the solar array.</p>
                <ul className="mt-4 space-y-2 text-slate-600 leading-7">
                  <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">•</span><span>Fabricated and welded on site from steel sections</span></li>
                  <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">•</span><span>Holds the panels high above the ground, in full sun, with good ventilation for performance</span></li>
                  <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">•</span><span>Provides shaded parking underneath for vehicles</span></li>
                </ul>
                <p className="mt-4 text-slate-600 leading-7">Two jobs, one structure: a solar roof and a carport in a single build.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2ebc6e]">Part 2</p>
                <h2 className="mt-2 text-xl font-bold text-slate-900">The Solar System</h2>
                <h3 className="mt-4 font-semibold text-[#0a7c6e]">Solar Panels</h3>
                <p className="mt-1 text-slate-600">10 × 620W high-efficiency solar panels, 6.2 kWp total capacity</p>
                <h3 className="mt-3 font-semibold text-[#0a7c6e]">Inverter</h3>
                <p className="mt-1 text-slate-600">5kW hybrid inverter</p>
                <h3 className="mt-3 font-semibold text-[#0a7c6e]">Battery Storage</h3>
                <p className="mt-1 text-slate-600">5kWh lithium battery</p>
                <p className="mt-4 text-slate-600 leading-7">The system was carefully sized around the energy needs of the property, so the owner gets reliable power without paying for capacity they don&apos;t use. The hybrid inverter manages solar, battery and any backup source automatically, with nothing for the owner or staff to do.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#2ebc6e]">Part 3</p>
                <h2 className="mt-2 text-xl font-bold text-slate-900">Electrical Wiring &amp; Lighting</h2>
                <p className="mt-3 text-slate-600 leading-7">With the buildings spread out across the site, connecting them properly was a major part of the job. Our team handled the full electrical scope:</p>
                <ul className="mt-4 space-y-2 text-slate-600 leading-7">
                  <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">•</span><span>Wiring for all four ensuite rooms</span></li>
                  <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">•</span><span>Wiring for the sitting area and kitchen</span></li>
                  <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">•</span><span>Wiring for the cabin, including its lounge and bedroom</span></li>
                  <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">•</span><span>Supply and installation of wall lights throughout the property</span></li>
                </ul>
                <p className="mt-4 text-slate-600 leading-7">The wall lights were chosen to suit the natural stone walls, giving the retreat a warm, welcoming glow after dark.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">Solar System Specifications</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500 uppercase tracking-[0.2em]">Solar Panels</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">10 × 620W high-efficiency panels</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500 uppercase tracking-[0.2em]">Total Capacity</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">6.2 kWp</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500 uppercase tracking-[0.2em]">Inverter</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">5kW hybrid inverter</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500 uppercase tracking-[0.2em]">Battery Storage</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">5kWh lithium battery</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500 uppercase tracking-[0.2em]">Mounting</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">Custom steel solar carport (with shaded parking)</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500 uppercase tracking-[0.2em]">Electrical Works</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">Full wiring of 4 ensuite rooms, sitting area &amp; kitchen, and cabin</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500 uppercase tracking-[0.2em]">Lighting</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">Wall lights supplied and installed</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500 uppercase tracking-[0.2em]">Location</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">Loipoksen, Kiserian, Kajiado County</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-12">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900">What This Project Delivers</h2>
            <ul className="mt-6 max-w-4xl space-y-3 text-slate-600 leading-7">
              <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">✓</span><span>Every room, from the first ensuite to the cabin, powered by the sun</span></li>
              <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">✓</span><span>Lights on day and night, with lithium battery storage for the evenings</span></li>
              <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">✓</span><span>A dual-purpose carport: solar roof plus shaded parking</span></li>
              <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">✓</span><span>Professional wiring across all buildings on the property</span></li>
              <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">✓</span><span>Warm, ambient wall lighting that suits the stone architecture</span></li>
              <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">✓</span><span>One team handling structure, solar and wiring, start to finish</span></li>
            </ul>
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">Project Highlights</h2>
              <p className="mt-4 max-w-4xl text-slate-600 leading-8">
                This project shows the advantage of working with one team for the whole job. Instead of the owner coordinating a fabricator, a solar installer and an electrician separately, Sunware Energy designed and delivered every part: the steel structure, the solar system and the electrical installation.
              </p>
              <p className="mt-4 max-w-4xl text-slate-600 leading-8">
                For resorts, lodges and rural properties where buildings are spread out and grid power is limited or unreliable, this approach delivers a clean, quiet, dependable power supply that fits the character of the property.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#2ebc6e] py-16">
          <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center text-white">
            <h2 className="text-3xl font-extrabold">Interested in a Similar Installation?</h2>
            <p className="mt-3 text-base sm:text-lg text-white/90">Whether it&apos;s a home, a lodge or a resort, we&apos;ll design a complete solar solution around your property.</p>
            <div className="mt-8">
              <Link href="/quote" className="inline-flex items-center justify-center rounded-full bg-[#0a7c6e] px-8 py-3 text-base font-semibold text-white shadow-lg shadow-[#0a7c6e]/25 hover:bg-[#0a6c5e] transition">
                Get a Free Quote
              </Link>
            </div>
          </div>
        </section>

        <footer className="bg-gray-900 text-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between">
            <div className="text-center md:text-left">
              <div className="font-bold">Sunware Energy Limited</div>
              <div className="text-sm text-gray-300">© {new Date().getFullYear()} Sunware Energy Limited. All rights reserved.</div>
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-4">
              <a href="#" className="text-gray-300 hover:text-white">Privacy</a>
              <a href="#" className="text-gray-300 hover:text-white">Terms</a>
              <a href="/contact" className="text-gray-300 hover:text-white">Contact</a>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
