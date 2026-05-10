"use client";
"use client";

import React from "react";
import { motion } from "framer-motion";

const GOLD = "#d7b45a";

function Button({ children, className = "", variant = "solid", ...props }: any) {
  const base = "inline-flex items-center justify-center gap-3 font-bold uppercase tracking-wide transition active:scale-[0.98]";
  const style =
    variant === "outline"
      ? "border border-[#d7b45a]/50 bg-black/25 text-white hover:bg-[#d7b45a]/10"
      : "bg-gradient-to-r from-[#d7b45a] to-[#f1cf73] text-black hover:brightness-110";
  return (
    <button className={`${base} ${style} ${className}`} {...props}>
      {children}
    </button>
  );
}

function Icon({ label, className = "", size = 34 }: any) {
  const icons: Record<string, string> = {
    arrow: "→",
    shield: "◇",
    diamond: "◇",
    gear: "⚙",
    truck: "▰",
    play: "▶",
    users: "◉◉",
    globe: "◌",
    check: "◆",
    machine: "▤",
    jacket: "◫",
    hoodie: "◒",
    pants: "▥",
    polo: "▱",
    glove: "◐",
    menu: "☰",
    mail: "✉",
  };

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center font-black leading-none ${className}`}
      style={{ width: size, height: size, fontSize: Math.max(16, size * 0.72), color: GOLD }}
    >
      {icons[label] || "•"}
    </span>
  );
}

function Logo({ small = false }: { small?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`${small ? "h-8 w-8" : "h-10 w-10"} relative flex items-center justify-center`}>
        <div className="absolute inset-0 bg-[#d7b45a]/25 blur-xl" />
        <div className="relative text-[#f1cf73] font-black text-3xl leading-none">A</div>
      </div>
      <div className={`${small ? "text-base" : "text-xl"} tracking-[0.42em] font-black text-white`}>
        ALP<span className="text-[#d7b45a]">WORK</span>
      </div>
    </div>
  );
}

function Jacket3D() {
  return (
    <div className="relative h-[560px] w-full flex items-center justify-center [perspective:1200px]">
      <div className="absolute top-2 text-center select-none">
        <div className="text-[#f1cf73] text-8xl font-black leading-none drop-shadow-[0_0_32px_rgba(215,180,90,0.7)]">A</div>
        <div className="text-5xl md:text-6xl font-black tracking-[0.18em] text-[#f5d77b] drop-shadow-[0_0_30px_rgba(215,180,90,0.8)]">ALPWORK</div>
      </div>

      <motion.div
        animate={{ rotateY: [-10, 10, -10], y: [0, -14, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="relative mt-28 w-[62%] min-w-[320px] h-[420px] [transform-style:preserve-3d]"
      >
        <div className="absolute inset-0 rounded-[44px] bg-gradient-to-b from-[#303030] via-[#111] to-[#050505] border border-white/10 shadow-[0_34px_110px_rgba(0,0,0,0.95)] overflow-hidden [transform:translateZ(48px)]">
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/12 to-transparent" />
          <div className="absolute left-1/2 top-7 -translate-x-1/2 h-16 w-32 rounded-b-full border-b border-white/20 bg-black/30" />
          <div className="absolute left-1/2 top-24 -translate-x-1/2 h-[75%] w-[2px] bg-[#d7b45a]/35 shadow-[0_0_16px_rgba(215,180,90,0.5)]" />
          <div className="absolute left-10 top-24 h-44 w-1.5 rounded-full bg-[#d7b45a]/85 shadow-[0_0_22px_rgba(215,180,90,0.7)]" />
          <div className="absolute right-10 top-24 h-44 w-1.5 rounded-full bg-[#d7b45a]/85 shadow-[0_0_22px_rgba(215,180,90,0.7)]" />
          <div className="absolute left-12 bottom-16 h-16 w-24 rounded-2xl border border-white/10 bg-black/25" />
          <div className="absolute right-12 bottom-16 h-16 w-24 rounded-2xl border border-white/10 bg-black/25" />
          <div className="absolute left-[56%] top-[38%] -translate-x-1/2 text-center rounded-2xl border border-[#d7b45a]/30 bg-black/45 px-6 py-4 backdrop-blur-md shadow-[0_0_46px_rgba(215,180,90,0.25)]">
            <div className="text-[#d7b45a] font-black text-4xl leading-none">A</div>
            <div className="mt-1 text-[10px] tracking-[0.26em] font-black text-white">ALPWORK</div>
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(112deg,transparent_0%,rgba(255,255,255,0.13)_40%,transparent_58%)] translate-x-[-25%]" />
        </div>
        <div className="absolute left-[-18%] top-[17%] h-[68%] w-[28%] rounded-[34px] bg-gradient-to-b from-[#262626] to-[#070707] border border-white/10 shadow-2xl [transform:rotateZ(8deg)_translateZ(12px)]" />
        <div className="absolute right-[-18%] top-[17%] h-[68%] w-[28%] rounded-[34px] bg-gradient-to-b from-[#262626] to-[#070707] border border-white/10 shadow-2xl [transform:rotateZ(-8deg)_translateZ(12px)]" />
      </motion.div>

      <div className="absolute bottom-10 h-24 w-[62%] rounded-full border border-[#d7b45a]/40 bg-[#d7b45a]/10 blur-[1px] shadow-[0_0_60px_rgba(215,180,90,0.55)]" />
      <div className="absolute bottom-14 h-14 w-[48%] rounded-full border-2 border-[#f1cf73]/65 animate-pulse" />
    </div>
  );
}

function BenefitBar() {
  const items = [
    { icon: "shield", title: "Premium Quality", text: "Top materials & craftsmanship" },
    { icon: "diamond", title: "Built to Last", text: "Durable. Reliable. Performance-driven." },
    { icon: "gear", title: "Custom Solutions", text: "Tailored to your brand and industry" },
    { icon: "truck", title: "Swiss Delivery", text: "Fast, reliable & organized" },
  ];

  return (
    <div className="relative z-20 mx-auto max-w-7xl px-6 md:px-12 -mt-10">
      <div className="grid md:grid-cols-4 gap-0 rounded-2xl border border-[#d7b45a]/25 bg-black/60 backdrop-blur-xl shadow-[0_0_60px_rgba(0,0,0,0.6)] overflow-hidden">
        {items.map((item, index) => (
          <div key={item.title} className={`p-7 flex gap-5 ${index !== 0 ? "md:border-l border-white/10" : ""}`}>
            <Icon label={item.icon} size={42} />
            <div>
              <h3 className="text-[#f1cf73] text-sm font-black uppercase tracking-wide mb-2">{item.title}</h3>
              <p className="text-white/65 text-sm leading-relaxed">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductCard({ icon, title, text }: any) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.015 }}
      className="group rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-black/30 p-5 min-h-[330px] overflow-hidden hover:border-[#d7b45a]/45 transition shadow-[0_24px_80px_rgba(0,0,0,0.32)]"
    >
      <div className="relative h-44 rounded-xl bg-[radial-gradient(circle_at_50%_35%,rgba(215,180,90,0.22),transparent_45%),linear-gradient(145deg,#191919,#050505)] border border-white/10 flex items-center justify-center mb-6 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.08),transparent)] translate-x-[-35%] group-hover:translate-x-[35%] transition duration-700" />
        <Icon label={icon} size={92} />
      </div>
      <h3 className="text-[#f1cf73] font-black text-xl uppercase mb-3">{title}</h3>
      <p className="text-white/65 leading-relaxed text-sm mb-5">{text}</p>
      <span className="text-[#d7b45a] text-2xl">→</span>
    </motion.div>
  );
}

function Stats() {
  const stats = [
    { icon: "users", number: "B2B", label: "Company Focus" },
    { icon: "globe", number: "CH", label: "Swiss Market" },
    { icon: "check", number: "24/7", label: "Online Requests" },
    { icon: "machine", number: "1x", label: "Reorder System" },
  ];

  return (
    <section className="relative z-10 px-6 md:px-12 py-10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 rounded-2xl border border-white/10 bg-white/[0.035] overflow-hidden">
        {stats.map((s, i) => (
          <div key={s.label} className={`p-7 flex items-center gap-5 ${i !== 0 ? "md:border-l border-white/10" : ""}`}>
            <Icon label={s.icon} size={42} />
            <div>
              <div className="text-4xl font-black text-[#d7b45a]">{s.number}</div>
              <div className="uppercase text-xs tracking-wide text-white/60">{s.label}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function AlpWorkHomepage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white overflow-hidden">
      <section className="relative min-h-screen">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_25%,rgba(215,180,90,0.28),transparent_34%),linear-gradient(to_bottom,rgba(0,0,0,0.25),#050505_92%),linear-gradient(120deg,#050505,#17110a_45%,#050505)]" />
        <div className="absolute inset-0 opacity-35 bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:90px_90px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_70%,rgba(255,255,255,0.08),transparent_22%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050505] to-transparent" />

        <header className="relative z-30 px-6 md:px-12 py-7 flex items-center justify-between">
          <Logo />
          <nav className="hidden lg:flex items-center gap-10 text-sm font-bold uppercase tracking-wide text-white/80">
            <a className="text-[#d7b45a] border-b border-[#d7b45a] pb-2" href="#home">Home</a>
            <a className="hover:text-[#d7b45a] transition" href="#products">Products</a>
            <a className="hover:text-[#d7b45a] transition" href="#solutions">Solutions</a>
            <a className="hover:text-[#d7b45a] transition" href="#about">About Us</a>
            <a className="hover:text-[#d7b45a] transition" href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-4">
            <Button className="hidden sm:flex h-12 px-6 rounded-lg border border-[#d7b45a]/50" variant="outline">Get a Quote <Icon label="arrow" size={18} /></Button>
            <Icon label="menu" size={30} className="lg:hidden" />
          </div>
        </header>

        <div id="home" className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-14 pb-24 grid lg:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }}>
            <p className="text-[#d7b45a] uppercase tracking-[0.22em] text-sm font-bold mb-5">Premium Workwear Platform</p>
            <h1 className="text-6xl md:text-7xl xl:text-8xl font-black leading-[0.9] tracking-tight uppercase">
              Built to Work.<br />Designed to <span className="text-[#d7b45a] italic">Win.</span>
            </h1>
            <p className="mt-8 text-lg md:text-xl text-white/72 leading-relaxed max-w-xl">
              Smart workwear management for Swiss companies. Employee sizes, logo branding, orders and reorders — organized in one premium system.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-4">
              <Button className="h-14 px-7 rounded-lg">Explore Products <Icon label="arrow" size={19} /></Button>
              <Button variant="outline" className="h-14 px-7 rounded-lg">Our Solutions <Icon label="arrow" size={19} /></Button>
            </div>
            <div className="mt-10 flex items-center gap-5">
              <div className="h-16 w-16 rounded-full border border-[#d7b45a]/50 bg-black/40 flex items-center justify-center shadow-[0_0_30px_rgba(215,180,90,0.2)]">
                <Icon label="play" size={24} />
              </div>
              <div>
                <div className="text-[#d7b45a] uppercase text-sm font-black tracking-wide">Watch our story</div>
                <div className="text-white/62 text-sm">See how ALPWORK creates a premium team identity.</div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }}>
            <Jacket3D />
          </motion.div>
        </div>
      </section>

      <BenefitBar />

      <section id="products" className="relative z-10 px-6 md:px-12 py-24">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <p className="text-[#d7b45a] uppercase tracking-[0.22em] text-sm font-bold mb-3">Our Products</p>
          <h2 className="text-4xl md:text-5xl font-black uppercase">Workwear that works for you</h2>
          <p className="text-white/60 mt-4">Engineered for performance. Designed for comfort. Made to last.</p>
        </div>
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          <ProductCard icon="jacket" title="Jackets" text="Premium jackets for every condition." />
          <ProductCard icon="hoodie" title="Hoodies" text="Comfort meets durability." />
          <ProductCard icon="pants" title="Pants" text="Built tough for hard work." />
          <ProductCard icon="polo" title="Workwear" text="Professional look. Maximum performance." />
          <ProductCard icon="glove" title="Accessories" text="Every detail matters." />
        </div>
      </section>

      <Stats />

      <section id="solutions" className="relative z-10 px-6 md:px-12 py-14">
        <div className="max-w-7xl mx-auto rounded-3xl border border-[#d7b45a]/20 bg-[radial-gradient(circle_at_80%_50%,rgba(215,180,90,0.22),transparent_28%),linear-gradient(120deg,#111,#050505)] overflow-hidden">
          <div className="grid lg:grid-cols-2 items-center">
            <div className="p-8 md:p-12">
              <p className="text-[#d7b45a] uppercase tracking-[0.18em] text-sm font-bold mb-4">Built with passion. Delivered with pride.</p>
              <h2 className="text-4xl md:text-5xl font-black mb-6">Your vision. Our system. Endless possibilities.</h2>
              <p className="text-white/65 leading-relaxed mb-8">ALPWORK is not only a shop. It is a clean platform for companies to manage uniforms, branding and repeat orders professionally.</p>
              <Button className="h-13 px-6 rounded-lg">Start your project <Icon label="arrow" size={18} /></Button>
            </div>
            <div className="min-h-[320px] bg-[radial-gradient(circle_at_50%_40%,rgba(215,180,90,0.24),transparent_35%),linear-gradient(145deg,#191919,#050505)] flex items-center justify-center">
              <div className="text-center">
                <Icon label="machine" size={110} />
                <div className="mt-4 text-white/70 uppercase tracking-[0.2em] text-sm">Embroidery • Print • Team orders</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="relative z-10 px-6 md:px-12 pt-16 pb-8 border-t border-white/10 bg-black">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 pb-10">
          <div>
            <Logo small />
            <p className="text-white/55 text-sm leading-relaxed mt-5">Premium workwear platform for modern Swiss teams.</p>
          </div>
          <div>
            <h4 className="text-white font-black uppercase mb-4">Quick Links</h4>
            <div className="grid gap-2 text-white/55 text-sm">
              <a href="#home">Home</a><a href="#products">Products</a><a href="#solutions">Solutions</a><a href="#contact">Contact</a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-black uppercase mb-4">Products</h4>
            <div className="grid gap-2 text-white/55 text-sm">
              <span>Jackets</span><span>Hoodies</span><span>Pants</span><span>Accessories</span>
            </div>
          </div>
          <div>
            <h4 className="text-white font-black uppercase mb-4">Stay Connected</h4>
            <div className="flex items-center gap-3 text-white/65 text-sm mb-3"><Icon label="mail" size={18} /> info@alpwork.ch</div>
            <div className="text-white/45 text-sm">Switzerland</div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between gap-3 text-white/38 text-xs">
          <span>© 2026 ALPWORK. All rights reserved.</span>
          <span>Privacy Policy · Terms & Conditions</span>
        </div>
      </footer>
    </main>
  );
}
