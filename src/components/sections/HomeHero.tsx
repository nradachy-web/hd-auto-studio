import Link from "next/link";
import { Phone, Star } from "lucide-react";
import Photo from "@/components/ui/Photo";
import RuleLabel from "@/components/ui/RuleLabel";
import PriceEngine from "@/components/quote/PriceEngine";
import { BRAND, RATING } from "@/lib/constants";

/**
 * The home hero answers the question the entire market dodges — "what
 * does it cost?" — inside the first screen. The photo is a real install
 * in the shop's own bay, not stock.
 */
export default function HomeHero() {
  return (
    <section className="on-wall relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Photo
          id="ppf-corvette-c8-install"
          priority
          sizes="100vw"
          className="slow-zoom opacity-50"
        />
        <div className="absolute inset-0 scrim-l" />
      </div>

      <div className="container-wide relative py-11 md:py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 xl:col-span-6">
            <RuleLabel tone="light" className="text-[0.625rem] tracking-[0.22em] sm:text-[0.6875rem] sm:tracking-[0.34em]">
              {BRAND.city}, {BRAND.state} · Est. {BRAND.founded}
            </RuleLabel>

            <h1 className="display-xl mt-5 text-[clamp(2.15rem,5.6vw,4.25rem)] text-white">
              Tint, film, and coatings.
              <br />
              <span className="text-red">Priced on the page.</span>
            </h1>

            <p className="mt-5 max-w-xl leading-relaxed text-light-2 md:text-lg">
              LLumar window film, GeoShield paint protection film, and System X
              ceramic coatings — installed in-house at our Whitmore Lake shop for
              drivers in Ann Arbor, Brighton, South Lyon, Pinckney, and Hamburg.
              Every number is on this site before you call.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#price" className="btn btn-primary btn-lg">
                Price my vehicle
              </a>
              <a href={`tel:${BRAND.phoneTel}`} className="btn btn-outline-light btn-lg">
                <Phone className="h-4 w-4" aria-hidden />
                {BRAND.phoneDisplay}
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-5 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-white/70">
              <span className="flex items-center gap-2">
                <span className="flex" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-star text-star" />
                  ))}
                </span>
                {RATING.value.toFixed(1)} from {RATING.count} Google reviews
              </span>
              <span>Shop only — never mobile</span>
              <span>Owner-installed</span>
            </div>
          </div>

          <div id="price" className="scroll-mt-24 lg:col-span-6 xl:col-start-8 xl:col-span-5">
            <PriceEngine compact heading="What does tint cost for my car?" />
          </div>
        </div>
      </div>
    </section>
  );
}
