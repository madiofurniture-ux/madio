import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AUDIENCES, JOURNEY, SUSTAINABILITY_PILLARS } from "../data/story";

// Shared, people-first sections used on the home, About, Visit and
// Sustainability pages. Copy lives in src/data/story.ts.

const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="text-[11px] tracking-[0.3em] uppercase font-sans font-medium mb-5 text-brand-gold flex items-center gap-3">
    <span aria-hidden="true" className="inline-block w-8 h-px bg-brand-gold" />
    {children}
  </span>
);

/** "We help you finish a space, not just fill it." */
export const WelcomeSection: React.FC<{ className?: string; aboutLink?: boolean }> = ({
  className = "bg-white",
  aboutLink = true,
}) => (
  <section className={`${className} py-20 lg:py-28 px-6 lg:px-10`}>
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
      <div className="lg:col-span-5">
        <Eyebrow>Welcome to MADIO</Eyebrow>
        <h2 className="text-3xl md:text-5xl font-serif font-light text-[#121212] leading-[1.12]">
          We help you finish a space, <span className="italic text-[#C5A059]">not just fill it.</span>
        </h2>
      </div>
      <div className="lg:col-span-7 space-y-6 text-base md:text-lg text-[#3A3A3A] font-light leading-relaxed">
        <p>
          A home or a workplace is a thousand decisions: the chair, the wall, the window, and the light that falls
          between them. MADIO brings those decisions into one place, so architects, designers and the families and
          businesses they build for can make them together, with one team that sees the whole picture.
        </p>
        <p>
          Come to our Experience Center in Kondapur and you will find furniture, wall and floor finishes, and door and
          window systems side by side. Bring a floor plan, a few site photos or just an idea. We will listen first, then
          show you what works.
        </p>
        <div className="flex flex-wrap gap-x-8 gap-y-3 pt-2">
          <Link
            to="/visit"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-sans font-medium text-[#121212] hover:text-[#C5A059]"
          >
            Plan a visit <ArrowRight size={12} />
          </Link>
          {aboutLink ? (
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-sans font-medium text-[#121212] hover:text-[#C5A059]"
            >
              About MADIO <ArrowRight size={12} />
            </Link>
          ) : (
            <Link
              to="/architects"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-sans font-medium text-[#121212] hover:text-[#C5A059]"
            >
              For architects &amp; designers <ArrowRight size={12} />
            </Link>
          )}
        </div>
      </div>
    </div>
  </section>
);

/** Four audiences and what each can expect. */
export const WhoWeWorkWith: React.FC<{ className?: string }> = ({ className = "bg-[#F4F1EA]" }) => (
  <section className={`${className} py-20 lg:py-28 px-6 lg:px-10`}>
    <div className="max-w-7xl mx-auto">
      <Eyebrow>Who we work with</Eyebrow>
      <h2 className="text-4xl md:text-5xl font-serif font-light text-[#121212] leading-[1.1] max-w-2xl">
        Different people, <span className="italic text-[#C5A059]">one conversation.</span>
      </h2>
      <p className="mt-4 max-w-2xl text-sm md:text-base text-[#6B6B6B] font-light leading-relaxed">
        Every project brings its own people to the table. Here is what each of them can expect from us.
      </p>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-px bg-black/10 border border-black/10">
        {AUDIENCES.map((a) => (
          <article key={a.who} className="bg-white p-8 md:p-10 flex flex-col reveal-on-scroll">
            <span className="text-[10px] uppercase tracking-[0.25em] font-sans text-[#6B6B6B]">{a.who}</span>
            <h3 className="mt-3 font-serif text-2xl md:text-3xl font-light text-[#121212]">{a.promise}</h3>
            <p className="mt-4 text-sm text-[#6B6B6B] font-light leading-relaxed flex-grow">{a.text}</p>
            {a.link && (
              <Link
                to={a.link.to}
                className="mt-6 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-[#C5A059] hover:text-[#121212]"
              >
                {a.link.label} <ArrowUpRight size={12} />
              </Link>
            )}
          </article>
        ))}
      </div>
    </div>
  </section>
);

/** From first visit to handover, in five steps. */
export const ProjectJourney: React.FC<{ className?: string; title?: React.ReactNode; intro?: string }> = ({
  className = "bg-white border-y border-[#EBE8E2]",
  title = (
    <>
      From first visit to the day <span className="italic text-[#C5A059]">you move in.</span>
    </>
  ),
  intro = "Behind every MADIO project is a small team you get to know: a design consultant at the Experience Center, MAP's own applicators, specialist-trained installation teams, and someone to call long after handover.",
}) => (
  <section className={`${className} py-20 lg:py-28 px-6 lg:px-10`}>
    <div className="max-w-7xl mx-auto">
      <Eyebrow>Working with us</Eyebrow>
      <h2 className="text-4xl md:text-5xl font-serif font-light text-[#121212] leading-[1.1] max-w-3xl">{title}</h2>
      <p className="mt-4 max-w-2xl text-sm md:text-base text-[#6B6B6B] font-light leading-relaxed">{intro}</p>
      <ol className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-black/10 border border-black/10">
        {JOURNEY.map((s, i) => (
          <li key={s.title} className="bg-[#F4F1EA] p-7">
            <span className="font-serif text-3xl font-light text-[#C5A059] block mb-4">{i + 1}</span>
            <h3 className="text-lg font-serif font-light text-[#121212] mb-2">{s.title}</h3>
            <p className="text-[13px] text-[#6B6B6B] font-light leading-relaxed">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

/** Short sustainability band linking to the full page. */
export const SustainabilityTeaser: React.FC = () => (
  <section className="bg-[#121212] text-[#F4F1EA] py-20 lg:py-28 px-6 lg:px-10">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
      <div className="lg:col-span-6">
        <Eyebrow>Our sustainability vision</Eyebrow>
        <h2 className="text-4xl md:text-5xl font-serif font-light leading-[1.1]">
          Built to last is where <span className="italic text-[#C5A059]">responsible building begins.</span>
        </h2>
        <p className="mt-5 text-sm md:text-base text-[#F4F1EA]/80 font-light leading-relaxed max-w-xl">
          The most sustainable product is the one nobody has to replace. That is why we choose systems, finishes and
          furniture to stay in service for decades, and keep a team on hand to keep them working.
        </p>
      </div>
      <div className="lg:col-span-6">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#F4F1EA]/15 border border-[#F4F1EA]/15">
          {SUSTAINABILITY_PILLARS.slice(0, 4).map((p) => (
            <li key={p.title} className="bg-[#121212] p-6">
              <h3 className="font-serif text-lg font-light text-[#C5A059]">{p.title}</h3>
            </li>
          ))}
        </ul>
        <Link
          to="/sustainability"
          className="mt-6 inline-flex items-center gap-2 bg-[#C5A059] text-[#121212] px-7 py-4 text-[11px] uppercase tracking-[0.2em] font-sans font-medium hover:bg-white transition-colors duration-300"
        >
          Read our vision <ArrowRight size={12} />
        </Link>
      </div>
    </div>
  </section>
);
