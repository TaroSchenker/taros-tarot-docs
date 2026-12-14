import Link from 'next/link';

const cards = [
  {
    badge: 'REST API',
    title: 'Keyless Daily Draw & Card Lookup',
    description:
      'Deterministic UTC daily draws, random draws, and full 78-card Rider-Waite-Smith lookups over CORS-enabled JSON with zero signup.',
    href: '/docs/api/daily-card',
  },
  {
    badge: 'MCP Server',
    title: 'Streamable HTTP Model Context Protocol',
    description:
      'Connect Claude, Cursor, or any MCP client to draw cards, inspect upright and reversed keywords, and list spread layouts.',
    href: '/docs/mcp',
  },
  {
    badge: 'Open Dataset',
    title: 'CC-BY 4.0 78-Card Dataset',
    description:
      'Clean CSV, JSON, and Draft 2020-12 JSON Schema archived with a permanent Zenodo DOI for research, apps, and creative coding.',
    href: '/docs/dataset',
  },
  {
    badge: 'Embeds',
    title: 'Zero-Build Iframe Daily Widget',
    description:
      'Drop a single-card or three-card daily tarot draw into any page with light/dark themes and custom hex accents.',
    href: '/docs/embed',
  },
  {
    badge: 'SDKs & Plugins',
    title: 'Python, Ruby, Django, JS & CMS',
    description:
      'Zero-dependency libraries and native plugins for Python, Ruby, Django, Nuxt, p5.js, Processing, WordPress, Joomla, Craft CMS, and VS Code.',
    href: '/docs/libraries/python',
  },
  {
    badge: '3D Printing',
    title: 'TarotBox.scad OpenSCAD Library',
    description:
      'Parametric 3D-printable tarot deck boxes, daily card stands, 3-card spread rails, and Arcana dividers for RWS, Marseille, Mini, and Oracle decks.',
    href: '/docs/libraries/tarot-box',
  },
];

export default function HomePage() {
  return (
    <main className="flex-1">
      <section className="relative overflow-hidden border-b border-fd-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(60% 50% at 50% 0%, rgba(201, 165, 92, 0.22), transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-5xl px-6 py-20 sm:py-24 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-card px-3.5 py-1 text-xs font-medium text-fd-muted-foreground mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span>Public API v1 · MCP Streamable HTTP · CC-BY 4.0 Dataset</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-fd-foreground mb-5">
            Build with Taro&apos;s Tarot
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg text-fd-muted-foreground leading-relaxed mb-9">
            Keyless JSON endpoints for the 78-card Rider-Waite-Smith deck, a live
            Model Context Protocol server, open-licensed datasets, and zero-dependency
            SDKs across Python, Ruby, Django, JavaScript, and OpenSCAD.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            <Link
              href="/docs"
              className="inline-flex items-center justify-center rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-semibold text-fd-primary-foreground shadow-sm transition hover:opacity-90"
            >
              Read the Docs
            </Link>
            <Link
              href="/docs/api/daily-card"
              className="inline-flex items-center justify-center rounded-lg border border-fd-border bg-fd-card px-5 py-2.5 text-sm font-medium text-fd-foreground transition hover:bg-fd-accent"
            >
              REST API Reference
            </Link>
            <a
              href="https://tarostarot.com"
              className="inline-flex items-center justify-center rounded-lg border border-fd-border px-5 py-2.5 text-sm font-medium text-fd-muted-foreground transition hover:text-fd-foreground hover:bg-fd-accent"
            >
              tarostarot.com &rarr;
            </a>
          </div>

          <div className="mx-auto max-w-2xl rounded-xl border border-fd-border bg-fd-card text-left shadow-sm overflow-hidden">
            <div className="flex items-center justify-between border-b border-fd-border px-4 py-2 text-xs text-fd-muted-foreground">
              <span className="font-mono">GET https://tarostarot.com/api/v1/daily-card</span>
              <span>No API key required</span>
            </div>
            <pre className="overflow-x-auto p-4 text-xs sm:text-sm font-mono leading-relaxed text-fd-foreground">
{`curl -s https://tarostarot.com/api/v1/daily-card | jq '{name, orientation, meaning, url}'
# {
#   "name": "Queen of Wands",
#   "orientation": "upright",
#   "meaning": "Confident leadership, charismatic personality...",
#   "url": "https://tarostarot.com/tarot-cards/queen-of-wands"
# }`}
            </pre>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group flex flex-col rounded-xl border border-fd-border bg-fd-card p-6 transition hover:border-fd-primary/60"
            >
              <span className="mb-3 inline-flex w-fit rounded-md border border-fd-border bg-fd-secondary px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider text-fd-primary">
                {card.badge}
              </span>
              <h2 className="mb-2 text-base font-semibold text-fd-foreground group-hover:text-fd-primary transition">
                {card.title}
              </h2>
              <p className="text-sm text-fd-muted-foreground leading-relaxed">
                {card.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-fd-border">
        <div className="mx-auto flex max-w-5xl flex-col sm:flex-row items-center justify-between gap-4 px-6 py-8 text-xs text-fd-muted-foreground">
          <p>
            Published by{' '}
            <a
              href="https://tarostarot.com"
              className="font-medium text-fd-foreground hover:underline"
            >
              Taro&apos;s Tarot
            </a>{' '}
            (Known by One). Built with Fumadocs.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="https://tarostarot.com/daily" className="hover:text-fd-foreground">
              Daily Card
            </a>
            <a href="https://tarostarot.com/reading" className="hover:text-fd-foreground">
              Free Reading
            </a>
            <a href="https://tarostarot.com/developers" className="hover:text-fd-foreground">
              Developer Overview
            </a>
            <a href="https://tarostarot.com/contact" className="hover:text-fd-foreground">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
