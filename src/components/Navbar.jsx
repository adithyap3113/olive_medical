import { useState, useEffect } from "react";

const navLinks = [
    { label: "Solutions", href: "#solutions" },
    { label: "Platform", href: "#platform" },
    { label: "Resources", href: "#resources" },
    { label: "Company", href: "#company" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? "bg-white/80 backdrop-blur-xl shadow-lg shadow-olive-900/5"
                    : "bg-transparent"
                }`}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
                {/* Logo */}
                <a href="#" className="flex items-center gap-2 group">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-olive-600 to-olive-800 shadow-lg shadow-olive-600/30 transition-transform duration-300 group-hover:scale-105">
                        <svg viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" strokeLinecap="round" />
                            <path d="M8 12c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4" strokeLinecap="round" />
                        </svg>
                    </div>
                    <span className="text-xl font-bold text-olive-900 tracking-tight">
                        Olive
                    </span>
                </a>

                {/* Desktop Links */}
                <div className="hidden items-center gap-1 md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="rounded-lg px-4 py-2 text-sm font-medium text-olive-800 transition-colors duration-200 hover:bg-olive-100 hover:text-olive-900"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* CTA */}
                <div className="hidden items-center gap-3 md:flex">
                    <a
                        href="#contact"
                        className="rounded-lg px-4 py-2 text-sm font-medium text-olive-700 transition-colors hover:text-olive-900"
                    >
                        Sign in
                    </a>
                    <a
                        href="#contact"
                        className="rounded-xl bg-gradient-to-r from-olive-700 to-olive-800 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-olive-700/25 transition-all duration-300 hover:shadow-xl hover:shadow-olive-700/30 hover:-translate-y-0.5 active:translate-y-0"
                    >
                        Book a Demo
                    </a>
                </div>

                {/* Mobile Hamburger */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg md:hidden hover:bg-olive-100 transition-colors"
                    aria-label="Toggle menu"
                >
                    <div className="flex flex-col gap-1.5">
                        <span
                            className={`block h-0.5 w-6 rounded-full bg-olive-800 transition-all duration-300 ${mobileOpen ? "translate-y-2 rotate-45" : ""
                                }`}
                        />
                        <span
                            className={`block h-0.5 w-6 rounded-full bg-olive-800 transition-all duration-300 ${mobileOpen ? "opacity-0" : ""
                                }`}
                        />
                        <span
                            className={`block h-0.5 w-6 rounded-full bg-olive-800 transition-all duration-300 ${mobileOpen ? "-translate-y-2 -rotate-45" : ""
                                }`}
                        />
                    </div>
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 z-40 bg-white transition-all duration-500 md:hidden ${mobileOpen
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 translate-x-full pointer-events-none"
                    }`}
            >
                <div className="flex h-full flex-col justify-center px-8">
                    <div className="space-y-2">
                        {navLinks.map((link, i) => (
                            <a
                                key={link.label}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-2xl px-6 py-4 text-2xl font-semibold text-olive-900 transition-all duration-300 hover:bg-olive-50 hover:translate-x-2"
                                style={{ transitionDelay: `${i * 50}ms` }}
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                    <div className="mt-10 space-y-3 px-6">
                        <a
                            href="#contact"
                            onClick={() => setMobileOpen(false)}
                            className="block w-full rounded-xl border-2 border-olive-200 py-3 text-center text-base font-semibold text-olive-700 transition-colors hover:bg-olive-50"
                        >
                            Sign in
                        </a>
                        <a
                            href="#contact"
                            onClick={() => setMobileOpen(false)}
                            className="block w-full rounded-xl bg-gradient-to-r from-olive-700 to-olive-800 py-3 text-center text-base font-semibold text-white shadow-lg shadow-olive-700/25"
                        >
                            Book a Demo
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}
