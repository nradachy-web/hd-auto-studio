import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TINT_LAW } from "@/lib/constants";
import RuleLabel from "@/components/ui/RuleLabel";
import { cn } from "@/lib/utils";

/**
 * The Michigan tint law panel.
 *
 * Every "Michigan tint law" article on page one of Google publishes a
 * 35% front-window VLT minimum that does not exist in MCL 257.709. This
 * panel states the statute accurately, which is both the honest thing
 * and the single biggest organic opening in this market.
 */
export function LawTable({ compact = false }: { compact?: boolean }) {
  return (
    <div className="border-t-2 border-ink-text">
      {TINT_LAW.positions.map((p) => (
        <div
          key={p.window}
          className="grid gap-2 border-b border-line py-5 md:grid-cols-12 md:gap-6"
        >
          <div className="md:col-span-3">
            <span className="font-display text-lg font-bold uppercase leading-tight tracking-tight text-ink-text">
              {p.window}
            </span>
          </div>
          <div className="md:col-span-3">
            <span
              className={cn(
                "inline-block px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.16em]",
                p.status === "open"
                  ? "bg-ink-text text-white"
                  : "border border-red text-red"
              )}
            >
              {p.rule}
            </span>
          </div>
          {!compact && (
            <p className="text-[0.9375rem] leading-relaxed text-body md:col-span-6">
              {p.detail}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export default function LawPanel() {
  return (
    <section className="section bg-paper-2">
      <div className="container-site">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <RuleLabel>Michigan law</RuleLabel>
            <h2 className="display-md mt-6">
              Michigan doesn&apos;t have a tint darkness limit. It has a{" "}
              <span className="text-red">location</span> limit.
            </h2>
            <p className="mt-5 leading-relaxed text-body">
              There is no VLT percentage anywhere in {TINT_LAW.statute}. Behind the
              driver you can go as dark as you want — 5% limo is legal in Michigan.
              The front glass is where the law gets specific, and it&apos;s specific
              about position, not shade.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              The 35% figure repeated all over the internet is a{" "}
              <em>reflectance</em> ceiling on rear glass. It has never been a
              front-window darkness rule. We&apos;d rather you hear that from us than
              from an officer.
            </p>
            <Link
              href="/michigan-window-tint-law/"
              className="btn btn-outline mt-7 inline-flex"
            >
              Read the full law, explained
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <div className="md:col-span-7">
            <LawTable />
            <p className="mt-5 font-mono text-[0.625rem] uppercase leading-relaxed tracking-[0.14em] text-muted">
              Source: {TINT_LAW.statute}, verified {TINT_LAW.verifiedOn}. Unchanged
              since 2010. Not legal advice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
