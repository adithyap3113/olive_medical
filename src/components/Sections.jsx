/* ─── Reusable Section Components ─── */

const partnerLogos = [
    "Mayo Clinic",
    "Kaiser",
    "Cleveland Clinic",
    "Johns Hopkins",
    "Mount Sinai",
    "Cedars-Sinai",
];

const features = [
    {
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
            </svg>
        ),
        title: "Intelligent Automation",
        description:
            "AI-driven workflows that learn and adapt, automating repetitive tasks like prior authorizations, claims processing, and eligibility verification.",
    },
    {
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
            </svg>
        ),
        title: "Real-Time Analytics",
        description:
            "Comprehensive dashboards providing actionable insights into operational performance, revenue cycle metrics, and workforce productivity.",
    },
    {
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
        ),
        title: "Enterprise Security",
        description:
            "HIPAA-compliant infrastructure with SOC 2 Type II certification, end-to-end encryption, and role-based access controls to protect patient data.",
    },
    {
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
            </svg>
        ),
        title: "Seamless Integration",
        description:
            "Plug-and-play connectors for major EHR systems like Epic, Cerner, and Meditech — go live in weeks, not months.",
    },
    {
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: "24/7 Operations",
        description:
            "Round-the-clock intelligent processing ensures claims, authorizations, and patient data flows never stop — even on weekends.",
    },
    {
        icon: (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
            </svg>
        ),
        title: "Staff Empowerment",
        description:
            "Free your teams from manual data entry and phone tag. Let humans focus on patient care while Olive handles the back office.",
    },
];

const stats = [
    { value: "30+", label: "Health Systems" },
    { value: "900+", label: "Hospitals" },
    { value: "$4B+", label: "Revenue Impact" },
    { value: "50M+", label: "Transactions/yr" },
];

const steps = [
    {
        step: "01",
        title: "Connect",
        description: "Integrate Olive with your existing EHR and revenue cycle systems via pre-built connectors.",
    },
    {
        step: "02",
        title: "Automate",
        description: "Our AI bots learn your workflows and begin processing claims, authorizations, and eligibility checks automatically.",
    },
    {
        step: "03",
        title: "Optimize",
        description: "Real-time analytics reveal bottlenecks. Olive continuously improves, delivering compounding ROI over time.",
    },
];

