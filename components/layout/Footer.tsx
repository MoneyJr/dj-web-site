"use client";
import Link from "next/link";
import { Link2, AtSign, Play, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#1a1a22] bg-[#050508]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">

          {/* Brand — 4 cols */}
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="relative w-6 h-6 flex-shrink-0">
                <div
                  className="absolute inset-0 bg-acid"
                  style={{ clipPath: "polygon(50% 0%,100% 100%,0% 100%)" }}
                />
              </div>
              <span
                className="text-white tracking-tight"
                style={{ fontFamily: "Outfit, sans-serif", fontWeight: 900, fontSize: "1rem", letterSpacing: "-0.03em" }}
              >
                BEATFLOW
              </span>
            </Link>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs mb-6">
              Premium music agency representing forward-thinking electronic artists worldwide.
              Bookings, management, and production.
            </p>
            <div className="flex items-center gap-2">
              {[
                { Icon: AtSign, href: "#", title: "Instagram" },
                { Icon: Link2,  href: "#", title: "Twitter / X" },
                { Icon: Play,   href: "#", title: "YouTube" },
              ].map(({ Icon, href, title }, i) => (
                <a
                  key={i}
                  href={href}
                  title={title}
                  className="w-8 h-8 border border-[#1a1a22] flex items-center justify-center text-slate-600 hover:text-acid hover:border-acid/30 transition-all"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Artists — 2 cols */}
          <div className="md:col-span-2">
            <h4 className="text-[0.65rem] font-mono font-bold uppercase tracking-[0.2em] text-slate-500 mb-5">Artists</h4>
            <ul className="space-y-3">
              {[
                { href: "/djs",           label: "Our Roster"    },
                { href: "/events",        label: "Upcoming Shows" },
                { href: "/calendar",      label: "Tour Calendar" },
                { href: "/venues",        label: "Venues"        },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-slate-500 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Agency — 2 cols */}
          <div className="md:col-span-2">
            <h4 className="text-[0.65rem] font-mono font-bold uppercase tracking-[0.2em] text-slate-500 mb-5">Agency</h4>
            <ul className="space-y-3">
              {[
                { href: "/register?role=DJ",       label: "Join as Artist"  },
                { href: "/register?role=PROMOTER", label: "Book an Artist"  },
                { href: "/dashboard",              label: "Artist Portal"   },
                { href: "/login",                  label: "Login"           },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-slate-500 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Booking CTA — 4 cols */}
          <div className="md:col-span-4">
            <h4 className="text-[0.65rem] font-mono font-bold uppercase tracking-[0.2em] text-slate-500 mb-5">Bookings &amp; Inquiries</h4>
            <p className="text-sm text-slate-500 mb-4 leading-relaxed">
              For booking requests, press inquiries, and artist management questions:
            </p>
            <a
              href="mailto:bookings@beatflow.agency"
              className="text-acid font-mono text-sm hover:underline block mb-5"
            >
              bookings@beatflow.agency
            </a>
            <Link
              href="/register"
              className="btn-acid text-xs px-5 py-2.5 flex items-center gap-1.5 w-fit"
            >
              Submit Booking Request
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1a1a22] mt-14 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-mono text-slate-700 tracking-widest">
            © 2026 BEATFLOW AGENCY · ALL RIGHTS RESERVED
          </p>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Cookie Policy"].map(item => (
              <a key={item} href="#" className="text-xs font-mono text-slate-700 hover:text-slate-400 transition-colors tracking-wide">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
