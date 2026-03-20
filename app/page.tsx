import EarthStats from "./components/EarthStats";
import NodeGraph from "./components/NodeGraph";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Nav */}
      <nav className="border-b border-sky-900/40 backdrop-blur-sm sticky top-0 z-50 bg-[#050d1a]/80">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-xl font-bold tracking-widest text-sky-300 font-mono">IO</span>
          <span className="text-xs text-sky-500 font-mono hidden sm:block">
            Internet Order People Information Connector
          </span>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden py-24 px-6">
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="w-[600px] h-[600px] rounded-full bg-sky-900/20 blur-3xl" />
          </div>

          <div className="relative max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-700/40 bg-sky-900/20 px-4 py-1.5 text-xs text-sky-400 font-mono mb-8">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
              Logical Digital Reality on Planet Earth
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
              <span className="text-white">IO</span>
              <span className="text-sky-500"> — </span>
              <span className="bg-gradient-to-r from-sky-400 to-teal-400 bg-clip-text text-transparent">
                Logical Digital Reality
              </span>
              <br />
              <span className="text-sky-200 text-4xl sm:text-5xl">on Planet Earth</span>
            </h1>

            <p className="text-lg sm:text-xl text-sky-300/80 max-w-2xl mx-auto leading-relaxed">
              Connecting people, data, and ideas across the digital fabric of our world —
              ordering the flow of information that defines modern civilisation.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#earth-data"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold px-7 py-3 transition-colors"
              >
                Explore Earth Data
              </a>
              <a
                href="#digital-reality"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-sky-600/50 hover:border-sky-400 text-sky-300 hover:text-sky-200 font-semibold px-7 py-3 transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>
        </section>

        {/* Earth Data */}
        <section id="earth-data" className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">🌍 Earth Data</h2>
              <p className="text-sky-400/80 max-w-xl mx-auto">
                Real-time pulse of our planet — the raw numbers that define humanity&apos;s digital footprint.
              </p>
            </div>
            <EarthStats />
          </div>
        </section>

        {/* Logical Connections */}
        <section id="logical-connections" className="py-20 px-6 bg-sky-950/20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">🔗 Logical Connections</h2>
              <p className="text-sky-400/80 max-w-xl mx-auto">
                A living map of how IO weaves together the pillars of digital civilisation —
                every node a concept, every edge a living information flow.
              </p>
            </div>

            <div className="rounded-2xl border border-sky-800/40 bg-sky-950/30 p-8 max-w-2xl mx-auto">
              <NodeGraph />
              <p className="text-center text-xs text-sky-600 mt-4 font-mono">
                Animated edges represent real-time information flow
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {[
                {
                  title: "Internet",
                  desc: "The backbone — a global mesh of 1.1 billion websites serving over 5 billion users daily.",
                  icon: "🌐",
                },
                {
                  title: "Order",
                  desc: "Structure imposed on chaos — protocols, standards, and agreements that let systems speak to each other.",
                  icon: "⚙️",
                },
                {
                  title: "People",
                  desc: "8.1 billion unique human nodes, each generating, consuming, and reshaping information every second.",
                  icon: "👥",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-sky-800/30 bg-sky-950/40 p-6"
                >
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="text-lg font-bold text-sky-200 mb-2">{item.title}</h3>
                  <p className="text-sm text-sky-400/70 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Digital Reality */}
        <section id="digital-reality" className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">💡 Digital Reality</h2>
              <p className="text-sky-400/80 max-w-xl mx-auto">
                Where logical systems meet physical existence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="rounded-2xl border border-teal-700/30 bg-teal-950/20 p-8">
                <h3 className="text-xl font-bold text-teal-300 mb-4">What is IO?</h3>
                <p className="text-sky-300/80 leading-relaxed mb-4">
                  <strong className="text-white">IO</strong> — Internet Order People Information
                  Connector — is the logical framework that describes how digital infrastructure
                  binds humanity together.
                </p>
                <p className="text-sky-300/80 leading-relaxed">
                  Every search query, social post, financial transaction, and scientific dataset
                  flows through this invisible architecture, creating a living, breathing digital
                  twin of planet Earth.
                </p>
              </div>

              <div className="rounded-2xl border border-sky-700/30 bg-sky-950/20 p-8">
                <h3 className="text-xl font-bold text-sky-300 mb-4">The Four Pillars</h3>
                <ul className="space-y-3">
                  {[
                    { label: "Internet",     desc: "The physical + logical substrate" },
                    { label: "Order",        desc: "Protocols that govern data flow" },
                    { label: "People",       desc: "Human intent driving the system" },
                    { label: "Information",  desc: "The payload — knowledge in motion" },
                  ].map((pillar) => (
                    <li key={pillar.label} className="flex items-start gap-3">
                      <span className="mt-1.5 inline-block w-2 h-2 rounded-full bg-sky-400 flex-shrink-0" />
                      <span>
                        <strong className="text-white">{pillar.label}</strong>
                        <span className="text-sky-400/70 ml-2 text-sm">— {pillar.desc}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12 rounded-2xl border border-sky-500/20 bg-gradient-to-br from-sky-900/20 to-teal-900/20 p-10 text-center animate-glow">
              <blockquote className="text-xl sm:text-2xl font-light text-sky-200 italic leading-relaxed">
                &ldquo;In the logical digital reality of the 21st century, every human being is
                both a receiver and a transmitter — a node in the greatest network ever built.&rdquo;
              </blockquote>
              <p className="mt-4 text-sky-500 text-sm font-mono">— IO Manifesto</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-sky-900/40 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sky-300 font-bold font-mono text-lg tracking-widest">IO</p>
            <p className="text-xs text-sky-600 font-mono mt-1">
              Internet Order People Information Connector
            </p>
          </div>
          <p className="text-xs text-sky-700 font-mono text-center sm:text-right">
            Logical Digital Reality on Planet Earth
            <br />© {new Date().getFullYear()} IO Project
          </p>
        </div>
      </footer>
    </div>
  );
}
