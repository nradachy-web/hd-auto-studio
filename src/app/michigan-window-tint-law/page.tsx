import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowRight, ExternalLink, Scale } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { Section, SectionHead, Prose } from "@/components/ui/Section";
import { LawTable } from "@/components/sections/LawPanel";
import FAQ from "@/components/sections/FAQ";
import CTABand from "@/components/sections/CTABand";
import RuleLabel from "@/components/ui/RuleLabel";
import { BRAND, SEO, TINT_LAW } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Michigan Window Tint Law (MCL 257.709), Explained by a Tint Shop",
  description: SEO.tintLaw.description,
  alternates: { canonical: "/michigan-window-tint-law/" },
};

const FAQ_LAW = [
  {
    q: "Is 20% tint legal in Michigan?",
    a: "On the rear side windows and rear windshield, yes — and so is 5%. Michigan sets no visible light transmission limit anywhere behind the driver. On the front side windows, 20% is not legal, but neither is 70%: the law restricts film by position on the front glass, not by darkness.",
  },
  {
    q: "What is the legal tint limit in Michigan?",
    a: "There isn't a darkness limit. MCL 257.709 never states a VLT percentage. It prohibits film on the windshield and front side windows except a strip along the top edge no more than 4 inches down, and it allows any darkness on the rear window and side windows behind the driver.",
  },
  {
    q: "Where does the 35% number come from?",
    a: "It's a reflectance ceiling, not a darkness rule, and it only applies to the rear window and side windows behind the driver: film creating 35% or more total solar reflectance is prohibited, silver and gold reflective films named specifically. Aggregator sites have repeated it as a front-window VLT minimum for years. Michigan State Police state plainly that Michigan \"does not have a specification for the darkness of the window application.\"",
  },
  {
    q: "How much is a tint ticket in Michigan?",
    a: "Illegal tint is a civil infraction, not a crime. The maximum civil fine is $100, court costs are capped at $100, and there's a mandatory $40 justice system assessment — about $240 at the very top end, and district courts usually post considerably less. Commercial vehicles have a $250 fine ceiling.",
  },
  {
    q: "Does a tint ticket put points on your license?",
    a: "No. The Michigan Court of Appeals settled this in People v Pitts (1997), and the Michigan Traffic Benchbook lists tinted windows among the equipment violations for which no points may be assessed.",
  },
  {
    q: "How do I get a medical exemption for window tint in Michigan?",
    a: "You get a letter signed by a physician or optometrist stating that a special window treatment is a medical necessity for light sensitivity or photosensitivity, and you keep it in the vehicle. There is no state form, no application fee, no permit, and no sticker. Anyone selling you a Michigan \"tint exemption permit\" is selling you nothing.",
  },
  {
    q: "Can police pull you over just for tint in Michigan?",
    a: "Yes. MCL 257.683(2) lets an officer stop and inspect a vehicle on reasonable grounds and issue a citation on the spot for an equipment violation. Some departments run periodic tint enforcement campaigns.",
  },
  {
    q: "Is factory privacy glass legal, and can I add film over it?",
    a: "Both are fine on the rear. The statute expressly allows non-reflective smoked or tinted glass on the rear window and side windows behind the driver, and since Michigan has no rear darkness limit, adding film on top of privacy glass isn't a violation either.",
  },
  {
    q: "Does Michigan's tint law apply to my out-of-state car?",
    a: "No. MCL 257.709 does not apply to a vehicle registered in another state, territory, country, or province. That vehicle still has to satisfy its home jurisdiction's law, and registering a Michigan car elsewhere to dodge the rule isn't a strategy we'd recommend to anyone.",
  },
  {
    q: "Has Michigan's tint law changed recently?",
    a: "No. MCL 257.709 was last amended by 2010 PA 258, effective December 14, 2010. We searched the complete 2023–2024 and 2025–2026 legislative session listings — 6,865 bills — and found nothing proposing to change it.",
  },
];

