import Link from "next/link";

export default function NilHubPage() {
  return (
    <div className="bg-background-light-nil dark:bg-background-dark-nil text-slate-900 dark:text-white font-sans overflow-x-hidden antialiased min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-[#233554] bg-[#0A1931]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-primary-nil text-white">
              <span className="material-symbols-outlined text-xl">sports_basketball</span>
            </div>
            <span className="text-lg font-bold tracking-tight text-white">Scholars Elite <span className="text-primary-nil font-normal">NIL Hub</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link className="text-sm font-medium text-slate-300 hover:text-white transition-colors" href="/">Home</Link>
            <Link className="text-sm font-medium text-slate-300 hover:text-white transition-colors" href="/about">About</Link>
            <Link className="text-sm font-medium text-slate-300 hover:text-white transition-colors" href="/teams">Teams</Link>
            <Link className="text-sm font-medium text-slate-300 hover:text-white transition-colors" href="#philosophy">Philosophy</Link>
            <Link className="text-sm font-medium text-slate-300 hover:text-white transition-colors" href="#roadmap">Roadmap</Link>
          </nav>
          <div className="flex items-center gap-4">
            <button className="hidden md:flex items-center gap-2 rounded-lg border border-[#233554] bg-transparent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#112240]">
              Contact Support
            </button>
            <button className="flex items-center gap-2 rounded-lg bg-primary-nil px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-primary-nil/90">
              <span className="material-symbols-outlined text-[18px]">lock</span>
              Login
            </button>
          </div>
        </div>
      </header>

      <main className="flex flex-col flex-1">
        {/* Hero Section */}
        <section className="relative flex min-h-[600px] items-center justify-center overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
          <div className="absolute inset-0 z-0">
            <div className="h-full w-full bg-cover bg-center bg-no-repeat opacity-20" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD_uYWyDk0APYabmAzFZYNkLwUvecte6pSYNF52P-_HjvZD9alLG4uzYYl1PE9puUVeo-NZ4jSRpmUANTgILlEf61DMwn-kginTv8S8GYDh4vtn8hZsZqmZyAPmP--LbbEgGnLqPxgk-0877WcHmIen3elxSy8CGFwrJHsCbxco7ehXkHgHtOHtiLc7fWMk75KB-ym43n8uKRf4s6m2rFKTLxPFjh_LaXZhCqhRu8e31I4Ep-aogZ0o3xsjop3Yl3-_1kYqCh8xH03z")' }}></div>
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A1931] via-[#0A1931]/90 to-[#0A1931]"></div>
          </div>
          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-nil/30 bg-primary-nil/10 px-3 py-1 text-xs font-medium text-primary-nil uppercase tracking-wider">
              <span className="flex h-2 w-2 rounded-full bg-primary-nil animate-pulse"></span>
              Institutional Grade NIL Guidance
            </div>
            <h1 className="mb-6 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl md:text-6xl uppercase">
              NIL. Understood.<br />
              <span className="text-primary-nil font-bold">Structured.</span> Done Right.
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg font-light leading-relaxed text-slate-300 sm:text-xl">
              Empowering student-athletes with an education-first approach to Name, Image, and Likeness. We are building sustainable value beyond the court, grounded in compliance and reality.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto rounded-lg bg-white px-8 py-3 text-base font-bold text-[#0A1931] transition-colors hover:bg-slate-200">
                View Philosophy
              </button>
              <button className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg border border-[#233554] bg-[#112240] px-8 py-3 text-base font-medium text-white transition-colors hover:border-primary-nil/50 hover:text-primary-nil">
                <span>Read Roadmap</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="border-t border-[#233554] bg-[#0d1f3b] py-20 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Clarity in Chaos</h2>
              <p className="mt-4 text-slate-400">Navigating the new landscape requires distinguishing fact from fiction.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2">
              {/* Not Card */}
              <div className="group relative overflow-hidden rounded-2xl border border-red-900/30 bg-[#152a4a]/40 p-8 transition-all hover:bg-[#152a4a]/60 backdrop-blur-sm">
                <div className="absolute right-0 top-0 p-6 opacity-10 transition-opacity group-hover:opacity-20">
                  <span className="material-symbols-outlined text-9xl text-red-500">cancel</span>
                </div>
                <div className="relative z-10">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-red-500/10 text-red-400 border border-red-500/20">
                    <span className="material-symbols-outlined">block</span>
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-white">What NIL Is <span className="text-red-400">Not</span></h3>
                  <ul className="mt-6 space-y-4">
                    {[
                      "Pay-for-play inducements disguised as marketing.",
                      "A guaranteed salary for simply being on the roster.",
                      "Something that ignores academic eligibility."
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="material-symbols-outlined mt-0.5 text-red-400/70 text-sm">close</span>
                        <p className="text-slate-300">{item}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {/* Is Card */}
              <div className="group relative overflow-hidden rounded-2xl border border-emerald-900/30 bg-[#152a4a]/40 p-8 transition-all hover:bg-[#152a4a]/60 backdrop-blur-sm">
                <div className="absolute right-0 top-0 p-6 opacity-10 transition-opacity group-hover:opacity-20">
                  <span className="material-symbols-outlined text-9xl text-emerald-500">check_circle</span>
                </div>
                <div className="relative z-10">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <span className="material-symbols-outlined">check</span>
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-white">What NIL <span className="text-emerald-400">Actually Is</span></h3>
                  <ul className="mt-6 space-y-4">
                    {[
                      "Genuine compensation for the use of name, image, or likeness.",
                      "Brand building and entrepreneurial education.",
                      "Creating long-term value and community connection."
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="material-symbols-outlined mt-0.5 text-emerald-400/70 text-sm">check</span>
                        <p className="text-slate-300">{item}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy Grid */}
        <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-background-dark-nil" id="philosophy">
          <div className="mx-auto max-w-7xl">
            <div className="mb-16">
              <h2 className="text-sm font-bold uppercase tracking-widest text-primary-nil">Our Framework</h2>
              <h3 className="mt-2 text-3xl font-bold text-white sm:text-4xl">The Scholars Elite Philosophy</h3>
            </div>
            <div className="grid gap-px bg-[#233554] sm:grid-cols-2 lg:grid-cols-3 rounded-2xl overflow-hidden border border-[#233554]">
              {[
                { step: "01", title: "Education First", desc: "Before a dollar is earned, the rules must be understood. We prioritize financial literacy, contract understanding, and compliance education over quick deals." },
                { step: "02", title: "Brand Safety", desc: "Protecting the reputation of the athlete and the institution is paramount. We vet opportunities rigorously to ensure alignment with our core values." },
                { step: "03", title: "Long-term Value", desc: "We focus on building sustainable personal brands that carry value into college and professional careers, not just one-off transaction fees." }
              ].map((pillar, idx) => (
                <div key={idx} className="group relative bg-[#112240] p-10 transition-colors hover:bg-[#162c52]">
                  <span className="block text-6xl font-black text-[#233554] transition-colors group-hover:text-primary-nil/20">{pillar.step}</span>
                  <div className="relative mt-4">
                    <h4 className="text-xl font-bold text-white">{pillar.title}</h4>
                    <div className="mt-2 h-0.5 w-12 bg-primary-nil"></div>
                    <p className="mt-4 text-slate-400 leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Roadmap & Audience Section */}
        <section className="border-t border-[#233554] bg-[#0A1931] py-24 px-4 sm:px-6 lg:px-8" id="roadmap">
          <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="mb-10 text-3xl font-bold text-white">What We Are Building</h2>
              <div className="relative space-y-8 pl-4 before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-[#233554]">
                {[
                  { title: "Compliance Infrastructure", status: "Operational", statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", desc: "Establishment of legal frameworks, reporting tools, and university alignment protocols.", active: true },
                  { title: "Educational Curriculum", status: "Active Development", statusColor: "bg-primary-nil/20 text-primary-nil border-primary-nil/30", desc: "Rollout of financial literacy modules and personal branding workshops for Fall 2024.", active: true },
                  { title: "Marketplace Integration", status: "Planned Q1 2025", statusColor: "bg-slate-800 text-slate-400 border-slate-700", desc: "A centralized platform for vetted sponsors to connect directly with Scholars Elite athletes.", active: false }
                ].map((item, idx) => (
                  <div key={idx} className="relative pl-8">
                    <div className={`absolute left-[-5px] top-2 h-3 w-3 rounded-full border-2 border-[#0A1931] ${item.active ? 'bg-primary-nil' : 'bg-slate-600'}`}></div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <h3 className={`text-lg font-bold ${item.active ? 'text-white' : 'text-slate-300'}`}>{item.title}</h3>
                      <span className={`inline-flex w-fit items-center rounded px-2.5 py-0.5 text-xs font-medium border ${item.statusColor}`}>
                        {item.status}
                      </span>
                    </div>
                    <p className={`mt-2 ${item.active ? 'text-slate-400' : 'text-slate-500'}`}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#233554] bg-[#112240] p-8">
                <h3 className="text-xl font-bold text-white mb-6">Who This Is For</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-400">
                      <span className="material-symbols-outlined text-primary-nil text-lg">school</span>
                      For The Athlete
                    </h4>
                    <ul className="mt-3 space-y-2">
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-sm text-white mt-1">check</span>
                        <span className="text-slate-300">Looking to build a legitimate personal brand.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-sm text-white mt-1">check</span>
                        <span className="text-slate-300">Wants to understand taxes & contracts.</span>
                      </li>
                    </ul>
                  </div>
                  <div className="h-px bg-[#233554] w-full"></div>
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-400">
                      <span className="material-symbols-outlined text-primary-nil text-lg">family_restroom</span>
                      For The Parents
                    </h4>
                    <ul className="mt-3 space-y-2">
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-sm text-white mt-1">check</span>
                        <span className="text-slate-300">Seeking a safe, compliant environment.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-sm text-white mt-1">check</span>
                        <span className="text-slate-300">Prioritizing education alongside opportunity.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Emphasis Card */}
        <section className="bg-[#0A1931] py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="relative overflow-hidden rounded-2xl bg-cream-light-nil p-8 sm:p-12 shadow-2xl">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary-nil/10 blur-2xl"></div>
              <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-center">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-[#0A1931] sm:text-3xl">What This Means Right Now</h2>
                  <p className="mt-4 text-lg text-[#0A1931]/80 leading-relaxed">
                    We are currently in the <strong>foundational phase</strong>. While external deals are being structured, the most important action for athletes is to audit their social media presence and complete the initial compliance registration.
                  </p>
                </div>
                <div className="shrink-0">
                  <button className="flex items-center gap-2 rounded-lg bg-[#0A1931] px-6 py-4 text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]">
                    Start Registration
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#233554] bg-[#050d1a] py-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="max-w-md">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-slate-500">verified_user</span>
              <span className="text-sm font-bold text-slate-400">Compliance Verified</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              The Scholars Elite NIL Hub operates in strict accordance with state laws and high school association regulations. This platform is for educational and management purposes only and does not constitute legal or financial advice. All NIL activities must be reported through the proper channels to maintain eligibility.
            </p>
          </div>
          <div className="flex gap-8">
            <div className="flex flex-col gap-3">
              <h5 className="text-sm font-bold text-white">Platform</h5>
              <Link className="text-xs text-slate-400 hover:text-primary-nil" href="#">Login</Link>
              <Link className="text-xs text-slate-400 hover:text-primary-nil" href="#">Support</Link>
              <Link className="text-xs text-slate-400 hover:text-primary-nil" href="#">Report Issue</Link>
            </div>
            <div className="flex flex-col gap-3">
              <h5 className="text-sm font-bold text-white">Legal</h5>
              <Link className="text-xs text-slate-400 hover:text-primary-nil" href="#">Privacy Policy</Link>
              <Link className="text-xs text-slate-400 hover:text-primary-nil" href="#">Terms of Service</Link>
              <Link className="text-xs text-slate-400 hover:text-primary-nil" href="#">NIL Disclosure</Link>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl border-t border-[#233554] pt-8 text-center md:text-left">
          <p className="text-xs text-slate-600">© 2024 Scholars Elite Basketball Program. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
