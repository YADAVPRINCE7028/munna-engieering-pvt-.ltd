import React, { useEffect, useState } from "react";

// Munna Engineering — single-file React component (ready for local dev & Netlify deploy)
// - Tailwind CSS is used for styling. (See README notes below for Tailwind + Netlify setup.)
// - Put `logo-circle.png` and `mep-team.png` into your project's `public/` folder
//   or set environment variables REACT_APP_LOGO_URL and REACT_APP_MEP_TEAM_URL.

export default function MunnaEngineeringWebsite() {
  const seoTitle = "Munna Engineering Pvt. Ltd. — Plumbing, Firefighting & MEP Contractors in Lucknow";
  const seoDescription = "Munna Engineering Private Limited provides plumbing, firefighting and MEP contracting services across India. Certified engineers, on-time delivery and end-to-end project management for hotels, hospitals, residential and commercial projects.";

  // Prefer public files or environment variables instead of embedding huge base64 strings.
  const LOGO_SRC = process.env.REACT_APP_LOGO_URL || '/logo-circle.png';
  const MEP_TEAM_SRC = process.env.REACT_APP_MEP_TEAM_URL || '/mep-team.png';

  // Use the logo as favicon too (will fall back to default if file missing)
  const faviconSrc = LOGO_SRC;

  useEffect(() => {
    document.title = seoTitle;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = seoDescription;

    // ensure favicon exists and is set
    let ico = document.querySelector("link[rel~='icon']");
    if (!ico) {
      ico = document.createElement('link');
      ico.rel = 'icon';
      document.head.appendChild(ico);
    }
    ico.href = faviconSrc;
  }, []);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    { title: 'Internal Plumbing', desc: 'Complete sanitary, drainage and potable water systems design and installation for residential and commercial buildings. Compliant with IS codes and best practices.' },
    { title: 'External Drainage & Sewage', desc: 'Stormwater management, external drainage networks, sewage treatment interconnection and sustainable rainwater harvesting solutions.' },
    { title: 'Firefighting Systems', desc: 'Design, supply and installation of hydrant systems, sprinklers, fire pumps and detection systems — including testing and annual maintenance contracts.' },
    { title: 'Water Supply & Pumping', desc: 'Pumping station design, booster sets, pressure management and treated water distribution for high-rise and campus projects.' },
    { title: 'Irrigation & Landscaping', desc: 'Efficient drip and sprinkler irrigation systems, automation and landscape water management for public and private projects.' },
    { title: 'MEP Contracting & Testing', desc: 'Integrated MEP contracting: coordination, commissioning and third-party testing to ensure systems perform as designed.' },
  ];

  const projects = [
    { title: 'The Grand Hotel, Indore', location: 'Indore', img: 'https://images.unsplash.com/photo-1505691723518-36a2cf65f3b8?auto=format&fit=crop&w=1200&q=60' },
    { title: 'City Residential Tower', location: 'Bangalore', img: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=60' },
    { title: 'Metro Mall Complex', location: 'Raipur', img: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1200&q=60' },
    { title: 'Regional Hospital Block', location: 'Mumbai', img: 'https://images.unsplash.com/photo-1582719478250-4b9d6f1a1f3a?auto=format&fit=crop&w=1200&q=60' },
  ];

  const phone = '+91 8788487596';
  const email = 'info@munnaengineering.in';
  const address = 'Plot No. 45, Industrial Area, Lucknow, Uttar Pradesh, India';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-200 text-gray-800">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-100 via-indigo-200 to-purple-200 shadow">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* header logo (use public/logo-circle.png or env override) */}
            <img src={LOGO_SRC} alt="Munna Engineering Logo" className="w-14 h-14 object-cover rounded-full ring-4 ring-yellow-400 shadow-lg" />

            <div>
              <h1 className="text-lg font-semibold">Munna Engineering Pvt. Ltd.</h1>
              <p className="text-sm text-gray-600">Plumbing • Firefighting • MEP Contractors</p>
            </div>
          </div>

          <nav className="hidden md:flex gap-4">
            <a href="#home" className="font-bold text-black px-3 py-1 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-300 hover:bg-white">Home</a>
            <a href="#services" className="font-bold text-black px-3 py-1 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-300 hover:bg-white">Services</a>
            <a href="#projects" className="font-bold text-black px-3 py-1 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-300 hover:bg-white">Projects</a>
            <a href="#about" className="font-bold text-black px-3 py-1 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-300 hover:bg-white">About</a>
            <a href="#contact" className="font-bold text-black px-3 py-1 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-300 hover:bg-white">Contact</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href={`tel:${phone.replace(/\s+/g, "")}`} className="px-4 py-2 border rounded-md text-sm">{phone}</a>
            <a href="#contact" className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm">Request a Quote</a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button aria-label="menu" onClick={() => setMobileMenuOpen((s) => !s)} className="p-2 rounded-md border">
              {mobileMenuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-white">
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3">
              <a href="#home" className="py-2">Home</a>
              <a href="#services" className="py-2">Services</a>
              <a href="#projects" className="py-2">Projects</a>
              <a href="#about" className="py-2">About</a>
              <a href="#contact" className="py-2">Contact</a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Trusted MEP & Plumbing Contractors — On Time, On Budget</h2>
            <p className="mt-4 text-gray-600">{seoDescription}</p>

            <div className="mt-6 flex gap-3">
              <a href="#projects" className="bg-blue-600 text-white px-5 py-3 rounded-md">Our Projects</a>
              <a href="#contact" className="px-5 py-3 rounded-md border">Get a Quote</a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="bg-gradient-to-br from-yellow-300 via-orange-300 to-red-400 text-black p-4 rounded-xl shadow-xl text-center">
                <div className="text-2xl font-bold">15+</div>
                <div className="text-sm text-black font-semibold">Years Experience</div>
              </div>
              <div className="bg-gradient-to-br from-yellow-300 via-orange-300 to-red-400 text-black p-4 rounded-xl shadow-xl text-center">
                <div className="text-2xl font-bold">250+</div>
                <div className="text-sm text-black font-semibold">Projects</div>
              </div>
              <div className="bg-gradient-to-br from-yellow-300 via-orange-300 to-red-400 text-black p-4 rounded-xl shadow-xl text-center">
                <div className="text-2xl font-bold">300+</div>
                <div className="text-sm text-black font-semibold">Team Members</div>
              </div>
              <div className="bg-gradient-to-br from-yellow-300 via-orange-300 to-red-400 text-black p-4 rounded-xl shadow-xl text-center">
                <div className="text-2xl font-bold">100%</div>
                <div className="text-sm text-black font-semibold">Satisfaction</div>
              </div>
            </div>
          </div>

          <div className="rounded-lg overflow-hidden shadow-lg">
            <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1400&q=60" alt="plumbing and MEP works" className="w-full h-80 object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-14">
        <h3 className="text-2xl font-semibold">Our Services</h3>
        <p className="text-gray-600 mt-2">Comprehensive MEP services—design, supply, installation and maintenance.</p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-200 p-6 rounded-lg shadow-md border border-indigo-200 hover:shadow-md transition">
              <h4 className="font-semibold">{s.title}</h4>
              <p className="text-gray-600 mt-2 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="bg-gradient-to-r from-blue-100 via-indigo-200 to-purple-200 py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-semibold">Projects</h3>
              <p className="text-gray-600 mt-1">Selected projects showcasing our workmanship across sectors.</p>
            </div>
            <a href="#contact" className="text-sm border px-3 py-2 rounded">View More</a>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((p) => (
              <div key={p.title} className="rounded-lg overflow-hidden shadow">
                <img src={p.img} alt={p.title} className="w-full h-40 object-cover" loading="lazy" />
                <div className="p-4">
                  <h4 className="font-semibold">{p.title}</h4>
                  <p className="text-gray-500 text-sm mt-1">{p.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl font-semibold">About Munna Engineering</h3>
            <p className="text-gray-600 mt-4">Munna Engineering Private Limited is a full-service MEP contractor specialising in plumbing, firefighting and water systems. Our certified engineers follow national codes and international best practices to deliver projects that are safe, efficient and compliant.</p>

            <ul className="mt-4 space-y-2 text-gray-600">
              <li>• Compliance with national fire & plumbing codes (IS standards)</li>
              <li>• Certified engineers, trained technicians and quality-assured materials</li>
              <li>• End-to-end project management — design, procurement, installation and testing</li>
            </ul>
          </div>

We need to complete — code truncated after that. We must update canvas with full component. Use canmore.update_textdoc to replace content with final full component similar to above but complete. Let's craft final code continuation and end. Also include Netlify/Git instructions outside code? The canvas is code file; update only code. But user asked "Make it fully functionable. And we can upload Netlify easily with the through of Git." So after updating code, include instructions in chat message. We must call canmore.update_textdoc to update entire document content. Already used canmore.update_textdoc many times; allowed.

I'll replace entire content with full component including closing tags etc. Use code similar to previous but ensure end includes footer and export. Let's update.

Then in assistant final message, provide step-by-step Netlify + Git instructions: init repo, add files, commit, push to GitHub, connect Netlify, build command npm run build, publish directory build. Also instructions to setup Tailwind: recommend Tailwind via CRA or use CDN for simplicity. Provide commands: npx create-react-app, install tailwind, postcss configs, or simpler suggest using Vite? But keep concise.

Proceed update.

