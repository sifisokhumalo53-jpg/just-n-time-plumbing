import {
  Phone,
  MessageCircle,
  Wrench,
  Droplets,
  Flame,
  Zap,
  ShowerHead,
  Building2,
  CheckCircle2,
  MapPin,
  Mail,
  Clock,
  ArrowRight,
  Shield,
  Star,
  ChevronRight,
} from 'lucide-react';

const PHONE = '+27823754592';
const PHONE_DISPLAY = '082 375 4592';
const WHATSAPP = 'https://wa.me/27823754592';
const EMAIL = 'justntime@telkomsa.net';

const services = [
  {
    icon: Zap,
    title: 'Emergency Plumbing',
    desc: 'Rapid response plumbing services available around the clock across Durban.',
    highlight: true,
  },
  {
    icon: Droplets,
    title: 'Leak Detection & Repair',
    desc: 'Advanced leak detection technology to find and fix hidden leaks fast.',
    highlight: false,
  },
  {
    icon: Flame,
    title: 'Geyser Services',
    desc: 'Expert installations, servicing, and full geyser replacements.',
    highlight: false,
  },
  {
    icon: Wrench,
    title: 'Drain Cleaning',
    desc: 'High-pressure drain cleaning to clear even the most stubborn blockages.',
    highlight: false,
  },
  {
    icon: ShowerHead,
    title: 'Bathroom Plumbing',
    desc: 'Complete bathroom plumbing installations and upgrades.',
    highlight: false,
  },
  {
    icon: Building2,
    title: 'Commercial Plumbing',
    desc: 'Reliable plumbing solutions for businesses, offices, and retail spaces.',
    highlight: false,
  },
];

const reasons = [
  'Fast and reliable response times — day or night',
  'Experienced and fully qualified plumbing specialists',
  'Affordable, transparent pricing with no hidden fees',
  'Quality workmanship backed by our satisfaction guarantee',
  'Trusted by hundreds of Durban homeowners and businesses',
];

const areas = [
  'Durban Central',
  'Woodlands',
  'Chatsworth',
  'Bluff',
  'Queensburgh',
  'Pinetown',
  'Durban North',
  'Amanzimtoti',
];

