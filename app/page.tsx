import { ArrowDown, Clock, Flame, Users } from "lucide-react";
import InquiryForm from "@/components/InquiryForm";

const HIGHLIGHTS = [
  {
    icon: Flame,
    title: "Slow-smoked meats",
    text: "Brisket, ribs and pulled pork smoked low and slow over real hardwood.",
  },
  {
    icon: Users,
    title: "Events of any size",
    text: "From backyard birthdays to full wedding receptions, we scale to fit.",
  },
  {
    icon: Clock,
    title: "Fast response",
    text: "Send your details and hear back from us within 24 hours.",
  },
];

export default function Home() {
  return (
    <>
      <header className="bg-coal text-cream">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <a href="#" className="flex flex-col leading-tight">
            <span className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
              Soul Style <span className="text-ember">Barbecue</span>
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-cream/60">
              Southern BBQ Catering
            </span>
          </a>
          <a
            href="#inquiry"
            className="hidden rounded-full border border-cream/20 px-4 py-2 text-sm font-medium transition-colors hover:border-ember hover:text-ember sm:inline-block"
          >
            Get a quote
          </a>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden bg-coal text-cream">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_at_bottom,rgba(200,71,29,0.28),transparent_65%)]"
          />
          <div className="relative mx-auto max-w-4xl px-5 pb-24 pt-16 text-center sm:px-8 sm:pb-32 sm:pt-24">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-cream/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-ember ring-1 ring-cream/10">
              <Flame className="h-3.5 w-3.5" aria-hidden />
              Now booking events
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Let Us Cater Your Next Event
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-cream/75 sm:text-lg">
              Real Southern barbecue, smoked fresh and served with soul, for
              gatherings big and small.
            </p>
            <a
              href="#inquiry"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-ember px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-ember/30 transition-colors hover:bg-ember-dark"
            >
              Request a Quote
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </section>

        <section className="relative mx-auto -mt-12 max-w-6xl px-5 sm:px-8">
          <ul className="grid gap-4 sm:grid-cols-3">
            {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="rounded-2xl bg-white p-6 shadow-lg shadow-charcoal/5 ring-1 ring-charcoal/5"
              >
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ember/10 text-ember">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h2 className="font-display text-lg font-semibold">{title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="inquiry"
          className="mx-auto max-w-2xl scroll-mt-6 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mb-8 text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Tell Us About Your Event
            </h2>
            <p className="mt-3 text-charcoal/70">
              Fill out the form below and we&apos;ll put together a catering
              quote for you.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-xl shadow-charcoal/10 ring-1 ring-charcoal/5 sm:p-10">
            <InquiryForm />
          </div>
        </section>
      </main>

      <footer className="bg-coal text-cream/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-8 text-sm sm:flex-row sm:px-8">
          <span className="font-display text-base font-semibold text-cream">
            Soul Style Barbecue
          </span>
          <span>© 2026</span>
        </div>
      </footer>
    </>
  );
}
