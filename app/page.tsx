export default function NyxHexenWebsite() {
  const services = [
    {
      title: 'Digital Setup Support',
      text: 'Professional help with account setup flows, onboarding steps, and platform readiness for individuals and online businesses.',
    },
    {
      title: 'Profile Optimization',
      text: 'Improve presentation, trust, and professionalism across your digital presence with cleaner profiles and stronger setup guidance.',
    },
    {
      title: 'Subscription Guidance',
      text: 'Get help understanding digital tools, service options, and premium platform workflows so you can choose what fits your needs.',
    },
    {
      title: 'Client Support',
      text: 'Fast responses, clear communication, and reliable assistance for customers who need digital help without confusion.',
    },
  ];

  const steps = [
    'Tell us what digital help you need',
    'We recommend the best service path',
    'You get fast support and clear updates',
  ];

  const faqs = [
    {
      q: 'What kind of services do you provide?',
      a: 'We focus on digital support, onboarding help, profile setup guidance, subscription assistance, and general online service consulting.',
    },
    {
      q: 'How fast do you respond?',
      a: 'Response times can be customized, but this template is designed to highlight quick and professional client communication.',
    },
    {
      q: 'Can this website be customized?',
      a: 'Yes. Brand name, colors, text, contact buttons, service cards, and sections can all be edited to match your business.',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-50 border-b border-orange-500/20 bg-black/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-orange-500/40 bg-orange-500/10 shadow-[0_0_30px_rgba(249,115,22,0.15)]">
              <span className="text-lg font-black tracking-widest text-orange-400">
                N
              </span>
            </div>
            <div>
              <p className="text-lg font-black tracking-[0.2em] text-white">
                NYX.HEXEN
              </p>
              <p className="text-[11px] uppercase tracking-[0.35em] text-orange-300/80">
                HEXEN Services
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
            <a href="#services" className="transition hover:text-orange-400">
              Services
            </a>
            <a href="#how" className="transition hover:text-orange-400">
              How It Works
            </a>
            <a href="#about" className="transition hover:text-orange-400">
              About
            </a>
            <a href="#faq" className="transition hover:text-orange-400">
              FAQ
            </a>
          </nav>

          <a
            href="https://www.instagram.com/nyx.hexen/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-orange-500/50 bg-orange-500 px-4 py-2 text-sm font-semibold text-black shadow-[0_0_25px_rgba(249,115,22,0.35)] transition hover:scale-[1.02]"
          >
            Contact
          </a>
        </div>
      </header>

      <main>
        <section id="home" className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(249,115,22,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,115,0,0.18),transparent_28%)]" />

          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
            <div className="relative z-10">
              <div className="inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-orange-300">
                Premium Digital Support
              </div>

              <h1 className="mt-6 max-w-2xl text-5xl font-black leading-tight tracking-tight sm:text-6xl">
                FUTURISTIC DIGITAL
                <span className="block text-orange-400">
                  SERVICES FOR MODERN CLIENTS
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-zinc-300 sm:text-lg">
                Nyx.Hexen helps clients with digital setup support, profile
                optimization, subscription guidance, and premium online
                assistance through a sleek, trustworthy, high-conversion brand
                experience.
              </p>

              <div className="mt-6 rounded-2xl border border-zinc-800 bg-black/60 px-5 py-4">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-orange-400">
                  Business Email
                </p>
                <a
                  href="mailto:shaadalt21@gmail.com"
                  className="mt-2 block text-base font-semibold text-white transition hover:text-orange-300"
                >
                  shaadalt21@gmail.com
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="https://www.instagram.com/nyx.hexen/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl bg-orange-500 px-6 py-3 text-sm font-bold uppercase tracking-[0.2em] text-black shadow-[0_0_35px_rgba(249,115,22,0.4)] transition hover:scale-[1.02]"
                >
                  DM To Order
                </a>
                <a
                  href="#services"
                  className="rounded-2xl border border-zinc-700 bg-zinc-900/80 px-6 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white transition hover:border-orange-400 hover:text-orange-300"
                >
                  Explore Services
                </a>
              </div>

              <div className="mt-12 grid max-w-xl gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-zinc-800 bg-zinc-950/70 p-5 shadow-xl">
                  <p className="text-2xl font-black text-orange-400">Fast</p>
                  <p className="mt-2 text-sm text-zinc-400">
                    Quick responses and streamlined support
                  </p>
                </div>

                <div className="rounded-3xl border border-zinc-800 bg-zinc-950/70 p-5 shadow-xl">
                  <p className="text-2xl font-black text-orange-400">Clean</p>
                  <p className="mt-2 text-sm text-zinc-400">
                    Professional branding that builds trust
                  </p>
                </div>

                <div className="rounded-3xl border border-zinc-800 bg-zinc-950/70 p-5 shadow-xl">
                  <p className="text-2xl font-black text-orange-400">
                    Premium
                  </p>
                  <p className="mt-2 text-sm text-zinc-400">
                    Designed for a modern digital audience
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10">
              <div className="rounded-[2rem] border border-orange-500/20 bg-gradient-to-br from-zinc-950 via-zinc-900 to-black p-6 shadow-[0_0_80px_rgba(249,115,22,0.12)]">
                <div className="rounded-[1.5rem] border border-zinc-800 bg-black p-6">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                        Brand Dashboard
                      </p>
                      <p className="mt-2 text-xl font-bold text-white">
                        NYX.HEXEN
                      </p>
                    </div>

                    <div className="rounded-full border border-orange-500/40 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-300">
                      Active
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4">
                    <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-5">
                      <p className="text-sm text-zinc-500">Core Focus</p>
                      <p className="mt-2 text-lg font-semibold text-white">
                        Digital setup, support, and online solutions
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-5">
                        <p className="text-sm text-zinc-500">
                          Client Experience
                        </p>
                        <p className="mt-2 text-base font-semibold text-orange-300">
                          Smooth onboarding
                        </p>
                      </div>

                      <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-5">
                        <p className="text-sm text-zinc-500">Brand Style</p>
                        <p className="mt-2 text-base font-semibold text-orange-300">
                          Dark + futuristic
                        </p>
                      </div>
                    </div>

                    <div className="rounded-3xl border border-orange-500/30 bg-orange-500/10 p-5">
                      <p className="text-sm text-orange-200/80">
                        Ready for customization
                      </p>
                      <p className="mt-2 text-sm leading-7 text-orange-100/90">
                        Add Telegram, WhatsApp, Instagram, custom forms, pricing
                        cards, testimonials, or a booking section to match your
                        exact business flow.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">
              Services
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-white">
              What Nyx.Hexen offers
            </h2>
            <p className="mt-4 text-zinc-400 leading-8">
              This section is built to present your business as premium, modern,
              and easy to trust.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="group rounded-[2rem] border border-zinc-800 bg-zinc-950 p-6 transition duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-[0_0_35px_rgba(249,115,22,0.12)]"
              >
                <div className="mb-5 h-1.5 w-14 rounded-full bg-orange-500" />
                <h3 className="text-xl font-bold text-white">
                  {service.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-zinc-400">
                  {service.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className="border-y border-zinc-900 bg-zinc-950/60 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">
                How It Works
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-white">
                Simple process, premium feel
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {steps.map((step, index) => (
                <div
                  key={step}
                  className="rounded-[2rem] border border-zinc-800 bg-black p-6 shadow-xl"
                >
                  <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-400">
                    Step 0{index + 1}
                  </p>
                  <p className="mt-4 text-lg font-semibold text-white">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="about"
          className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-start"
        >
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">
              About
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-white">
              Built for a strong online presence
            </h2>
            <p className="mt-5 text-zinc-400 leading-8">
              Nyx.Hexen is positioned as a futuristic digital brand focused on
              helping customers navigate online services with clarity, speed,
              and a premium feel. This website is designed to create a bold
              first impression while keeping the user journey simple and
              conversion-focused.
            </p>
          </div>

          <div className="rounded-[2rem] border border-orange-500/20 bg-gradient-to-br from-orange-500/10 to-transparent p-8 shadow-[0_0_50px_rgba(249,115,22,0.08)]">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-orange-300">
              Why choose us
            </p>
            <div className="mt-6 grid gap-4">
              {[
                'Modern dark-tech branding',
                'Easy navigation and clear sections',
                'Built to feel premium and responsive',
                'Ready for social links and direct contact buttons',
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-zinc-800 bg-black/70 px-5 py-4 text-sm text-zinc-300"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-5xl px-6 py-20">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">
              FAQ
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-white">
              Questions clients may ask
            </h2>
          </div>

          <div className="mt-12 space-y-5">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="rounded-[2rem] border border-zinc-800 bg-zinc-950 p-6"
              >
                <h3 className="text-lg font-bold text-white">{item.q}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="px-6 pb-24">
          <div className="mx-auto max-w-5xl rounded-[2rem] border border-orange-500/20 bg-gradient-to-br from-zinc-950 via-black to-zinc-950 p-8 shadow-[0_0_80px_rgba(249,115,22,0.08)] sm:p-10">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">
                Contact
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-white">
                Let’s build your digital presence
              </h2>
              <p className="mt-4 text-zinc-400 leading-8">
                Reach out through Instagram for the fastest response, or contact
                us by email for business inquiries.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#"
                className="rounded-2xl bg-orange-500 px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-black transition hover:scale-[1.02]"
              >
                WhatsApp
              </a>
              <a
                href="https://www.instagram.com/nyx.hexen/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-zinc-700 bg-zinc-900 px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:border-orange-400 hover:text-orange-300"
              >
                Instagram DM
              </a>
              <a
                href="#"
                className="rounded-2xl border border-zinc-700 bg-zinc-900 px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:border-orange-400 hover:text-orange-300"
              >
                Telegram
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}