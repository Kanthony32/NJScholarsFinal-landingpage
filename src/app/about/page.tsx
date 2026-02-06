import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden bg-background-light-about dark:bg-background-dark-about text-slate-900 dark:text-text-cream-about antialiased selection:bg-primary-about selection:text-white font-inter">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-border-dark-about bg-background-dark-about/95 backdrop-blur-sm px-6 py-4 lg:px-10">
        <div className="flex items-center gap-4 text-white">
          <div className="size-8 flex items-center justify-center text-primary-about">
            <span className="material-symbols-outlined text-3xl">school</span>
          </div>
          <h2 className="text-white text-xl font-black leading-tight tracking-tight uppercase">Scholars Elite</h2>
        </div>
        <div className="hidden md:flex flex-1 justify-end gap-8">
          <div className="flex items-center gap-8">
            <Link className="text-text-ash-about hover:text-white text-sm font-medium transition-colors" href="/">Home</Link>
            <Link className="text-white text-sm font-bold transition-colors" href="/about">About</Link>
            <Link className="text-text-ash-about hover:text-white text-sm font-medium transition-colors" href="/teams">Roster</Link>
            <Link className="text-text-ash-about hover:text-white text-sm font-medium transition-colors" href="/#contact">Contact</Link>
            <Link className="text-text-ash-about hover:text-white text-sm font-medium transition-colors" href="/nil">NIL Hub</Link>
          </div>
          <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-primary-about hover:bg-blue-700 transition-all text-white text-sm font-bold tracking-wide uppercase">
            Join Program
          </button>
        </div>
        <div className="md:hidden text-white cursor-pointer">
          <span className="material-symbols-outlined">menu</span>
        </div>
      </header>

      <main className="flex flex-col flex-1">
        {/* Hero Section */}
        <section className="relative px-6 py-20 lg:px-40 lg:py-32 flex flex-col items-start justify-center border-b border-border-dark-about bg-[url('https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=2090&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat bg-blend-multiply bg-background-dark-about/90">
          <div className="absolute inset-0 bg-gradient-to-r from-background-dark-about via-background-dark-about/95 to-background-dark-about/60 z-0"></div>
          <div className="relative z-10 max-w-4xl flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border-dark-about bg-card-dark-about/50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-about backdrop-blur-md">
              <span className="size-2 rounded-full bg-primary-about animate-pulse"></span>
              Who We Are
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-[0.9] tracking-tighter text-white">
              OPERATORS BUILDING <br className="hidden lg:block" />
              A <span className="text-primary-about">SYSTEM</span>, NOT A TEAM.
            </h1>
            <p className="max-w-2xl text-lg lg:text-xl text-text-ash-about font-light leading-relaxed">
              We are redefining the standard for elite girls&apos; basketball development. No hype. No shortcuts. Just rigorous, calculated preparation for the next level.
            </p>
          </div>
        </section>

        {/* Why We Exist Section */}
        <section className="px-6 py-20 lg:px-40 lg:py-24 bg-background-dark-about border-b border-border-dark-about">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-8 order-2 lg:order-1">
              <div className="flex flex-col gap-4">
                <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">The Industry is Broken.</h2>
                <div className="h-1 w-20 bg-primary-about"></div>
              </div>
              <div className="flex flex-col gap-6 text-text-ash-about text-lg leading-relaxed">
                <p>
                  <strong className="text-white">Why We Exist:</strong> The current landscape of girls&apos; basketball prioritizes short-term exposure over long-term substance. Social media highlights have replaced fundamental mastery.
                </p>
                <p>
                  We exist to fix it with a reform-minded approach. We aren&apos;t here to chase trophies for a weekend; we are here to build athletes who can sustain careers at the collegiate level and beyond. This is about professional standards applied to youth development.
                </p>
              </div>
              <div className="pt-4">
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <span className="block text-4xl font-black text-white">100%</span>
                    <span className="text-sm font-medium text-text-ash-about uppercase tracking-wider">Commitment to Process</span>
                  </div>
                  <div>
                    <span className="block text-4xl font-black text-white">0%</span>
                    <span className="text-sm font-medium text-text-ash-about uppercase tracking-wider">Tolerance for Hype</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-full min-h-[400px] w-full rounded-xl overflow-hidden order-1 lg:order-2 border border-border-dark-about group">
              <div className="absolute inset-0 bg-primary-about/20 mix-blend-overlay z-10"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark-about via-transparent to-transparent z-20"></div>
              <div className="w-full h-full bg-cover bg-center grayscale contrast-125 transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCUnIxSssyTdUdzxZ544lWpCKrJUYzKSQ0YI_fNbMMDQxqJP0TEoJevEFyoEIHhePU7YrkYhd7UkDCy3q2bLNtBvjsNtgefTGncp94-oW_drAO-d-xUQ8mORe1Vz2k-akda0KnjZsNgMbnLJbs5Ky6B24gzeyKe7pwa-Zpz6fAzY_hmGViqR73rp1tkTzVUV0SgduSXbtTNNj2lR9S_6RfAKnhUkO8hZlo5N4SOqi_F1TtkpinMJjkNUc9V8xpzecKc_tkv7CFVZ2Rs')" }}></div>
            </div>
          </div>
        </section>

        {/* Methodology Section */}
        <section className="px-6 py-20 lg:px-40 lg:py-24 bg-background-dark-about border-b border-border-dark-about">
          <div className="flex flex-col gap-12">
            <div className="flex flex-col items-start gap-4 max-w-2xl">
              <span className="text-primary-about font-bold tracking-widest uppercase text-sm">Our Methodology</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">Three Pillars of The System</h2>
              <p className="text-text-ash-about text-lg">Our program is built on three unshakeable pillars designed to prepare athletes for the demands of the modern game.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: "sports_basketball", title: "Skill Progression", desc: "A curriculum-based approach to mastering fundamentals. We don't just roll the ball out; we teach the micro-skills that translate to efficiency on the court." },
                { icon: "psychology", title: "Strategic Positioning", desc: "Understanding the game deeply to exploit advantages. We develop high-IQ players who can read defenses and make decisions at game speed." },
                { icon: "school", title: "Long-Term Readiness", desc: "Preparing the mind and body for collegiate athletics. We bridge the gap between amateur potential and professional execution." }
              ].map((pillar, idx) => (
                <div key={idx} className="group flex flex-col gap-6 rounded-xl border border-border-dark-about bg-card-dark-about p-8 transition-colors hover:border-primary-about/50">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary-about/10 text-primary-about group-hover:bg-primary-about group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-3xl">{pillar.icon}</span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-xl font-bold text-white">{pillar.title}</h3>
                    <p className="text-text-ash-about leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Section */}
        <section className="px-6 py-20 lg:px-40 lg:py-24 bg-card-dark-about/30 border-b border-border-dark-about">
          <div className="flex flex-col gap-12">
            <div className="flex flex-col items-center text-center gap-4">
              <span className="text-primary-about font-bold tracking-widest uppercase text-sm">Leadership</span>
              <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">The Operators</h2>
              <p className="text-text-ash-about text-lg max-w-2xl">
                The minds behind the system. Decades of combined experience in evaluating, coaching, and placing elite talent.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "Sal Racobaldo", role: "Director of Operations", desc: "The Architect. Obsessed with structure and organizational excellence. Sal ensures every minute of court time serves a purpose.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPsyJ1aw45-kH8Rfs6pJIrojsF8Pud4F2QDPTYPqETSgXuCnWSYTpLhY0bB7grsGFm5uOJLR6c7vjUmO11WLllGRzZXzF3OOvs5sl-PiQooPsKY2VWgkzs6ner4I7b7dCapgnBn0A5XbEknRE7kVDzPFyiX00HkTMdHGoDGR7inn4lE6Q_kowuKy6VYiink537zSmPUrJm_6kaW0kSTDYwqNozFvXXneqzljOfrqcb-Kcu35o3bDszZEtC_0ass6tf1ddYp1mhMibY" },
                { name: "Bernie Hynson", role: "Head of Player Development", desc: "The Strategist. A veteran tactician who translates complex game theory into actionable drills for youth athletes.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_87PmqajdWIkh0bnrxS2v4LIpSHM2vatkFWS8A0Br6fcoio7Td-JU_YmrlXz1KSp8UTsJh6KSzFFLOUAi4JTkXmpd8SZYvx3KuTe0E-qMa7P-VjS45HgTNeqyav0CMjGpt-tYVSGCwIGj5cCJp6RESdkoslLwj34DjBZdY_S83wh1AT0ijuVTX_19SwP6_Gyptfu4UAcGjxup51Cx0efjkuLOe1UfNrjgI1Yv-OlvbIHbgPBtk4H7eSWG3X2XNMnr_k4gynSaanaE" },
                { name: "Keil Moore", role: "Recruiting Coordinator", desc: "The Evaluator. With a national network and a keen eye for talent, Keil bridges the gap between our roster and collegiate programs.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwHzL6z6D3aVL3P_VMnlYQsqHYUKbbvwqaivtYurKK50O4N3MkKef1FCGydpZEbJ-UvRD4Cp-rVShMHvCjDJvQeIetExsfnAKCo3yi6ubgjEgx7OUFGEbzLAkXUdXjv90kwQNrijiPLv7LHTXtl4PMGiJbOkhuRefNiFcXzHlQdH01txPNepjizuggetN80QNPVckRFoRo4pBNjlkdt3A4K-JEq3NdfjsI6N6Y6kkuOOiTv4x0eDcgD71Zz24swWx4YnkAD1rQLOAW" }
              ].map((leader, idx) => (
                <div key={idx} className="flex flex-col gap-4 group">
                  <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-card-dark-about grayscale relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark-about/90 to-transparent z-10 opacity-60"></div>
                    <div className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: `url('${leader.img}')` }}></div>
                  </div>
                  <div className="flex flex-col border-l-2 border-primary-about pl-4">
                    <h3 className="text-xl font-bold text-white">{leader.name}</h3>
                    <span className="text-sm font-medium text-text-ash-about uppercase tracking-wider mb-2">{leader.role}</span>
                    <p className="text-sm text-text-ash-about/80">{leader.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Non-Negotiables Section */}
        <section className="px-6 py-20 lg:px-40 lg:py-24 bg-background-dark-about relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary-about/5 to-transparent pointer-events-none"></div>
          <div className="relative z-10 flex flex-col gap-12">
            <div className="flex flex-col gap-4">
              <h2 className="text-3xl lg:text-4xl font-black text-white tracking-tight uppercase">
                Non-Negotiables
                <span className="text-accent-pink-about">.</span>
              </h2>
              <p className="text-text-ash-about max-w-xl">Talent gets you in the door. Character keeps you in the room. These are the standards we refuse to compromise on.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-border-dark-about divide-y md:divide-y-0 md:divide-x divide-border-dark-about bg-card-dark-about rounded-xl overflow-hidden">
              {[
                { icon: "hearing", title: "Coachability", desc: "We coach hard. You listen. We require athletes who can accept criticism without ego and immediately translate feedback into action on the court." },
                { icon: "verified_user", title: "Accountability", desc: "Own your actions. No excuses, no finger-pointing. You are responsible for your energy, your effort, and your teammates' success." },
                { icon: "menu_book", title: "Academic Responsibility", desc: "Student comes first. We build scholar-athletes. Lack of academic focus is a lack of discipline that will eventually show up in your game." }
              ].map((item, idx) => (
                <div key={idx} className="p-8 flex flex-col gap-4 hover:bg-white/5 transition-colors">
                  <div className="text-accent-pink-about mb-2">
                    <span className="material-symbols-outlined text-4xl">{item.icon}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white uppercase tracking-wide">{item.title}</h3>
                  <p className="text-text-ash-about text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recruiting & NIL Blocks */}
        <section className="px-6 py-20 lg:px-40 lg:py-24 bg-background-dark-about border-t border-border-dark-about">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-card-dark-about to-background-dark-about border border-border-dark-about p-8 md:p-12">
              <div className="flex flex-col gap-6 relative z-10">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-background-dark-about">
                  <span className="material-symbols-outlined">trending_up</span>
                </div>
                <h3 className="text-2xl font-bold text-white">Recruiting Leverage</h3>
                <p className="text-text-ash-about leading-relaxed">
                  We provide honest, data-driven evaluations to position athletes at the right level. We leverage our network to ensure your game is seen by the coaches who need your skillset. No false promises, just tangible opportunities.
                </p>
              </div>
              <div className="mt-8 relative z-10">
                <Link className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-primary-about transition-colors uppercase tracking-wide border-b border-primary-about/50 pb-1 hover:border-primary-about" href="#">
                  View Placement History
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </Link>
              </div>
            </div>
            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-white p-8 md:p-12">
              <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                <span className="material-symbols-outlined text-9xl text-black">monetization_on</span>
              </div>
              <div className="flex flex-col gap-6 relative z-10">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-background-dark-about text-white">
                  <span className="material-symbols-outlined">gavel</span>
                </div>
                <h3 className="text-2xl font-bold text-background-dark-about">NIL Education</h3>
                <p className="text-slate-600 leading-relaxed font-medium">
                  The landscape has changed. We equip our athletes and families with the financial and legal literacy needed to navigate Name, Image, and Likeness opportunities without jeopardizing eligibility or focus.
                </p>
              </div>
              <div className="mt-8 relative z-10">
                <Link className="inline-flex items-center gap-2 text-sm font-bold text-background-dark-about hover:text-primary-about transition-colors uppercase tracking-wide border-b border-background-dark-about/20 pb-1 hover:border-primary-about" href="/nil">
                  Learn More
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0a0a16] border-t border-border-dark-about px-6 py-12 lg:px-40 text-text-ash-about">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="flex flex-col gap-4 max-w-xs">
            <div className="flex items-center gap-2 text-white">
              <span className="material-symbols-outlined text-2xl text-primary-about">school</span>
              <span className="text-lg font-bold tracking-tight uppercase">Scholars Elite</span>
            </div>
            <p className="text-sm leading-relaxed">
              Redefining elite girls&apos; basketball development through systematic preparation and professional standards.
            </p>
            <div className="flex gap-4 mt-2">
              <Link className="text-text-ash-about hover:text-white transition-colors" href="#"><span className="sr-only">Twitter</span><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path></svg></Link>
              <Link className="text-text-ash-about hover:text-white transition-colors" href="#"><span className="sr-only">Instagram</span><svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 014.14 3.36c.636-.247 1.363-.416 2.427-.465C7.673 2.013 8.044 2 10.5 2h1.815zm-5.26 2.126c-.722.033-1.11.163-1.362.261-.326.128-.56.28-.802.522-.243.242-.395.476-.522.802-.099.252-.228.64-.261 1.362-.034.774-.04 1.026-.04 3.996 0 2.97.006 3.222.04 3.996.033.722.163 1.11.261 1.362.128.326.28.56.522.802.242.243.476.395.802.522.252.099.64.228 1.362.261.774.034 1.026.04 3.996.04 2.97 0 3.222-.006 3.996-.04.722-.033 1.11-.163 1.362-.261.326-.128.56-.28.802-.522.243-.242.395-.476.522-.802.099-.252.228-.64.261-1.362.034-.774.04-1.026.04-3.996 0-2.97-.006-3.222-.04-3.996-.033-.722-.163-1.11-.261-1.362-.128-.326-.28-.56-.522-.802-.242-.243-.476-.395-.802-.522-.252-.099-.64-.228-1.362-.261-.774-.034-1.026-.04-3.996-.04-2.97 0-3.222.006-3.996.04zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd"></path></svg></Link>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 w-full md:w-auto">
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-bold uppercase tracking-wide">Program</h4>
              <Link className="text-sm hover:text-primary-about transition-colors" href="#">Philosophy</Link>
              <Link className="text-sm hover:text-primary-about transition-colors" href="#">Training</Link>
              <Link className="text-sm hover:text-primary-about transition-colors" href="#">Camps</Link>
              <Link className="text-sm hover:text-primary-about transition-colors" href="#">Success Stories</Link>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-bold uppercase tracking-wide">Team</h4>
              <Link className="text-sm hover:text-primary-about transition-colors" href="#">Leadership</Link>
              <Link className="text-sm hover:text-primary-about transition-colors" href="#">Coaches</Link>
              <Link className="text-sm hover:text-primary-about transition-colors" href="#">Alumni</Link>
              <Link className="text-sm hover:text-primary-about transition-colors" href="#">Careers</Link>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-bold uppercase tracking-wide">Legal</h4>
              <Link className="text-sm hover:text-primary-about transition-colors" href="#">Privacy</Link>
              <Link className="text-sm hover:text-primary-about transition-colors" href="#">Terms</Link>
              <Link className="text-sm hover:text-primary-about transition-colors" href="/nil">NIL Policy</Link>
              <Link className="text-sm hover:text-primary-about transition-colors" href="/#contact">Contact</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-border-dark-about mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <span>© 2023 Scholars Elite Girls. All rights reserved.</span>
          <span className="opacity-50">Designed for Operators.</span>
        </div>
      </footer>
    </div>
  );
}
