"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/djs",      label: "Artists"  },
  { href: "/events",   label: "Events"   },
  { href: "/calendar", label: "Schedule" },
  { href: "/venues",   label: "Venues"   },
];

export function Navbar() {
  const pathname   = usePathname();
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAppStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <>
      <nav className={cn("navbar", scrolled && "scrolled")}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[60px]">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5">
              {/* Icon mark */}
              <div className="relative w-7 h-7 flex-shrink-0">
                <div className="absolute inset-0 bg-acid opacity-90" style={{ clipPath: "polygon(50% 0%,100% 100%,0% 100%)" }} />
              </div>
              <span
                className="font-display text-white tracking-tight"
                style={{ fontFamily: "Outfit, sans-serif", fontWeight: 900, fontSize: "1.1rem", letterSpacing: "-0.03em" }}
              >
                BEATFLOW
              </span>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-0.5">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "px-4 py-2 text-sm font-semibold tracking-wide uppercase transition-colors duration-150",
                    pathname === href
                      ? "text-acid"
                      : "text-slate-500 hover:text-white"
                  )}
                  style={{ letterSpacing: "0.06em", fontSize: "0.78rem" }}
                >
                  {label}
                </Link>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {user ? (
                <Link
                  href="/dashboard"
                  className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-acid border border-acid/30 hover:bg-acid/5 transition-colors"
                >
                  {user.name.split(" ")[0]}
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="hidden sm:block px-4 py-2 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors"
                    style={{ letterSpacing: "0.1em" }}
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="btn-acid text-xs px-4 py-2.5 flex items-center gap-1.5"
                    style={{ letterSpacing: "0.08em" }}
                  >
                    Book Now
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </>
              )}

              {/* Mobile hamburger */}
              <button
                className="md:hidden p-2 text-slate-400 hover:text-white transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={cn("mobile-menu", mobileOpen && "open")}>
        <div className="flex flex-col gap-0.5 mb-6">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "py-3 px-2 text-base font-bold uppercase tracking-widest border-b border-white/05 transition-colors",
                pathname === href ? "text-acid" : "text-slate-400 hover:text-white"
              )}
            >
              {label}
            </Link>
          ))}
        </div>
        {!user && (
          <div className="flex gap-3">
            <Link href="/login"    className="btn-outline-white flex-1 text-center py-2.5">Login</Link>
            <Link href="/register" className="btn-acid flex-1 text-center py-2.5">Book Now</Link>
          </div>
        )}
      </div>
    </>
  );
}
