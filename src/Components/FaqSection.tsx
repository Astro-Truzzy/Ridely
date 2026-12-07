import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { faqs } from "../content/faq";
import { Band, SectionHeading } from "./UI/rd";

/**
 * Homepage FAQ. Hairline rows instead of floating glass cards — the questions
 * read as a list you can scan, and only the open answer takes weight.
 */
export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Band id="FAQs" tone="paper" className="py-20 md:py-24">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <SectionHeading
          index="06"
          eyebrow="Questions"
          align="center"
          title="The things people ask first."
          intro="Pricing, coverage, tracking, and payment — answered plainly."
        />

        <div className="mt-12 divide-y divide-line border-y border-line">
          {faqs.slice(0, 4).map((faq, index) => {
            const open = openIndex === index;
            return (
              <div key={faq.question}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : index)}
                    aria-expanded={open}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span
                      className={`rd-h3 text-[1.02rem] transition-colors ${
                        open ? "text-ink" : "text-ink-2 group-hover:text-ink"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border transition-colors ${
                        open
                          ? "border-blue-line bg-blue-tint text-blue"
                          : "border-line text-muted group-hover:border-line-strong group-hover:text-ink"
                      }`}
                    >
                      {open ? (
                        <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                      ) : (
                        <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="rd-body max-w-2xl pb-6 text-[0.95rem] leading-relaxed text-muted">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <Link to="/faq" className="rd-link text-sm">
            See all questions in the help centre →
          </Link>
        </div>
      </div>
    </Band>
  );
}