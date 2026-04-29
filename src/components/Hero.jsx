export default function Hero() {
    return (
        <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-olive-50 via-white to-surface-alt pt-24 pb-16 lg:pt-32 lg:pb-24">
            {/* Background decorative elements */}
            <div className="pointer-events-none absolute inset-0">
                <div className="animate-float absolute top-20 left-[10%] h-72 w-72 rounded-full bg-olive-200/30 blur-3xl" />
                <div className="animate-float-delay absolute top-40 right-[15%] h-96 w-96 rounded-full bg-gold-400/15 blur-3xl" />
                <div className="animate-float-slow absolute bottom-20 left-[30%] h-64 w-64 rounded-full bg-olive-300/20 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                    {/* Text Content */}
                    <div className="max-w-2xl">
                        {/* Badge */}
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-olive-200 bg-white/80 px-4 py-1.5 text-sm font-medium text-olive-700 shadow-sm backdrop-blur-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-olive-500 opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-olive-600" />
                            </span>
                            Now automating 30+ health systems
                        </div>

                        <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight text-olive-950 sm:text-5xl lg:text-6xl xl:text-7xl">
                            Healthcare
                            <span className="relative mx-3 inline-block">
                                <span className="relative z-10 bg-gradient-to-r from-olive-600 to-olive-800 bg-clip-text text-transparent">
                                    automation
                                </span>
                                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                                    <path d="M2 8 C50 2, 150 2, 198 8" stroke="#6b8f52" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
                                </svg>
                            </span>
                            <br />
                            that actually works.
                        </h1>

                        <p className="mt-6 max-w-lg text-lg leading-relaxed text-olive-700/80 sm:text-xl">
                            Olive's intelligent platform streamlines operations, reduces
                            administrative burden, and empowers healthcare providers to focus
                            on what matters most — patient care.
                        </p>

                        <div className="mt-10 flex flex-wrap items-center gap-4">
                            <a
                                href="#contact"
                                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-olive-700 to-olive-800 px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-olive-700/25 transition-all duration-300 hover:shadow-2xl hover:shadow-olive-700/30 hover:-translate-y-0.5 active:translate-y-0"
                            >
                                Get Started
                                <svg
                                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </a>
                            <a
                                href="#platform"
                                className="group inline-flex items-center gap-2 rounded-xl border-2 border-olive-200 bg-white/60 px-7 py-3.5 text-base font-semibold text-olive-800 backdrop-blur-sm transition-all duration-300 hover:border-olive-300 hover:bg-white hover:-translate-y-0.5"
                            >
                                <svg className="h-5 w-5 text-olive-600" viewBox="0 0 20 20" fill="currentColor">
                                    <path
                                        fillRule="evenodd"
                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                Watch Demo
                            </a>
                        </div>

                        {/* Social proof */}
                        <div className="mt-12 flex items-center gap-4">
                            <div className="flex -space-x-2">
                                {[
                                    "bg-olive-400",
                                    "bg-olive-500",
                                    "bg-olive-600",
                                    "bg-gold-500",
                                ].map((bg, i) => (
                                    <div
                                        key={i}
                                        className={`flex h-9 w-9 items-center justify-center rounded-full ${bg} ring-2 ring-white text-xs font-bold text-white`}
                                    >
                                        {["JD", "KM", "AL", "SP"][i]}
                                    </div>
                                ))}
                            </div>
                            <div>
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <svg
                                            key={i}
                                            className="h-4 w-4 text-gold-500"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                                <p className="text-sm text-olive-600">
                                    Trusted by <span className="font-semibold">900+</span>{" "}
                                    hospitals
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Illustration / Dashboard Preview */}
                    <div className="relative hidden lg:block">
                        <div className="animate-float relative z-10 rounded-3xl border border-olive-200/60 bg-white/70 p-6 shadow-2xl shadow-olive-900/10 backdrop-blur-xl">
                            {/* Mock dashboard */}
                            <div className="mb-4 flex items-center gap-2">
                                <div className="h-3 w-3 rounded-full bg-red-400" />
                                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                                <div className="h-3 w-3 rounded-full bg-green-400" />
                                <div className="ml-4 h-6 w-48 rounded-md bg-olive-100" />
                            </div>
                            <div className="space-y-3">
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { label: "Claims Processed", value: "12,847", change: "+18%" },
                                        { label: "Time Saved", value: "1,240h", change: "+23%" },
                                        { label: "Revenue Impact", value: "$4.2M", change: "+31%" },
                                    ].map((stat) => (
                                        <div
                                            key={stat.label}
                                            className="rounded-xl border border-olive-100 bg-olive-50/50 p-4"
                                        >
                                            <p className="text-xs font-medium text-olive-500">
                                                {stat.label}
                                            </p>
                                            <p className="mt-1 text-xl font-bold text-olive-900">
                                                {stat.value}
                                            </p>
                                            <span className="mt-1 inline-block rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">
                                                {stat.change}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                {/* Chart placeholder */}
                                <div className="rounded-xl border border-olive-100 bg-gradient-to-t from-olive-50 to-white p-4">
                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="text-sm font-semibold text-olive-800">
                                            Automation Rate
                                        </span>
                                        <span className="text-xs text-olive-500">Last 7 days</span>
                                    </div>
                                    <div className="flex items-end gap-1.5 h-24">
                                        {[40, 55, 45, 60, 75, 65, 85].map((h, i) => (
                                            <div
                                                key={i}
                                                className="flex-1 rounded-t-md bg-gradient-to-t from-olive-600 to-olive-400 transition-all duration-500"
                                                style={{ height: `${h}%` }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Floating badges */}
                        <div className="animate-float-delay absolute -left-8 top-12 z-20 rounded-2xl border border-olive-200/60 bg-white/90 px-4 py-3 shadow-xl backdrop-blur-md">
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100">
                                    <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-olive-800">HIPAA Compliant</p>
                                    <p className="text-xs text-olive-500">Certified</p>
                                </div>
                            </div>
                        </div>
                        <div className="animate-float-slow absolute -right-4 bottom-16 z-20 rounded-2xl border border-olive-200/60 bg-white/90 px-4 py-3 shadow-xl backdrop-blur-md">
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold-400/20">
                                    <svg className="h-4 w-4 text-gold-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-olive-800">AI Powered</p>
                                    <p className="text-xs text-olive-500">Real-time</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom wave */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 80" fill="none" className="w-full">
                    <path
                        d="M0 40L48 36C96 32 192 24 288 28C384 32 480 48 576 52C672 56 768 48 864 40C960 32 1056 24 1152 28C1248 32 1344 48 1392 56L1440 64V80H0V40Z"
                        fill="white"
                    />
                </svg>
            </div>
        </section>
    );
}