const stats = [
  { value: '15+', label: 'Years Experience' },
  { value: '2,000+', label: 'Jobs Completed' },
  { value: '24/7', label: 'Emergency Service' },
  { value: '100%', label: 'Satisfaction Rate' },
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans antialiased">

      {/* TOP BAR */}
      <div className="bg-blue-600 text-white text-sm py-2 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <span className="flex items-center gap-2 font-medium">
            <Clock size={14} />
            Available 24/7 for emergencies
          </span>
          <a href={`tel:${PHONE}`} className="flex items-center gap-2 font-bold hover:text-blue-100 transition">
            <Phone size={14} />
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <span className="text-xl font-black tracking-tight text-white">
              JUST <span className="text-blue-400">N TIME</span>
            </span>
            <span className="ml-2 text-slate-400 text-sm font-medium hidden sm:inline">PLUMBING</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={WHATSAPP}
              className="hidden sm:flex items-center gap-2 border border-white/10 hover:border-blue-400 hover:bg-blue-500/10 transition px-4 py-2 rounded-xl text-sm font-semibold"
            >
              <MessageCircle size={15} />
              WhatsApp
            </a>
            <a
              href={`tel:${PHONE}`}
              className="flex items-center gap-2 bg-blue-500 hover:bg-blue-400 transition px-4 py-2 rounded-xl text-sm font-bold"
            >
              <Phone size={15} />
              <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
              <span className="sm:hidden">Call Now</span>
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-black" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1600&auto=format&fit=crop')" }}
        />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-36">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/40 text-blue-300 px-4 py-2 rounded-full text-sm font-semibold mb-8">
                <MapPin size={14} />
                Durban Plumbing Specialists
              </div>

              <h1 className="text-5xl lg:text-7xl font-black leading-none mb-6 tracking-tight">
                JUST N TIME
                <span className="block text-blue-400 mt-2">PLUMBING</span>
              </h1>

              <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-lg">
                Fast, reliable and professional plumbing services across Durban.
                From burst pipes to geyser installations — we get the job done
                right the first time, every time.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <a
                  href={`tel:${PHONE}`}
                  className="group flex items-center gap-3 bg-blue-500 hover:bg-blue-400 transition-all duration-200 px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-blue-900/40"
                >
                  <Phone size={20} />
                  Call Now
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href={WHATSAPP}
                  className="flex items-center gap-3 border border-white/20 hover:border-blue-400 hover:bg-blue-500/10 transition-all duration-200 px-8 py-4 rounded-2xl font-bold text-lg"
                >
                  <MessageCircle size={20} />
                  WhatsApp Us
                </a>
              </div>

              <div className="flex flex-wrap gap-6 text-sm text-slate-400">
                {['Emergency Repairs', 'Affordable Rates', 'Durban Wide'].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-blue-400 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Hero card */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-br from-blue-500/20 to-transparent rounded-3xl blur-xl" />
              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-2xl font-bold">24/7 Plumbing Help</h3>
                    <p className="text-slate-400 mt-1 text-sm">Fast Response. Professional Results.</p>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-blue-500 flex items-center justify-center">
                    <Wrench size={26} />
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { title: 'Leak Detection', desc: 'Accurate detection and repairs for hidden leaks.', icon: Droplets },
                    { title: 'Burst Pipes', desc: 'Emergency pipe repairs to protect your property.', icon: Zap },
                    { title: 'Geyser Installations', desc: 'Professional installation and maintenance.', icon: Flame },
                  ].map(({ title, desc, icon: Icon }) => (
                    <div key={title} className="flex items-start gap-4 bg-slate-900/70 border border-white/5 rounded-2xl p-5 hover:border-blue-500/30 transition">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon size={18} className="text-blue-400" />
                      </div>
                      <div>
                        <h4 className="font-bold mb-0.5">{title}</h4>
                        <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <a
                  href={`tel:${PHONE}`}
                  className="flex items-center justify-center gap-3 mt-8 w-full bg-blue-500 hover:bg-blue-400 transition py-4 rounded-2xl font-bold text-lg"
                >
                  <Phone size={20} />
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-white/5 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-4xl lg:text-5xl font-black text-blue-400 mb-2">{value}</div>
                <div className="text-slate-400 text-sm font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-28 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">What We Do</p>
            <h2 className="text-4xl lg:text-5xl font-black mb-5 tracking-tight">
              Our Plumbing Services
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
              Reliable plumbing solutions for residential and commercial clients across Durban.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, title, desc, highlight }) => (
              <div
                key={title}
                className={`group relative rounded-3xl p-8 border transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-900/20 cursor-default ${
                  highlight
                    ? 'bg-blue-500 border-blue-400'
                    : 'bg-slate-950 border-white/5 hover:border-blue-500/40'
                }`}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                  highlight ? 'bg-white/20' : 'bg-blue-500/15 group-hover:bg-blue-500/25 transition'
                }`}>
                  <Icon size={26} className={highlight ? 'text-white' : 'text-blue-400'} />
                </div>
                <h3 className="text-xl font-bold mb-3">{title}</h3>
                <p className={`leading-relaxed text-sm ${highlight ? 'text-blue-100' : 'text-slate-400'}`}>{desc}</p>
                <div className="mt-6">
                  <a
                    href={`tel:${PHONE}`}
                    className={`inline-flex items-center gap-2 text-sm font-semibold ${
                      highlight ? 'text-white' : 'text-blue-400 hover:text-blue-300'
                    } transition`}
                  >
                    Get Help <ChevronRight size={15} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-28 px-6 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Our Promise</p>
            <h2 className="text-4xl lg:text-5xl font-black mb-10 tracking-tight leading-tight">
              Why Choose<br />Just n Time Plumbing?
            </h2>

            <div className="space-y-4">
              {reasons.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 bg-white/3 rounded-2xl p-5 border border-white/5 hover:border-blue-500/20 transition"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 size={16} />
                  </div>
                  <p className="text-slate-200 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-2">
                {['A', 'B', 'C', 'D'].map((n) => (
                  <div key={n} className="w-9 h-9 rounded-full bg-blue-500/30 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-blue-300">
                    {n}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5 mb-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} size={13} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-400 text-sm">Trusted by hundreds of Durban families</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative">
            <div className="absolute -inset-4 bg-blue-500/10 rounded-3xl blur-2xl" />
            <img
              src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1400&auto=format&fit=crop"
              alt="Professional plumber at work"
              className="relative rounded-3xl shadow-2xl border border-white/10 w-full object-cover aspect-[4/5]"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-slate-900/90 backdrop-blur border border-white/10 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center flex-shrink-0">
                <Shield size={22} />
              </div>
              <div>
                <p className="font-bold">Quality Guaranteed</p>
                <p className="text-slate-400 text-sm">All work fully warranted</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EMERGENCY CTA */}
      <section className="py-24 px-6 relative overflow-hidden bg-blue-600">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, white 0%, transparent 60%)' }}
        />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Zap size={14} />
            Available 24/7
          </div>
          <h2 className="text-4xl lg:text-6xl font-black mb-6 tracking-tight">
            Plumbing Emergency?
          </h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed max-w-2xl mx-auto">
            Don't wait — contact Just n Time Plumbing now for fast, professional assistance anywhere in Durban.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`tel:${PHONE}`}
              className="flex items-center gap-3 bg-white text-blue-700 hover:bg-slate-100 transition px-10 py-5 rounded-2xl text-xl font-black shadow-2xl"
            >
              <Phone size={22} />
              Call {PHONE_DISPLAY}
            </a>
            <a
              href={WHATSAPP}
              className="flex items-center gap-3 border-2 border-white hover:bg-white/10 transition px-10 py-5 rounded-2xl text-xl font-black"
            >
              <MessageCircle size={22} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="py-28 px-6 bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Coverage</p>
            <h2 className="text-4xl lg:text-5xl font-black mb-5 tracking-tight">Areas We Service</h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Professional plumbing services across Durban and surrounding areas.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {areas.map((area) => (
              <div
                key={area}
                className="group bg-white/3 border border-white/5 rounded-2xl p-6 text-center hover:border-blue-500/50 hover:bg-blue-500/5 transition-all duration-200 cursor-default"
              >
                <MapPin size={16} className="text-blue-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <p className="font-semibold">{area}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-slate-500 text-sm mt-8">
            Not listed?{' '}
            <a href={`tel:${PHONE}`} className="text-blue-400 hover:text-blue-300 transition underline underline-offset-2">
              Call us
            </a>{' '}
            — we likely cover your area too.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-28 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Get In Touch</p>
            <h2 className="text-4xl lg:text-5xl font-black mb-4 tracking-tight">Contact Us</h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Ready to get started? Reach out and we'll respond promptly to your plumbing needs.
            </p>

            <div className="space-y-4">
              <a
                href={`tel:${PHONE}`}
                className="flex items-center gap-5 bg-slate-950 rounded-2xl p-6 border border-white/5 hover:border-blue-500/30 transition group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition">
                  <Phone size={20} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm mb-0.5">Phone</p>
                  <p className="text-xl font-bold group-hover:text-blue-400 transition">{PHONE_DISPLAY}</p>
                </div>
              </a>

              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-5 bg-slate-950 rounded-2xl p-6 border border-white/5 hover:border-blue-500/30 transition group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition">
                  <Mail size={20} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm mb-0.5">Email</p>
                  <p className="text-xl font-bold group-hover:text-blue-400 transition break-all">{EMAIL}</p>
                </div>
              </a>

              <div className="flex items-center gap-5 bg-slate-950 rounded-2xl p-6 border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <MapPin size={20} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm mb-0.5">Location</p>
                  <p className="text-xl font-bold">Woodlands, Durban</p>
                </div>
              </div>

              <div className="flex items-center gap-5 bg-slate-950 rounded-2xl p-6 border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <Clock size={20} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm mb-0.5">Hours</p>
                  <p className="text-xl font-bold">24/7 Emergency Service</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quote form */}
          <div className="bg-slate-950 rounded-3xl p-8 border border-white/5">
            <h3 className="text-3xl font-black mb-2">Request a Quote</h3>
            <p className="text-slate-400 mb-8">Fill in the form and we'll get back to you shortly.</p>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-sm mb-1.5 font-medium">Your Name</label>
                  <input
                    type="text"
                    placeholder="John Smith"
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition text-white placeholder-slate-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-sm mb-1.5 font-medium">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="082 000 0000"
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition text-white placeholder-slate-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-sm mb-1.5 font-medium">Email Address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition text-white placeholder-slate-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-sm mb-1.5 font-medium">Service Needed</label>
                <select className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition text-white appearance-none cursor-pointer">
                  <option value="" className="bg-slate-900">Select a service</option>
                  <option value="emergency" className="bg-slate-900">Emergency Plumbing</option>
                  <option value="leak" className="bg-slate-900">Leak Detection &amp; Repair</option>
                  <option value="geyser" className="bg-slate-900">Geyser Services</option>
                  <option value="drain" className="bg-slate-900">Drain Cleaning</option>
                  <option value="bathroom" className="bg-slate-900">Bathroom Plumbing</option>
                  <option value="commercial" className="bg-slate-900">Commercial Plumbing</option>
                  <option value="other" className="bg-slate-900">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 text-sm mb-1.5 font-medium">Describe Your Issue</label>
                <textarea
                  rows={4}
                  placeholder="Please describe your plumbing issue in as much detail as possible..."
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition text-white placeholder-slate-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="group w-full flex items-center justify-center gap-3 bg-blue-500 hover:bg-blue-400 transition-all duration-200 py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-900/30 mt-2"
              >
                Submit Request
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-black py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            <div>
              <h3 className="text-2xl font-black text-white mb-1">
                JUST <span className="text-blue-400">N TIME</span> PLUMBING
              </h3>
              <p className="text-slate-500 mt-2 leading-relaxed text-sm">
                Professional plumbing services in Durban. Fast response. Quality work. Every time.
              </p>
            </div>

            <div>
              <p className="font-bold text-slate-300 mb-4 uppercase text-xs tracking-widest">Services</p>
              <ul className="space-y-2 text-slate-500 text-sm">
                {['Emergency Plumbing', 'Leak Detection', 'Geyser Services', 'Drain Cleaning', 'Commercial Plumbing'].map((s) => (
                  <li key={s} className="flex items-center gap-2 hover:text-slate-300 transition cursor-default">
                    <ChevronRight size={13} className="text-blue-500" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-bold text-slate-300 mb-4 uppercase text-xs tracking-widest">Contact</p>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href={`tel:${PHONE}`} className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition">
                    <Phone size={14} className="text-blue-500" />
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a href={WHATSAPP} className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition">
                    <MessageCircle size={14} className="text-blue-500" />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition break-all">
                    <Mail size={14} className="text-blue-500" />
                    {EMAIL}
                  </a>
                </li>
                <li className="flex items-center gap-2 text-slate-400">
                  <MapPin size={14} className="text-blue-500 flex-shrink-0" />
                  Woodlands, Durban
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-600 text-sm">
            <p>&copy; {new Date().getFullYear()} Just n Time Plumbing. All rights reserved.</p>
            <p>Proudly serving Durban since 2009</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
