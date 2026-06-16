'use client';

import { useState } from 'react';

export default function KalstineWebsite() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! We'll call you back shortly. 📞");
    // In real site, connect to form backend here
  };

  const phones = ['0773224740', '0751911124', '0705542531'];

  return (
    <div className="min-h-screen bg-[#0A1428] text-white">
      {/* Navbar */}
      <nav className="sticky top-0 bg-[#0A1428]/95 backdrop-blur-md z-50 border-b border-teal-600">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tight text-teal-400">KALSTINE</div>
          <div className="hidden md:flex gap-8">
            {['Services', 'Why Us', 'Gallery', 'FAQ', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="hover:text-teal-400 transition">{item}</a>
            ))}
          </div>
          <a href="tel:0773224740" className="bg-teal-500 hover:bg-teal-600 px-6 py-2.5 rounded-full font-medium">Call Now</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero-bg h-screen flex items-center relative">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Premium Plumbing Materials &amp; Sanitary Ware in Kampala
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              PPR • HDPE • Water Tanks • Tiles • Hardware • Sanitary Ware<br />
              Reliable Supply from 6th Street Industrial Area
            </p>
            <div className="flex flex-wrap gap-4 text-xl">
              {phones.map(p => (
                <a key={p} href={`tel:${p}`} className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl font-mono transition">
                  {p}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form in Hero */}
          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-teal-500/30">
            <h3 className="text-2xl font-semibold mb-6">Get Instant Quote</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Your Name" className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-3" required
                onChange={(e) => setFormData({...formData, name: e.target.value})} />
              <input type="tel" placeholder="Phone Number" className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-3" required
                onChange={(e) => setFormData({...formData, phone: e.target.value})} />
              <input type="email" placeholder="Email (optional)" className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-3"
                onChange={(e) => setFormData({...formData, email: e.target.value})} />
              <textarea placeholder="What do you need? (PPR pipes, water tank, tiles...)" rows={4} className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-3" required
                onChange={(e) => setFormData({...formData, message: e.target.value})}></textarea>
              <button type="submit" className="w-full bg-teal-500 hover:bg-teal-600 py-4 rounded-2xl font-semibold text-lg transition">
                Send Request – We'll Call You
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-[#0F1C38]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4">Our Products &amp; Services</h2>
          <p className="text-center text-teal-400 mb-12">Quality materials at competitive prices</p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              ["Sanitary Ware", "Toilets, sinks, showers, taps &amp; fittings"],
              ["PPR &amp; HDPE Pipes", "Complete plumbing systems &amp; fittings"],
              ["Water Tanks", "Durable storage solutions for homes &amp; businesses"],
              ["Tiles", "Floor &amp; wall tiles for modern finishes"],
              ["Hardware", "Tools &amp; general building materials"],
              ["Full Installation Support", "Expert advice &amp; reliable supply"]
            ].map(([title, desc]) => (
              <div key={title} className="bg-[#1A2A4A] p-8 rounded-3xl hover:scale-105 transition">
                <div className="w-16 h-16 bg-teal-500/20 rounded-2xl mb-6"></div>
                <h3 className="text-2xl font-semibold mb-3">{title}</h3>
                <p className="text-gray-300">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section id="why-us" className="py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12">Why Choose KALSTINE Enterprise?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {["Wide Range of Quality Products", "Competitive Prices", "Fast Delivery in Kampala", "Expert Technical Advice", "Reliable Stock", "Trusted by Contractors"].map((item, i) => (
              <div key={i} className="bg-[#1A2A4A] p-8 rounded-3xl">
                <div className="text-5xl mb-4">✅</div>
                <p className="text-xl">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-20 bg-[#0F1C38]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1015, 133, 201, 106, 133, 180, 1015, 106].map((id, i) => (
              <img key={i} src={`https://picsum.photos/id/${id}/600/600`} alt="Product" className="rounded-3xl w-full aspect-square object-cover hover:scale-105 transition" />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              ["What is the difference between PPR and HDPE?", "PPR is best for hot &amp; cold water inside buildings. HDPE is stronger for underground and larger pipes."],
              ["Do you deliver?", "Yes, fast delivery across Kampala and nearby areas."],
              ["Can I get a quote over the phone?", "Absolutely. Call any of our numbers anytime."],
              ["Do you sell water tanks?", "Yes, various sizes and high-quality brands."],
            ].map(([q, a]) => (
              **Summary:**
{q}
                <p className="mt-6 text-gray-300">{a}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-teal-600 to-blue-900 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-5xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-2xl mb-10">Call us now or send a message – we reply fast!</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="tel:0773224740" className="bg-white text-black text-2xl font-semibold px-12 py-6 rounded-3xl hover:bg-gray-100">📞 0773 224740</a>
            <a href="tel:0751911124" className="bg-white text-black text-2xl font-semibold px-12 py-6 rounded-3xl hover:bg-gray-100">📞 0751 911124</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-teal-900">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-400">
          <p className="text-xl font-semibold text-white mb-2">KALSTINE Enterprise Ltd</p>
          <p>Shop No. 4, Plot 22-26, 6th Street Industrial Area, Kampala, Uganda</p>
          <p className="mt-2">0773 224740 • 0751 911124 • 0705 542531</p>
          <p className="mt-8 text-sm">© 2026 KALSTINE Enterprise Ltd. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
                                                                             }
