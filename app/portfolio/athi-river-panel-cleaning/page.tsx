"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function AthiRiverPanelCleaningProject() {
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
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Industrial Solar Panel Cleaning: 486 Panels Next to a Cement Factory</h1>
            <p className="mt-3 text-base sm:text-lg text-white/90">Athi River, Machakos County</p>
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
                  <p className="mt-2 text-lg font-semibold text-slate-900">Athi River, Machakos County</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
                  <div className="text-2xl">💼</div>
                  <p className="mt-4 text-sm text-slate-500 uppercase tracking-[0.25em]">Client Type</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">Industrial / Manufacturing</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
                  <div className="text-2xl">🧽</div>
                  <p className="mt-4 text-sm text-slate-500 uppercase tracking-[0.25em]">Service</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">Solar Panel Cleaning &amp; Maintenance</p>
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
                    src="https://www.youtube.com/embed/CPcYm1AE8Mk"
                    title="Athi River solar panel cleaning video"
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
            <h2 className="text-2xl font-bold text-slate-900">The Challenge: Cement Dust on an Industrial Solar Array</h2>
            <p className="mt-4 max-w-4xl text-slate-600 leading-8">
              This aluminium manufacturing plant in Athi River runs a large rooftop solar system of 486 panels across its factory roofs. Right next door is a cement factory.
            </p>
            <p className="mt-4 max-w-4xl text-slate-600 leading-8">
              Every day, fine cement dust drifts across and settles on the panels. Unlike ordinary dust, it doesn&apos;t simply wash off with the next rain. It bakes in the sun, bonds to the glass and hardens into stains. Layer by layer, it blocks the sunlight the panels need, and the system quietly produces less power than it was designed to.
            </p>
            <p className="mt-4 max-w-4xl text-slate-600 leading-8">
              Ordinary water and a regular brush can&apos;t remove hardened cement residue. Scrubbing too hard with the wrong tools can scratch the glass and cause permanent damage. The client needed a specialist cleaning approach that would remove the stains safely across the whole array.
            </p>
          </div>
        </section>

        <section className="bg-slate-50 py-12">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900">Our Approach: The Right Tools for the Job</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-[#0a7c6e]">Solar-powered motorised brush cleaning machine</h3>
                <p className="mt-3 text-slate-600 leading-7">A rotary brush system built specifically for solar panels. It cleans evenly and consistently across each panel, and it&apos;s far more effective than manual scrubbing on a site this size.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-[#0a7c6e]">Specialised solar panel detergent</h3>
                <p className="mt-3 text-slate-600 leading-7">A cleaning solution formulated to break down cement stains and industrial grime without harming the anti-reflective coating or the glass.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-[#0a7c6e]">Safe, systematic cleaning</h3>
                <p className="mt-3 text-slate-600 leading-7">Our team worked row by row and panel by panel across the entire array, using soft brushes and controlled water flow to protect the glass and frames.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">Project Scope</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500 uppercase tracking-[0.2em]">Total Panels Cleaned</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">486</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500 uppercase tracking-[0.2em]">Cleaning Equipment</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">Solar-powered motorised rotary brush machine</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500 uppercase tracking-[0.2em]">Cleaning Agent</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">Specialised solar panel detergent (cement-stain removal)</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500 uppercase tracking-[0.2em]">Site Type</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">Industrial rooftop, multiple roof sections</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500 uppercase tracking-[0.2em]">Location</p>
                  <p className="mt-2 text-lg font-semibold text-slate-900">Athi River, Machakos County</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-12">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-slate-900">The Result: 20% More Solar Production</h2>
            <ul className="mt-6 max-w-4xl space-y-3 text-slate-600 leading-7">
              <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">✓</span><span>Cement stains and industrial grime removed from all 486 panels</span></li>
              <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">✓</span><span>Clean, clear glass with no scratches or damage</span></li>
              <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">✓</span><span>20% improvement in solar production after cleaning</span></li>
              <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">✓</span><span>More energy from the same system, without adding a single new panel</span></li>
              <li className="flex gap-3"><span className="text-[#2ebc6e] font-bold">✓</span><span>Better return on the client&apos;s existing solar investment</span></li>
            </ul>
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900">Why Panel Cleaning Matters</h2>
              <p className="mt-4 max-w-4xl text-slate-600 leading-8">
                Solar panels only produce what the sunlight reaching their cells allows. When dust, bird droppings or industrial residue build up on the glass, output drops, often without anyone noticing until the power bills start creeping up again.
              </p>
              <p className="mt-4 max-w-4xl text-slate-600 leading-8">
                Sites near cement plants, quarries, factories and busy roads are hit hardest. In places like Athi River, Mlolongo and other industrial zones, panels can lose a significant share of their output in just a few months.
              </p>
              <p className="mt-4 max-w-4xl text-slate-600 leading-8">
                Regular professional cleaning is one of the simplest, lowest-cost ways to protect your solar investment and keep your system performing as designed, year after year.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#2ebc6e] py-16">
          <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center text-white">
            <h2 className="text-3xl font-extrabold">Is Your System Due for a Clean?</h2>
            <p className="mt-3 text-base sm:text-lg text-white/90">If your solar output has dropped, or your site is near dust or industrial activity, our team can assess and clean your system.</p>
            <div className="mt-8">
              <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-[#0a7c6e] px-8 py-3 text-base font-semibold text-white shadow-lg shadow-[#0a7c6e]/25 hover:bg-[#0a6c5e] transition">
                Book a Cleaning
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
