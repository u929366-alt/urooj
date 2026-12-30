import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { glimpseStrip } from "@/data/highlights";

/**
 * A strip of workshop stills that runs across the home page.
 *
 * Same mechanism as the partners row: the track holds the sequence twice and
 * slides half its width, so the loop has no seam. The second copy is hidden
 * from screen readers — it is the same pictures again, and announcing each
 * one twice is worse than not announcing the strip at all.
 *
 * It stops when the pointer is over it or a tile has keyboard focus. A row
 * of links that slides out from under the cursor is a row nobody can click,
 * and somebody tabbing through would be chasing the focus ring along. Where
 * the reader has asked for less motion the animation does not run at all —
 * that is handled once, in globals.css, for every marquee on the site.
 */
export function WorkshopGlimpses() {
  const doubled = [...glimpseStrip, ...glimpseStrip];

  return (
    <section className="border-y border-gray-100 bg-gray-50 py-12">
      <Container>
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-secondary-500">
              From the workshops
            </p>
            <h2 className="mt-1 text-2xl font-bold text-primary-900">
              Inside THRIVE 360 and Bouncing Back
            </h2>
          </div>
          <Link
            href="/gallery#training-videos"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:underline"
          >
            See them all
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </Container>

      <div className="relative mt-8 overflow-hidden">
        <div className="flex w-max animate-marquee gap-5 hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
          {doubled.map((tile, i) => {
            const spare = i >= glimpseStrip.length;
            return (
              <Link
                key={`${tile.src}-${i}`}
                href={tile.href}
                aria-hidden={spare || undefined}
                tabIndex={spare ? -1 : undefined}
                className="block shrink-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <Image
                  src={tile.src}
                  alt={spare ? "" : tile.alt}
                  width={tile.width}
                  height={tile.height}
                  sizes="420px"
                  className="h-40 w-auto sm:h-52"
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
