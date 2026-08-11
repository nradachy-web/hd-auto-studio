import Link from "next/link";
import { Check } from "lucide-react";
import {
  BODY_TYPES,
  COATINGS,
  CORRECTION_LEVELS,
  DETAIL_SERVICES,
  PPF_PACKAGES,
  TINT_ADDONS,
  TINT_NOTES,
} from "@/lib/constants";
import { cn, money } from "@/lib/utils";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

/* ---------------------------------------------------------------
   Published pricing. Nobody else in this market puts real numbers
   on a page, so these tables are the site's sharpest weapon,
   they run wide, plain, and un-gated on purpose.
   --------------------------------------------------------------- */

export function TintPriceTable({ showNotes = true }: { showNotes?: boolean }) {
  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
        <table className="data-table min-w-[560px]">
          <thead>
            <tr>
              <th>Vehicle</th>
              <th className="text-right">Dyed · LLumar ATC</th>
              <th className="text-right">Ceramic · LLumar CTX <span className="ml-1 text-red">· most chosen</span></th>
              <th className="text-right">Shop time</th>
            </tr>
          </thead>
          <tbody>
            {BODY_TYPES.map((b) => (
              <tr key={b.id}>
                <td>
                  <span className="block font-display font-bold uppercase tracking-tight text-ink-text">
                    {b.label}
                  </span>
                  <span className="mt-0.5 block text-[0.8125rem] text-muted">
                    {b.examples}
                  </span>
                </td>
                <td className="num text-right">{money(b.tintDyed)}</td>
                <td className="num text-right text-red">{money(b.tintCeramic)}</td>
                <td className="num text-right text-muted">{b.tintTime}</td>
              </tr>
            ))}
            <tr>
              <td>
                <span className="block font-display font-bold uppercase tracking-tight text-ink-text">
                  Front two windows
                </span>
                <span className="mt-0.5 block text-[0.8125rem] text-muted">
                  Both front door windows, dyed or ceramic
                </span>
              </td>
              <td className="num text-right">{money(TINT_ADDONS.frontTwoDyed)}</td>
              <td className="num text-right text-red">
                {money(TINT_ADDONS.frontTwoCeramic)}
              </td>
              <td className="num text-right text-muted">Under 1 hr</td>
            </tr>
            <tr>
              <td>
                <span className="block font-display font-bold uppercase tracking-tight text-ink-text">
                  Full windshield
                </span>
                <span className="mt-0.5 block text-[0.8125rem] text-muted">
                  Full glass, dyed or ceramic film
                </span>
              </td>
              <td className="num text-right">{money(TINT_ADDONS.windshieldDyed)}</td>
              <td className="num text-right text-red">
                {money(TINT_ADDONS.windshieldCeramic)}
              </td>
              <td className="num text-right text-muted">1.5-2 hrs</td>
            </tr>
          </tbody>
        </table>
      </div>

      {showNotes && (
        <ul className="mt-6 space-y-2">
          {TINT_NOTES.map((n) => (
            <li key={n} className="flex gap-3 text-[0.875rem] leading-relaxed text-muted">
              <span className="mt-2 h-px w-3 shrink-0 bg-red" aria-hidden />
              {n}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function TierCards({
  items,
  columns = 3,
}: {
  items: {
    id: string;
    name: string;
    sub?: string;
    price: number;
    priceNote?: string;
    blurb: string;
    bullets?: readonly string[];
    footnote?: string;
    featured?: boolean;
    href?: string;
  }[];
  columns?: 2 | 3;
}) {
  return (
    <RevealGroup
      className={cn(
        "grid gap-5",
        columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
      )}
      stagger={0.09}
    >
      {items.map((t) => (
        <RevealItem key={t.id} className="h-full">
        <div
          className={cn(
            "flex flex-col p-6 md:p-7",
            t.featured ? "plate border-t-[3px] border-t-red" : "plate-flat"
          )}
        >
          {t.featured && (
            <span className="mb-4 inline-block self-start bg-red px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-white">
              Most chosen
            </span>
          )}
          <h3 className="display-sm">{t.name}</h3>
          {t.sub && (
            <p className="mt-1 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted">
              {t.sub}
            </p>
          )}

          <p className="mt-5 flex items-baseline gap-2">
            <span className="price-from">from</span>
            <span className="price text-[2.5rem] leading-none">{money(t.price)}</span>
          </p>
          {t.priceNote && (
            <p className="mt-1.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-red">
              {t.priceNote}
            </p>
          )}

          <p className="mt-5 text-[0.9375rem] leading-relaxed text-body">{t.blurb}</p>

          {t.bullets && (
            <ul className="mt-5 space-y-2.5">
              {t.bullets.map((b) => (
                <li key={b} className="flex gap-2.5 text-[0.875rem] leading-snug text-body">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-red" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto pt-6">
            {t.footnote && (
              <p className="mb-4 border-t border-line pt-4 text-[0.8125rem] leading-relaxed text-muted">
                {t.footnote}
              </p>
            )}
            <Link
              href={t.href ?? "/quote/"}
              className={cn("btn btn-block", t.featured ? "btn-primary" : "btn-outline")}
            >
              Get this quoted
            </Link>
          </div>
        </div>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

export function CoatingTiers() {
  return (
    <TierCards
      items={COATINGS.map((c) => ({
        id: c.id,
        name: c.name,
        sub: c.subtitle,
        price: c.fromPrice,
        priceNote: `${c.protection} of protection · ${c.warranty}`,
        blurb: c.blurb,
        bullets: [
          "Hand wash, chemical decontamination, and clay bar",
          "At least one stage of machine polishing included",
          "Coating on body panels, trim, chrome, lights, and jambs",
          c.bestFor,
        ],
        featured: "featured" in c ? c.featured : false,
      }))}
    />
  );
}

export function PpfTiers() {
  return (
    <TierCards
      items={PPF_PACKAGES.map((p) => ({
        id: p.id,
        name: p.name,
        sub: "GeoShield Ceramic Shield",
        price: p.fromPrice,
        priceNote: "10-year manufacturer warranty",
        blurb: p.blurb,
        bullets: p.includes,
        footnote: p.bestFor,
        featured: "featured" in p ? p.featured : false,
      }))}
    />
  );
}

export function CorrectionTiers() {
  return (
    <TierCards
      items={CORRECTION_LEVELS.map((c) => ({
        id: c.id,
        name: c.name,
        price: c.fromPrice,
        blurb: c.blurb,
        bullets: c.bestFor,
        footnote: c.expect.join(" · "),
        featured: "featured" in c ? c.featured : false,
      }))}
    />
  );
}

export function DetailTiers() {
  return (
    <TierCards
      items={DETAIL_SERVICES.map((d) => ({
        id: d.id,
        name: d.name,
        sub: d.time,
        price: d.fromPrice,
        blurb: d.points[0],
        bullets: d.points.slice(1),
        featured: "featured" in d ? d.featured : false,
      }))}
    />
  );
}

export function DetailSizeTable() {
  return (
    <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
      <table className="data-table min-w-[520px]">
        <thead>
          <tr>
            <th>Vehicle size</th>
            <th className="text-right">Interior</th>
            <th className="text-right">Full interior &amp; exterior</th>
            <th className="text-right">Exterior</th>
          </tr>
        </thead>
        <tbody>
          {BODY_TYPES.filter((b) => b.id !== "pickup-2door" && b.id !== "coupe").map(
            (b) => (
              <tr key={b.id}>
                <td className="font-display font-bold uppercase tracking-tight text-ink-text">
                  {b.label}
                </td>
                <td className="num text-right">{money(b.detailInterior)}</td>
                <td className="num text-right text-red">{money(b.detailFull)}</td>
                <td className="num text-right">{money(b.detailExterior)}</td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}
