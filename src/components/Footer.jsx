const footerLinks = {
    Product: ["Solutions", "Platform", "Pricing", "Integrations", "Security"],
    Company: ["About", "Careers", "Press", "Partners", "Contact"],
    Resources: ["Blog", "Case Studies", "Documentation", "Webinars", "Support"],
    Legal: ["Privacy Policy", "Terms of Service", "BAA", "Cookie Policy"],
};

export default function Footer() {
    return (
        <footer className="bg-olive-950 pt-16 pb-8">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
                    {/* Brand column */}
                    <div className="lg:col-span-1">
                        <a href="#" className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-olive-500 to-olive-700">
                                <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" strokeLinecap="round" />
                                    <path d="M8 12c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4" strokeLinecap="round" />
                                </svg>
                            </div>
                            <span className="text-lg font-bold text-white">Olive</span>
                        </a>
                        <p className="mt-4 text-sm leading-relaxed text-olive-400">
                            Intelligent automation for healthcare. Streamlining operations,
                            empowering providers.
                        </p>
                        {/* Socials */}
                        <div className="mt-6 flex gap-3">
                            {["Twitter", "LinkedIn", "GitHub"].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-olive-900 text-olive-400 transition-colors duration-200 hover:bg-olive-800 hover:text-white"
                                    aria-label={social}
                                >
                                    <span className="text-xs font-bold">
                                        {social[0]}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([heading, links]) => (
                        <div key={heading}>
                            <h4 className="text-sm font-semibold uppercase tracking-wider text-olive-300">
                                {heading}
                            </h4>
                            <ul className="mt-4 space-y-2.5">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-sm text-olive-400 transition-colors duration-200 hover:text-white"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Newsletter */}
                <div className="mt-14 flex flex-col items-center gap-4 rounded-2xl border border-olive-800 bg-olive-900/50 p-6 sm:flex-row sm:justify-between sm:p-8">
                    <div>
                        <h4 className="font-semibold text-white">Stay in the loop</h4>
                        <p className="mt-1 text-sm text-olive-400">
                            Get the latest on healthcare automation trends.
                        </p>
                    </div>
                    <div className="flex w-full max-w-sm gap-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full rounded-xl border border-olive-700 bg-olive-900 px-4 py-2.5 text-sm text-white placeholder-olive-500 outline-none transition-colors focus:border-olive-500 focus:ring-1 focus:ring-olive-500"
                        />
                        <button className="shrink-0 rounded-xl bg-gradient-to-r from-olive-600 to-olive-700 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:from-olive-500 hover:to-olive-600 hover:-translate-y-0.5">
                            Subscribe
                        </button>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-olive-800 pt-8 sm:flex-row">
                    <p className="text-xs text-olive-500">
                        © {new Date().getFullYear()} Olive, Inc. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        {["Privacy", "Terms", "Cookies"].map((item) => (
                            <a
                                key={item}
                                href="#"
                                className="text-xs text-olive-500 transition-colors hover:text-olive-300"
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