export default function TintLawPage() {
  return (
    <>
      <Breadcrumbs
        trail={[
          { label: "Window Tinting", href: "/window-tinting/" },
          { label: "Michigan Tint Law", href: "/michigan-window-tint-law/" },
        ]}
      />

      <PageHero
        eyebrow={`${TINT_LAW.statute} · verified ${TINT_LAW.verifiedOn}`}
        title={
          <>
            Michigan window tint law:
            <br />
            what&apos;s actually legal
          </>
        }
        sub="Most articles on this subject publish a 35% front-window limit that does not exist in Michigan law. Here is what the statute actually says, from a shop that installs to it every week."
        photo="tint-durango-black"
        ctaLabel="Get a legal quote"
        compact
      />

      {/* the direct answer, written to stand alone */}
      <Section>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <RuleLabel>The short answer</RuleLabel>
            <h2 className="display-md mt-6">
              Michigan&apos;s tint law is about <span className="text-red">where</span>{" "}
              the film goes, not how dark it is.
            </h2>
            <Prose className="mt-6">
              <p className="text-lg text-ink-text">
                Michigan sets no visible light transmission limit anywhere in{" "}
                {TINT_LAW.statute}. Rear side windows and the rear windshield can be
                any darkness — 5% limo is legal. On the windshield and the front side
                windows, aftermarket film is prohibited except along the top edge, no
                more than 4 inches down or to the bottom of the shade band, whichever
                is closer to the top.
              </p>
              <p>
                That&apos;s the entire rule. The rest of this page is the detail: what
                the reflectance cap covers, how the medical exemption works, what a
                ticket actually costs, and why so much of what you&apos;ve read about
                Michigan tint is wrong.
              </p>
            </Prose>
          </div>

          <div className="md:col-span-5">
            <div className="plate border-t-[3px] border-t-red p-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red" aria-hidden />
                <div>
                  <h3 className="font-display text-lg font-bold uppercase tracking-tight text-ink-text">
                    The myth
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-body">
                    &ldquo;{TINT_LAW.myth.claim}&rdquo;
                  </p>
                  <p className="mt-4 border-t border-line pt-4 text-[0.9375rem] leading-relaxed text-body">
                    {TINT_LAW.myth.truth}
                  </p>
                </div>
              </div>
            </div>

            <div className="plate-flat mt-5 p-6">
              <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-muted">
                Sources
              </h3>
              <ul className="mt-4 space-y-3 text-[0.875rem]">
                <li>
                  <a
                    href={TINT_LAW.statuteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-1.5"
                  >
                    MCL 257.709, Michigan Legislature
                    <ExternalLink className="h-3 w-3" aria-hidden />
                  </a>
                </li>
                <li>
                  <a
                    href={TINT_LAW.mspUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-1.5"
                  >
                    Michigan State Police, Traffic Laws FAQ
                    <ExternalLink className="h-3 w-3" aria-hidden />
                  </a>
                </li>
                <li className="text-muted">
                  Michigan Traffic Benchbook, Ch. 3 · People v Pitts, 222 Mich App 260
                  (1997)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* window by window */}
      <Section tone="paper-2">
        <SectionHead
          align="split"
          eyebrow="Window by window"
          title="What you can do to each piece of glass."
          intro="Four positions, two rules. Everything behind the driver is open; everything in front of the driver is restricted to a strip along the top."
        />
        <div className="mt-10">
          <LawTable />
        </div>
      </Section>

      {/* detail sections */}
      <Section>
        <div className="grid gap-14 md:grid-cols-2">
          <div>
            <h2 className="display-sm">Rear glass: no limit</h2>
            <Prose className="mt-4">
              <p>
                {TINT_LAW.statute}(3)(b) exempts non-reflective smoked or tinted glass
                and non-reflective film on the rear window and any side window behind
                the driver. No VLT floor is stated, which means 5% is as lawful as 50%.
              </p>
              <p>
                Two conditions ride along. First, reflectance: film that creates 35% or
                more total solar reflectance in the visible range is prohibited on that
                same rear glass, which rules out mirrored silver and gold films.
                Second, mirrors: if rear visibility is obstructed, the vehicle needs two
                outside rearview mirrors, one on each side. Every modern vehicle already
                has them.
              </p>
            </Prose>
          </div>

          <div>
            <h2 className="display-sm">Front glass: a 4-inch strip</h2>
            <Prose className="mt-4">
              <p>
                {TINT_LAW.statute}(1)(a) prohibits a sign, poster, non-transparent
                material, window application, reflective film, or non-reflective film
                on the windshield and the side windows immediately adjacent to the
                driver or front passenger — with one exception, a tinted strip along
                the top edge.
              </p>
              <p>
                The measurement is the more restrictive of 4 inches from the top or the
                bottom of the shade band. Michigan uses &ldquo;shade band,&rdquo; not
                the AS-1 line that appears in other states&apos; statutes, so a vehicle
                whose factory band stops three inches down has a three-inch allowance.
              </p>
              <p>
                <strong>
                  Note that darkness is irrelevant here. The statute names non-reflective
                  film explicitly, so even a nearly clear 70% ceramic is outside the
                  rule below that line.
                </strong>
              </p>
            </Prose>
          </div>
        </div>
      </Section>

      {/* exemptions */}
      <Section tone="wall">
        <SectionHead
          tone="light"
          align="split"
          eyebrow="The three exceptions"
          title="Legal routes to more than the strip."
          intro="These are written into the statute. They are not loopholes, workarounds, or shop folklore."
        />
        <div className="mt-10 grid gap-px bg-white/10 md:grid-cols-3">
          {TINT_LAW.exemptions.map((e) => (
            <div key={e.title} className="bg-ink p-6 md:p-7">
              <Scale className="h-5 w-5 text-red" aria-hidden />
              <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-tight text-white">
                {e.title}
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-light-2">
                {e.body}
              </p>
              <p className="mt-4 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-red">
                {e.cite}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* penalties */}
      <Section>
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionHead eyebrow="If you get stopped" title="What a tint ticket costs." />
          </div>
          <div className="md:col-span-7">
            <div className="border-t-2 border-ink-text">
              <Row label="Violation type" value={TINT_LAW.penalty.type} />
              <Row label="Fine" value={TINT_LAW.penalty.detail} />
              <Row label="Points" value={TINT_LAW.penalty.points} />
              <Row
                label="Fix-it waiver"
                value="Michigan law waives fines for corrected equipment defects cited under section 683, and some courts apply it to tint. It is a court-by-court call, not a guarantee — don't count on it."
              />
              <Row label="Citations" value={TINT_LAW.penalty.cites} />
            </div>
          </div>
        </div>
      </Section>

      {/* how we handle it */}
      <Section tone="paper-2">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <SectionHead
              eyebrow="How we handle it"
              title="We'd rather you hear this from us."
            />
            <Prose className="mt-6">
              <p>
                Plenty of shops will quote front windows without mentioning any of the
                above. We&apos;d rather have the conversation up front, because
                you&apos;re the one driving the car.
              </p>
              <p>
                What that looks like in practice: we build the legal package by default
                — as dark as you want behind the driver, plus the top strip on the
                fronts — and we tell you exactly what the law says about anything
                beyond that, including the medical exemption route and the out-of-state
                exemption. Then it&apos;s your call, with real information instead of a
                shrug.
              </p>
              <p>
                Worth knowing: the rear glass is most of the heat and nearly all of the
                privacy anyway. A ceramic package on the back half of the car does the
                bulk of the work people are actually buying tint for.
              </p>
            </Prose>
            <Link href="/quote/" className="btn btn-primary mt-7 inline-flex">
              Get a quote
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <div className="md:col-span-6">
            <div className="plate p-6 md:p-8">
              <h3 className="display-sm">Straight answers, not a sales pitch</h3>
              <p className="mt-4 leading-relaxed text-body">
                If you&apos;re not sure what your vehicle can legally have, call or text{" "}
                <a href={`tel:${BRAND.phoneTel}`} className="link-underline">
                  {BRAND.phoneDisplay}
                </a>{" "}
                and describe it. There&apos;s no charge for the answer, and no pressure
                attached to it.
              </p>
              <p className="mt-5 border-t border-line pt-5 text-[0.8125rem] leading-relaxed text-muted">
                {TINT_LAW.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </Section>

      <FAQ
        items={FAQ_LAW}
        title="Michigan tint law questions"
        intro="The ten questions we get asked most, answered against the statute rather than what a forum said."
      />

      <CTABand
        eyebrow="Now the fun part"
        title="Legal, and still as dark as you want in the back."
        body="Pick your film and shade, and we'll build the package that fits both the car and the statute. Published pricing, indoors, usually same or next day for tint."
      />
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-2 border-b border-line py-5 md:grid-cols-12 md:gap-6">
      <span className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted md:col-span-3">
        {label}
      </span>
      <p className="text-[0.9375rem] leading-relaxed text-body md:col-span-9">{value}</p>
    </div>
  );
}
