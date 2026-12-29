/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight, BookOpen } from "lucide-react";
import { FadeIn } from "./MotionReveal";

const mediumProfile = "https://medium.com/@unnkarm";
const featuredArticle =
  "https://medium.com/@unnkarm/the-art-of-taking-risks-beyond-the-comfort-of-certainty-457bc1e47a2a?sharedUserId=unnkarm";

export default function Blog() {
  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="bg-neutral-50/70 px-6 py-20 md:px-12 border-t border-neutral-100"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-blue-600">
                Thinking &amp; Technical Notes
              </p>
              <h2
                id="blog-heading"
                className="text-3xl font-bold tracking-tight text-black md:text-4xl"
              >
                Beyond the{" "}
                <span className="font-serif font-normal italic text-blue-600">
                  implementation.
                </span>
              </h2>
              <p className="mt-2 max-w-xl text-sm text-neutral-500">
                Essays on Medium and open questions I&apos;m exploring across
                machine learning, evaluation, and product engineering.
              </p>
            </div>
            <a
              href={mediumProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1 text-xs font-semibold text-neutral-600 transition-colors hover:text-blue-600"
            >
              More on Medium <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <a
            href={featuredArticle}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex max-w-2xl flex-col justify-between gap-5 rounded-2xl border border-neutral-200 bg-white p-6 transition-all hover:border-blue-200 hover:shadow-sm"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <BookOpen className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                  Published on Medium
                </span>
                <h3 className="text-base font-bold leading-snug text-black transition-colors group-hover:text-blue-600 sm:text-lg">
                  The Art of Taking Risks: Beyond the Comfort of Certainty
                </h3>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-neutral-100 pt-3.5 text-xs font-semibold text-neutral-500 group-hover:text-blue-600 transition-colors">
              <span>Read article</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
