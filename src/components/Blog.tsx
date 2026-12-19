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
      className="bg-neutral-50 px-6 py-16 md:px-12"
    >
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600">
                WRITING
              </p>
              <h2
                id="blog-heading"
                className="text-3xl font-bold tracking-tight text-black"
              >
                Notes &amp; articles
              </h2>
              <p className="mt-2 text-sm text-neutral-500">
                Thoughts and ideas published on Medium.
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
            className="group flex items-center justify-between gap-5 rounded-2xl border border-neutral-200 bg-white p-5 transition-colors hover:border-blue-200 sm:p-6"
          >
            <span className="flex min-w-0 items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <BookOpen className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                  FEATURED ARTICLE
                </span>
                <span className="block text-sm font-bold leading-snug text-black transition-colors group-hover:text-blue-600 sm:text-base">
                  The Art of Taking Risks: Beyond the Comfort of Certainty
                </span>
                <span className="mt-1 block text-xs text-neutral-500">
                  Read on Medium
                </span>
              </span>
            </span>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
