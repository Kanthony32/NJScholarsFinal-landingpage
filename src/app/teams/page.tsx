import Link from "next/link";

export default function TeamsPage() {
  return (
    <div className="bg-background-light-teams dark:bg-background-dark-teams text-navy-teams dark:text-white transition-colors duration-200 min-h-screen flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-[#f4e6ed] bg-cream-teams/90 backdrop-blur-md dark:bg-background-dark-teams/90 dark:border-white/10">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary-teams text-white">
              <span className="material-symbols-outlined">sports_basketball</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-navy-teams dark:text-white">Scholars Elite</h2>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link className="text-sm font-medium text-navy-teams/80 hover:text-primary-teams dark:text-white/80 dark:hover:text-primary-teams transition-colors" href="/">Home</Link>
            <Link className="text-sm font-medium text-primary-teams" href="/teams">Teams Structure</Link>
            <Link className="text-sm font-medium text-navy-teams/80 hover:text-primary-teams dark:text-white/80 dark:hover:text-primary-teams transition-colors" href="/about">About</Link>
            <Link className="text-sm font-medium text-navy-teams/80 hover:text-primary-teams dark:text-white/80 dark:hover:text-primary-teams transition-colors" href="/#contact">Contact</Link>
            <Link className="text-sm font-medium text-navy-teams/80 hover:text-primary-teams dark:text-white/80 dark:hover:text-primary-teams transition-colors" href="/nil">NIL Hub</Link>
          </nav>
          <div className="flex items-center gap-4">
            <button className="hidden sm:flex h-10 items-center justify-center rounded-lg bg-primary-teams px-6 text-sm font-bold text-white shadow-sm hover:bg-primary-teams/90 focus:outline-none focus:ring-2 focus:ring-primary-teams focus:ring-offset-2 transition-all">
              Apply Now
            </button>
            <button className="md:hidden p-2 text-navy-teams dark:text-white">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex flex-col flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-navy-teams py-20 sm:py-32">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-navy-teams/90 to-navy-teams/40 mix-blend-multiply"></div>
            <img alt="Female basketball players huddled together in a gym" className="h-full w-full object-cover opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxh5P-BhzsnS-ry1QzgRBS2DbFF4L7NSHA9OAQtQGK98hciDY6Ylk5dGGeVeTQEluumhFtvtKLUud80eBWJZgKOvoP_J1LPPixqmV1GAKH4V2rHxaM0i8mRhNLXBmkdkkJNQm5XmPRse7zuamiJ6KL01V27lg9OCGNpawopTG7NDpmwdzu6G3qMu78XxL6LGUIHZ0VlLQU6pDZK-a6nylB2JKUdoVGV6TrRZmCmEQMQ-22K_qiB_Y9ryOLE6o_IyxQFhlxZMutCnxn" />
          </div>
          <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
            <span className="mb-4 inline-block rounded-full bg-primary-teams/20 px-4 py-1.5 text-sm font-semibold text-primary-teams backdrop-blur-sm border border-primary-teams/30">
              Est. 2018
            </span>
            <h1 className="text-4xl font-black text-white sm:text-6xl lg:text-7xl tracking-tight">
              Our Team Structure
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300 sm:text-xl font-light">
              A data-driven approach to player development. We offer two distinct pathways designed to meet athletes where they are and take them where they want to go.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <button className="inline-flex items-center justify-center rounded-lg bg-primary-teams px-8 py-3 text-base font-bold text-white hover:bg-primary-teams/90 transition-all shadow-lg shadow-primary-teams/25">
                View Age Divisions
              </button>
              <button className="inline-flex items-center justify-center rounded-lg bg-white/10 px-8 py-3 text-base font-bold text-white hover:bg-white/20 backdrop-blur-sm transition-all border border-white/20">
                How It Works
              </button>
            </div>
          </div>
        </section>

        {/* The Two-Track Model */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-navy-teams dark:text-white sm:text-4xl">The Two-Track Model</h2>
            <p className="mt-4 text-ash-teams dark:text-gray-300">Choose the path that aligns with your current development stage.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Academy Card */}
            <div className="group relative overflow-hidden rounded-2xl border border-[#e9cedb] bg-white dark:bg-gray-800 dark:border-white/10 p-8 shadow-sm transition-all hover:shadow-md hover:border-primary-teams/50">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-9xl text-navy-teams dark:text-white">school</span>
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-teams/10 text-primary-teams">
                    <span className="material-symbols-outlined text-2xl">school</span>
                  </div>
                  <h3 className="text-2xl font-bold text-navy-teams dark:text-white">Academy Teams</h3>
                </div>
                <p className="text-base font-medium text-primary-teams mb-2 uppercase tracking-wider text-xs">Development-First</p>
                <p className="text-ash-teams dark:text-gray-300 mb-6">
                  Focus on fundamentals, skill acquisition, and local competition. Ideal for athletes building their base and preparing for higher levels of play.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Emphasis on individual skill work",
                    "Local & Regional Tournaments",
                    "2x Weekly Practice Schedule"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary-teams text-xl mt-0.5">check_circle</span>
                      <span className="text-sm text-navy-teams dark:text-white">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {/* Select Card */}
            <div className="group relative overflow-hidden rounded-2xl border border-primary-teams bg-navy-teams p-8 shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-teams/10 to-transparent"></div>
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-9xl text-white">trophy</span>
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-teams text-white">
                    <span className="material-symbols-outlined text-2xl">trophy</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">Select Teams</h3>
                </div>
                <p className="text-base font-medium text-primary-teams mb-2 uppercase tracking-wider text-xs">Competitive</p>
                <p className="text-gray-300 mb-6">
                  Focus on exposure, elite competition, and college recruiting. Designed for athletes targeting the collegiate level and beyond.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "National Exposure Events",
                    "Advanced Concepts & Scouting",
                    "3-4x Weekly Practice + Film"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary-teams text-xl mt-0.5">check_circle</span>
                      <span className="text-sm text-white">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Age Divisions Breakdown */}
        <section className="bg-white dark:bg-gray-900 py-20 border-y border-[#f4e6ed] dark:border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <h2 className="text-3xl font-bold text-navy-teams dark:text-white">Age Divisions & Objectives</h2>
                <p className="mt-2 text-ash-teams dark:text-gray-400">Detailed breakdown by developmental stage.</p>
              </div>
              <div className="flex gap-2">
                <span className="px-4 py-2 rounded-lg bg-primary-teams/10 text-primary-teams font-bold text-sm">All Divisions</span>
              </div>
            </div>
            <div className="space-y-6">
              {[
                {
                  title: "Middle School",
                  age: "Grades 6-8",
                  desc: "Foundational years focused on falling in love with the process and building correct habits.",
                  purpose: "Establishing fundamental mechanics and understanding spacing concepts.",
                  dev: "Ball handling, shooting form, defensive stance, and teamwork.",
                  comp: "Local leagues and regional tournaments to apply learned skills."
                },
                {
                  title: "15U & 16U",
                  age: "High School Underclass",
                  desc: "Transitioning to competitive focus. The separation phase where elite habits are formed.",
                  purpose: "Introduction to faster pace, complex reads, and role definition.",
                  dev: "Physical conditioning, position-specific skills, and basketball IQ.",
                  comp: "Initial exposure to scouts. Building profiles and highlight reels.",
                  compLabel: "Recruiting Context"
                },
                {
                  title: "17U & National",
                  age: "Varsity / Elite",
                  desc: "The pinnacle of the program. Maximizing potential for collegiate placement.",
                  purpose: "Refinement of elite skills and execution under pressure.",
                  dev: "Game management, advanced situational awareness, mental toughness.",
                  comp: "Live periods (NCAA certified events). Direct communication with college coaches.",
                  compLabel: "Recruiting Context",
                  featured: true
                }
              ].map((div, idx) => (
                <div key={idx} className={`rounded-xl border ${div.featured ? 'border-primary-teams/30 bg-navy-teams' : 'border-gray-100 dark:border-white/10 bg-cream-teams dark:bg-background-dark-teams'} p-6 transition-all hover:shadow-lg relative overflow-hidden`}>
                  {div.featured && <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 bg-primary-teams/20 blur-3xl"></div>}
                  <div className="flex flex-col lg:flex-row gap-8 relative z-10">
                    <div className={`lg:w-1/4 border-b lg:border-b-0 lg:border-r ${div.featured ? 'border-white/10' : 'border-gray-200 dark:border-white/10'} pb-6 lg:pb-0 lg:pr-6`}>
                      <h3 className={`text-2xl font-bold ${div.featured ? 'text-white' : 'text-navy-teams dark:text-white'}`}>{div.title}</h3>
                      <span className={`inline-block mt-2 px-3 py-1 ${div.featured ? 'bg-primary-teams text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'} text-xs font-bold rounded-full`}>{div.age}</span>
                      <p className={`mt-4 text-sm ${div.featured ? 'text-gray-300' : 'text-ash-teams dark:text-gray-400'}`}>{div.desc}</p>
                    </div>
                    <div className="lg:w-3/4 grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <h4 className="text-primary-teams font-bold text-sm mb-2 flex items-center gap-2">
                          <span className="material-symbols-outlined text-lg">target</span> Purpose
                        </h4>
                        <p className={`text-sm ${div.featured ? 'text-gray-300' : 'text-navy-teams dark:text-gray-300'}`}>{div.purpose}</p>
                      </div>
                      <div>
                        <h4 className="text-primary-teams font-bold text-sm mb-2 flex items-center gap-2">
                          <span className="material-symbols-outlined text-lg">fitness_center</span> Development Focus
                        </h4>
                        <p className={`text-sm ${div.featured ? 'text-gray-300' : 'text-navy-teams dark:text-gray-300'}`}>{div.dev}</p>
                      </div>
                      <div>
                        <h4 className="text-primary-teams font-bold text-sm mb-2 flex items-center gap-2">
                          <span className="material-symbols-outlined text-lg">{div.compLabel === "Recruiting Context" ? "school" : "swords"}</span> {div.compLabel || "Competition"}
                        </h4>
                        <p className={`text-sm ${div.featured ? 'text-gray-300' : 'text-navy-teams dark:text-gray-300'}`}>{div.comp}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Movement / Progression Flow */}
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-navy-teams dark:text-white">How Athletes Move</h2>
            <p className="mt-4 text-ash-teams dark:text-gray-400 max-w-2xl mx-auto">We believe in merit-based progression. Movement between teams is fluid and based on evaluation, commitment, and performance.</p>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-200 dark:bg-white/10 -translate-y-1/2 z-0"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {[
                { icon: "foundation", title: "Build The Base", desc: "Players start in Academy or lower age groups to master fundamentals.", bg: "bg-cream-teams dark:bg-gray-700", iconColor: "text-ash-teams dark:text-gray-300" },
                { icon: "trending_up", title: "Earn The Spot", desc: "Consistent performance and attitude unlock Select opportunities.", bg: "bg-primary-teams", iconColor: "text-white", active: true },
                { icon: "stars", title: "Reach National", desc: "Top performers represent Scholars Elite on the national circuit.", bg: "bg-navy-teams", iconColor: "text-primary-teams" }
              ].map((step, idx) => (
                <div key={idx} className={`bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm border ${step.active ? 'border-t-4 border-primary-teams shadow-md transform md:-translate-y-4' : 'border-gray-100 dark:border-white/5'} flex flex-col items-center text-center`}>
                  <div className={`h-16 w-16 ${step.bg} rounded-full flex items-center justify-center mb-6 border-4 border-white dark:border-gray-800 shadow-sm relative z-10`}>
                    <span className={`material-symbols-outlined text-3xl ${step.iconColor}`}>{step.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-navy-teams dark:text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-ash-teams dark:text-gray-400">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fit Assessment Table */}
        <section className="bg-navy-teams py-20 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Is Scholars Elite Right For You?</h2>
              <p className="mt-4 text-gray-300">Compare our program tiers to see what fits your family&apos;s goals.</p>
            </div>
            <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="p-4 font-medium text-gray-400 uppercase tracking-wider">Feature</th>
                    <th className="p-4 font-bold text-white text-lg w-1/3">Academy</th>
                    <th className="p-4 font-bold text-primary-teams text-lg w-1/3">Select / National</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {[
                    { f: "Practice Commitment", a: "2x per week", s: "3-4x per week + Film" },
                    { f: "Travel Radius", a: "Local / In-State", s: "Regional / National" },
                    { f: "Season Length", a: "Spring Only (3-4 mos)", s: "Spring & Summer (6-7 mos)" },
                    { f: "Playing Time", a: "Equitable Distribution", s: "Earned / Merit-Based" },
                    { f: "College Recruiting Support", a: "Basic Guidance", s: "Full Service & Networking" }
                  ].map((row, idx) => (
                    <tr key={idx}>
                      <td className="p-4 font-medium text-gray-300">{row.f}</td>
                      <td className="p-4 text-gray-400">{row.a}</td>
                      <td className="p-4 text-white font-semibold">{row.s}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="relative py-24 bg-background-light-teams dark:bg-background-dark-teams">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-black text-navy-teams dark:text-white mb-6">Ready to Join the Family?</h2>
            <p className="text-lg text-ash-teams dark:text-gray-400 mb-10">
              Whether you are just starting or looking for a national schedule, we have a spot for dedicated athletes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="flex items-center justify-center gap-2 rounded-lg bg-primary-teams px-8 py-4 text-lg font-bold text-white shadow-lg shadow-primary-teams/30 hover:bg-primary-teams/90 hover:-translate-y-1 transition-all">
                <span className="material-symbols-outlined">edit_note</span>
                Apply for Evaluation
              </button>
              <button className="flex items-center justify-center gap-2 rounded-lg border-2 border-navy-teams dark:border-white px-8 py-4 text-lg font-bold text-navy-teams dark:text-white hover:bg-navy-teams hover:text-white dark:hover:bg-white dark:hover:text-navy-teams transition-all">
                <span className="material-symbols-outlined">call</span>
                Schedule Program Call
              </button>
            </div>
            <p className="mt-8 text-sm text-ash-teams/60 dark:text-gray-500">
              Evaluations are held year-round on a rolling basis.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#e9cedb] bg-cream-teams dark:bg-gray-900 dark:border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-navy-teams text-white">
              <span className="material-symbols-outlined text-sm">sports_basketball</span>
            </div>
            <span className="font-bold text-navy-teams dark:text-white">Scholars Elite</span>
          </div>
          <div className="flex gap-8">
            <Link className="text-sm text-ash-teams dark:text-gray-400 hover:text-primary-teams transition-colors" href="#">Privacy Policy</Link>
            <Link className="text-sm text-ash-teams dark:text-gray-400 hover:text-primary-teams transition-colors" href="#">Terms of Service</Link>
            <Link className="text-sm text-ash-teams dark:text-gray-400 hover:text-primary-teams transition-colors" href="/#contact">Contact Support</Link>
          </div>
          <p className="text-sm text-ash-teams/50 dark:text-gray-600">© 2024 Scholars Elite Basketball.</p>
        </div>
      </footer>
    </div>
  );
}