/* ─── Trusted By Section ─── */
function TrustedBy() {
    return (
        <section className="bg-white py-12 lg:py-16">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <p className="text-center text-sm font-semibold uppercase tracking-widest text-olive-400">
                    Trusted by leading health systems
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-16">
                    {partnerLogos.map((name) => (
                        <div
                            key={name}
                            className="text-lg font-bold tracking-tight text-olive-300 transition-colors duration-300 hover:text-olive-600 sm:text-xl"
                        >
                            {name}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ─── Features Grid ─── */
function Features() {
    return (
        <section id="solutions" className="bg-surface py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-widest text-olive-500">
                        Solutions
                    </p>
                    <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-olive-950 sm:text-4xl lg:text-5xl">
                        Everything you need to{" "}
                        <span className="bg-gradient-to-r from-olive-600 to-olive-800 bg-clip-text text-transparent">
                            transform
                        </span>{" "}
                        operations
                    </h2>
                    <p className="mt-4 text-lg text-olive-600">
                        Purpose-built AI solutions designed for every corner of healthcare
                        administration.
                    </p>
                </div>

                <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature) => (
                        <div
                            key={feature.title}
                            className="group relative rounded-2xl border border-olive-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-olive-900/5 hover:border-olive-200"
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-olive-100 text-olive-700 transition-colors duration-300 group-hover:bg-olive-700 group-hover:text-white">
                                {feature.icon}
                            </div>
                            <h3 className="mt-5 text-lg font-bold text-olive-900">
                                {feature.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-olive-600">
                                {feature.description}
                            </p>
                            <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-olive-600 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1">
                                Learn more
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ─── Stats Section ─── */
function Stats() {
    return (
        <section className="relative overflow-hidden bg-olive-900 py-20 lg:py-24">
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-0 left-1/4 h-64 w-64 rounded-full bg-olive-700/40 blur-3xl" />
                <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-gold-500/10 blur-3xl" />
            </div>
            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                        Impact at scale
                    </h2>
                    <p className="mt-3 text-lg text-olive-300">
                        Measurable results across every health system we partner with.
                    </p>
                </div>
                <div className="mt-14 grid grid-cols-2 gap-8 sm:gap-12 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <div key={stat.label} className="text-center">
                            <p className="text-4xl font-extrabold text-white sm:text-5xl">
                                {stat.value}
                            </p>
                            <p className="mt-2 text-sm font-medium text-olive-300">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ─── How It Works ─── */
function HowItWorks() {
    return (
        <section id="platform" className="bg-white py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-widest text-olive-500">
                        Platform
                    </p>
                    <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-olive-950 sm:text-4xl lg:text-5xl">
                        Up and running in{" "}
                        <span className="bg-gradient-to-r from-gold-500 to-gold-600 bg-clip-text text-transparent">
                            three simple steps
                        </span>
                    </h2>
                </div>

                <div className="relative mt-16">
                    {/* Connector line */}
                    <div className="absolute top-16 left-0 right-0 hidden h-0.5 bg-gradient-to-r from-olive-200 via-olive-300 to-olive-200 lg:block" />

                    <div className="grid gap-8 sm:grid-cols-3">
                        {steps.map((s, i) => (
                            <div key={s.step} className="group relative text-center">
                                <div className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-olive-100 text-lg font-extrabold text-olive-700 ring-4 ring-white transition-all duration-300 group-hover:bg-olive-700 group-hover:text-white group-hover:scale-110">
                                    {s.step}
                                </div>
                                <h3 className="mt-6 text-xl font-bold text-olive-900">
                                    {s.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-olive-600">
                                    {s.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ─── Testimonial ─── */
function Testimonial() {
    return (
        <section className="bg-surface py-20 lg:py-28">
            <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
                <svg className="mx-auto h-10 w-10 text-olive-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11h4v10H0z" />
                </svg>
                <blockquote className="mt-8">
                    <p className="text-xl font-medium leading-relaxed text-olive-800 sm:text-2xl lg:text-3xl">
                        "Olive reduced our prior authorization turnaround from{" "}
                        <span className="font-bold text-olive-950">5 days to 5 hours</span>.
                        Our staff can finally focus on patient care instead of paperwork."
                    </p>
                </blockquote>
                <div className="mt-8 flex flex-col items-center gap-3">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-olive-600 text-lg font-bold text-white">
                        DR
                    </div>
                    <div>
                        <p className="font-semibold text-olive-900">
                            Dr. Rebecca Torres
                        </p>
                        <p className="text-sm text-olive-500">
                            VP of Operations, Summit Health
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ─── CTA Banner ─── */
function CTABanner() {
    return (
        <section id="contact" className="bg-white py-20 lg:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-olive-800 via-olive-900 to-olive-950 px-8 py-16 text-center shadow-2xl sm:px-16 lg:py-24">
                    {/* Decorative blobs */}
                    <div className="pointer-events-none absolute inset-0">
                        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-olive-600/30 blur-3xl" />
                        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl" />
                    </div>
                    <div className="relative z-10">
                        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                            Ready to transform your <br className="hidden sm:block" />
                            healthcare operations?
                        </h2>
                        <p className="mx-auto mt-5 max-w-xl text-lg text-olive-200">
                            Join 900+ hospitals already using Olive to automate their revenue
                            cycle and administrative workflows.
                        </p>
                        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                            <a
                                href="#"
                                className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-olive-900 shadow-lg transition-all duration-300 hover:bg-olive-50 hover:-translate-y-0.5 hover:shadow-xl"
                            >
                                Book a Demo
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </a>
                            <a
                                href="#"
                                className="inline-flex items-center gap-2 rounded-xl border-2 border-white/20 px-7 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:bg-white/10 hover:-translate-y-0.5"
                            >
                                Contact Sales
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ─── Combined Export ─── */
export default function Sections() {
    return (
        <>
            <TrustedBy />
            <Features />
            <Stats />
            <HowItWorks />
            <Testimonial />
            <CTABanner />
        </>
    );
}
