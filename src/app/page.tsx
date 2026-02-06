import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light-landing dark:bg-background-dark-landing text-slate-900 dark:text-cream-landing antialiased selection:bg-primary-landing selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background-dark-landing/90 backdrop-blur-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-primary-landing bg-primary-landing/10 p-2 rounded-lg">
                <span className="material-symbols-outlined text-3xl">sports_basketball</span>
              </div>
              <div>
                <h2 className="text-white text-xl font-black tracking-tighter leading-none">SCHOLARS ELITE</h2>
                <span className="text-ash-landing text-xs font-medium tracking-[0.2em] uppercase block">Girls Basketball</span>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <Link className="text-ash-landing hover:text-primary-landing transition-colors text-sm font-medium" href="/#program">Program</Link>
              <Link className="text-ash-landing hover:text-primary-landing transition-colors text-sm font-medium" href="/teams">Pathway</Link>
              <Link className="text-ash-landing hover:text-primary-landing transition-colors text-sm font-medium" href="/#alumni">Alumni</Link>
              <Link className="text-ash-landing hover:text-primary-landing transition-colors text-sm font-medium" href="/#contact">Contact</Link>
              <Link className="text-ash-landing hover:text-primary-landing transition-colors text-sm font-medium" href="/about">About</Link>
              <Link className="text-ash-landing hover:text-primary-landing transition-colors text-sm font-medium" href="/nil">NIL Hub</Link>
            </nav>
            <button className="bg-primary-landing hover:bg-primary-dark-landing transition-all text-white text-sm font-bold py-2.5 px-6 rounded-full shadow-[0_0_20px_rgba(217,70,239,0.3)] border border-white/10">
              Join the Elite
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative w-full">
        <div className="absolute inset-0 z-0">
          <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCwTGoIQqjmGPgCxVIQ3uLcaoGH-YJ46o83ifNV15OJ9AAmrBDkc1dtpZLDBVFJEV_6oCL8ySegWflmIhp1lprmXBgXIY7HNrarkMN46_3YcmvazSpewCNS4q_0MFwPfmtWyCAuylbfIBjQA5AuE7PQqV-xTLR7TiB2Psc9bN5akhm_XxxavjHyCR8Bylf3TbfDSdi1pTRjXEbYVLKuWKbp7yKVLGYMq0yhjOjWJvRjuFIk3qrNqWyoryQXbCeA9QXjrbkT7ShtFSN5')", filter: "saturate(0.8)" }}></div>
          <div className="absolute inset-0 bg-gradient-to-r from-background-dark-landing via-background-dark-landing/90 to-background-dark-landing/40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark-landing via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-landing/10 border border-primary-landing/20 text-primary-landing text-xs font-bold uppercase tracking-wider mb-8">
                <span className="w-2 h-2 rounded-full bg-primary-landing animate-pulse"></span>
                Recruiting Class of 2025-2026
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[0.95] tracking-tighter mb-8">
                DEVELOP THE <span className="text-primary-landing">PLAYER.</span><br />
                BUILD THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-ash-landing">OPPORTUNITY.</span>
              </h1>
              <p className="text-xl text-ash-landing mb-10 max-w-xl leading-relaxed font-light">
                The comprehensive pathway for elite girls&apos; basketball. We combine professional-grade skill development with a proven college recruiting strategy to turn potential into placement.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-primary-landing hover:bg-primary-dark-landing text-white font-bold text-lg py-4 px-10 rounded-xl shadow-lg hover:shadow-primary-landing/40 transition-all transform hover:-translate-y-1">
                  Apply for Evaluation
                </button>
                <button className="bg-surface-dark-landing border border-white/10 hover:border-primary-landing/50 hover:bg-surface-dark-landing/80 text-white font-bold text-lg py-4 px-10 rounded-xl transition-all flex items-center gap-3 group">
                  <span className="material-symbols-outlined text-primary-landing group-hover:scale-110 transition-transform">play_circle</span>
                  View Highlights
                </button>
              </div>
            </div>
            <div className="hidden lg:flex w-80 flex-col gap-6">
              <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-primary-landing transform translate-x-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-primary-landing/20 rounded-lg text-primary-landing">
                    <span className="material-symbols-outlined">person_celebrate</span>
                  </div>
                  <span className="text-xs text-ash-landing font-bold uppercase tracking-widest">Growth</span>
                </div>
                <div className="text-4xl font-black text-white mb-1">200+</div>
                <div className="text-sm text-ash-landing font-medium">Athletes Developed</div>
              </div>
              <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-white transform -translate-x-2">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-white/10 rounded-lg text-white">
                    <span className="material-symbols-outlined">school</span>
                  </div>
                  <span className="text-xs text-ash-landing font-bold uppercase tracking-widest">Results</span>
                </div>
                <div className="text-4xl font-black text-white mb-1">150+</div>
                <div className="text-sm text-ash-landing font-medium">College Commits</div>
              </div>
              <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-ash-landing transform translate-x-2">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-ash-landing/20 rounded-lg text-ash-landing">
                    <span className="material-symbols-outlined">trophy</span>
                  </div>
                  <span className="text-xs text-ash-landing font-bold uppercase tracking-widest">Excellence</span>
                </div>
                <div className="text-4xl font-black text-white mb-1">100%</div>
                <div className="text-sm text-ash-landing font-medium">Commitment to Girls</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Holistic Approach Section */}
      <section className="py-24 bg-surface-darker-landing relative" id="program">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-primary-landing font-bold uppercase tracking-widest text-sm mb-3">Holistic Approach</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">The Complete Player Pathway</h3>
            <p className="text-ash-landing text-lg leading-relaxed">
              We don&apos;t just coach a team; we manage a career. Our 6-pillar system ensures every athlete is prepared for the physical, mental, and academic demands of the next level.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "sports_score", title: "Player Development", desc: "Individualized skill breakdown focusing on mechanics, footwork, and basketball IQ enhancement tailored to position." },
              { icon: "fitness_center", title: "Training & Performance", desc: "Data-driven strength and conditioning programs designed to maximize explosiveness and prevent injury." },
              { icon: "public", title: "Exposure Events", desc: "Strategic scheduling on premier national circuits, guaranteeing visibility in front of top collegiate scouts." },
              { icon: "handshake", title: "College Recruiting", desc: "Direct advocacy and personal network connections with collegiate coaches to find the perfect roster fit." },
              { icon: "menu_book", title: "Academic Support", desc: "Monitoring GPA and providing tutoring resources to ensure NCAA eligibility and academic scholarship potential." },
              { icon: "campaign", title: "NIL Education", desc: "Modern curriculum covering personal branding, social media management, and financial literacy." }
            ].map((pillar, idx) => (
              <div key={idx} className="group bg-surface-dark-landing border border-white/5 hover:border-primary-landing/50 p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="w-14 h-14 rounded-xl bg-background-dark-landing border border-white/10 flex items-center justify-center mb-6 text-primary-landing">
                  <span className="material-symbols-outlined text-3xl">{pillar.icon}</span>
                </div>
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-primary-landing transition-colors">{pillar.title}</h4>
                <p className="text-ash-landing text-sm leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For Section */}
      <section className="py-24 bg-background-dark-landing border-t border-white/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2 order-2 lg:order-1">
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">WHO IT&apos;S FOR</h2>
              <p className="text-ash-landing text-lg mb-8 leading-relaxed">
                The Scholars Elite environment is not for everyone. It is built for the focused student-athlete who is willing to make sacrifices to achieve greatness.
              </p>
              <div className="space-y-6">
                {[
                  { title: "Ambitious Goals", desc: "For athletes targeting D1, D2, and D3 collegiate rosters." },
                  { title: "High Work Ethic", desc: "Commitment to year-round training, film study, and improvement." },
                  { title: "Academic Focus", desc: "Understanding that grades open as many doors as jump shots." }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-surface-dark-landing/50 border border-white/5">
                    <div className="mt-1 min-w-[24px] text-primary-landing">
                      <span className="material-symbols-outlined">check_circle</span>
                    </div>
                    <div>
                      <h5 className="text-white font-bold text-lg">{item.title}</h5>
                      <p className="text-ash-landing text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2 relative group">
              <div className="absolute inset-0 bg-primary-landing/20 rounded-2xl transform translate-x-4 translate-y-4"></div>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-surface-dark-landing border border-white/10">
                <img alt="Female basketball players intense huddle" className="w-full h-full object-cover filter brightness-90 contrast-125" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmMJhEnqV3VrYkRHaRGa_DiW07k_kg_C1fq1nPM0gPBHDWI3tY8Qxj2v5UITTQ2ZDbe09fN19EiQy34XU9MnKu0p-FuNUn73bdP1rCurWQmhQ64NXdkW8sQZ17wGtFK1VKn7Cn73_wj8L5KlpCmyao1M5YsPfv274bRzH4BfXPydqTnoXlW9GEvj4i_PtWs_jJtYeKUOUi8urA5hOX6WZWS9f8CVB5yFVGBqfFb5hljwAp7bgH4WLVbO08xv9SZdKGBF5NLpLfFjsK" />
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-background-dark-landing to-transparent">
                  <div className="inline-block bg-primary-landing text-white text-xs font-bold px-3 py-1 rounded mb-2">ELITE MINDSET</div>
                  <p className="text-white font-medium">&quot;Talent sets the floor. Character sets the ceiling.&quot;</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Difference Section */}
      <section className="py-24 bg-surface-darker-landing" id="alumni">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 uppercase">What Makes Us Different</h2>
            <div className="w-24 h-1 bg-primary-landing rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-background-dark-landing p-8 rounded-2xl border-t-4 border-t-primary-landing">
              <h3 className="text-2xl font-bold text-white mb-4">Data-Driven Development</h3>
              <p className="text-ash-landing leading-relaxed">
                We don&apos;t guess. We use advanced analytics and video breakdown to identify weaknesses and measure progress objectively.
              </p>
            </div>
            <div className="bg-background-dark-landing p-8 rounded-2xl border-t-4 border-t-ash-landing">
              <h3 className="text-2xl font-bold text-white mb-4">The &quot;Family&quot; Culture</h3>
              <p className="text-ash-landing leading-relaxed">
                Once a Scholar, always a Scholar. Our alumni network provides mentorship, internship opportunities, and career guidance long after the ball stops bouncing.
              </p>
            </div>
            <div className="bg-background-dark-landing p-8 rounded-2xl border-t-4 border-t-white">
              <h3 className="text-2xl font-bold text-white mb-4">National Network</h3>
              <p className="text-ash-landing leading-relaxed">
                Our reputation grants us direct lines to coaching staffs across the country, ensuring your highlight tape actually gets watched.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-24 bg-background-dark-landing relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-surface-dark-landing/30 skew-x-12 transform translate-x-20"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 uppercase">Your Journey Starts Here</h2>
            <p className="text-ash-landing">A simple, transparent process to joining the elite.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-primary-landing/0 via-primary-landing/50 to-primary-landing/0 z-0"></div>
            {[
              { step: "01", label: "APPLY", title: "Evaluation", desc: "Submit your film or attend an open run to be evaluated by our coaching staff.", color: "bg-primary-landing" },
              { step: "02", label: "COMMIT", title: "Development", desc: "Join the team, enter the training cycle, and compete on the national circuit.", color: "bg-ash-landing" },
              { step: "03", label: "SUCCEED", title: "Placement", desc: "Leverage our network and your developed skillset to sign your college letter of intent.", color: "bg-white text-background-dark-landing" }
            ].map((item, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-surface-dark-landing border-4 border-background-dark-landing flex items-center justify-center mb-6 shadow-xl relative">
                  <span className="text-4xl font-black text-white">{item.step}</span>
                  <div className={`absolute -bottom-2 ${item.color} text-[10px] font-bold px-2 py-0.5 rounded`}>{item.label}</div>
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{item.title}</h4>
                <p className="text-ash-landing text-sm max-w-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Form Section */}
      <section className="py-24 bg-surface-darker-landing" id="contact">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface-dark-landing rounded-3xl overflow-hidden shadow-2xl border border-white/5">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-10 md:p-16 flex flex-col justify-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 uppercase">Ready to Join the Elite?</h2>
                <p className="text-ash-landing mb-8">
                  Applications are now open for the upcoming season. Spaces are limited and highly competitive. Start your journey today.
                </p>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-ash-landing uppercase mb-1">First Name</label>
                      <input className="w-full bg-background-dark-landing border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary-landing focus:ring-1 focus:ring-primary-landing outline-none transition-colors" placeholder="Jane" type="text" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-ash-landing uppercase mb-1">Last Name</label>
                      <input className="w-full bg-background-dark-landing border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary-landing focus:ring-1 focus:ring-primary-landing outline-none transition-colors" placeholder="Doe" type="text" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-ash-landing uppercase mb-1">Email Address</label>
                    <input className="w-full bg-background-dark-landing border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary-landing focus:ring-1 focus:ring-primary-landing outline-none transition-colors" placeholder="jane@example.com" type="email" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-ash-landing uppercase mb-1">Graduation Year</label>
                    <select className="w-full bg-background-dark-landing border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary-landing focus:ring-1 focus:ring-primary-landing outline-none transition-colors">
                      <option>2025</option>
                      <option>2026</option>
                      <option>2027</option>
                      <option>2028</option>
                    </select>
                  </div>
                  <button className="w-full bg-primary-landing hover:bg-primary-dark-landing text-white font-bold py-4 rounded-xl mt-4 transition-all hover:shadow-[0_0_20px_rgba(217,70,239,0.4)]" type="button">
                    Submit Application
                  </button>
                </form>
              </div>
              <div className="relative min-h-[400px] lg:min-h-full">
                <img alt="Basketball sitting on court floor with dramatic lighting" className="absolute inset-0 w-full h-full object-cover grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUhdO4kRqUAafbRQTrUSlzPQZfWxT7IvzBONyu2mVDNSNMuHITyU6i3QcrYtgh0yjVUgDDoQRV2PMaQE5-ruWqWisE8PtzgKPZ6JUcatBozUW2w7S-2eNXGRtxHxI2_t4eAgme1lHBU9BzQvL82uYWCDfJ2Mdy9wMX9li6RIbn99dDUbI2wCNSqZOuKAj81DpfYgEbvg4R9uO_ylaiaMqxC3Tz7rnrP9fDqwm5xPYEFA2GgtCaxySxqPuDamGzBjHwGdZl_AiyZMMb" />
                <div className="absolute inset-0 bg-background-dark-landing/30 mix-blend-overlay"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark-landing/90 to-transparent lg:bg-gradient-to-l"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-darker-landing text-white pt-16 pb-8 border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-3xl text-primary-landing">sports_basketball</span>
                <h2 className="text-xl font-bold tracking-tight">SCHOLARS ELITE</h2>
              </div>
              <p className="text-ash-landing text-sm leading-relaxed mb-6">
                Developing elite talent, building character, and creating opportunities for the next generation of female athletes.
              </p>
              <div className="flex gap-4">
                <Link className="w-10 h-10 rounded-full bg-surface-dark-landing flex items-center justify-center text-ash-landing hover:text-primary-landing hover:bg-white/5 transition-all" href="#">
                  <svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path></svg>
                </Link>
                <Link className="w-10 h-10 rounded-full bg-surface-dark-landing flex items-center justify-center text-ash-landing hover:text-primary-landing hover:bg-white/5 transition-all" href="#">
                  <svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
                </Link>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 uppercase">Program</h4>
              <ul className="space-y-4 text-ash-landing text-sm">
                <li><Link className="hover:text-primary-landing transition-colors" href="#">Mission & Philosophy</Link></li>
                <li><Link className="hover:text-primary-landing transition-colors" href="#">Coaching Staff</Link></li>
                <li><Link className="hover:text-primary-landing transition-colors" href="#">Training Facilities</Link></li>
                <li><Link className="hover:text-primary-landing transition-colors" href="#">Tournament Schedule</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 uppercase">Resources</h4>
              <ul className="space-y-4 text-ash-landing text-sm">
                <li><Link className="hover:text-primary-landing transition-colors" href="#">NCAA Eligibility Center</Link></li>
                <li><Link className="hover:text-primary-landing transition-colors" href="#">Recruiting Guide</Link></li>
                <li><Link className="hover:text-primary-landing transition-colors" href="#">Parent Portal</Link></li>
                <li><Link className="hover:text-primary-landing transition-colors" href="#">Alumni Network</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 uppercase">Contact</h4>
              <ul className="space-y-4 text-ash-landing text-sm">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary-landing text-sm">mail</span>
                  info@scholarselitegirls.com
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary-landing text-sm">call</span>
                  (555) 123-4567
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary-landing text-sm">location_on</span>
                  New Jersey, USA
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-ash-landing">
            <p>© 2024 Scholars Elite Girls. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link className="hover:text-white transition-colors" href="#">Privacy Policy</Link>
              <Link className="hover:text-white transition-colors" href="#">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
