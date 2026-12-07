import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoIosArrowDown } from "react-icons/io";

export interface FaqEntry {
  question: string;
  answer: string;
}

/**
 * Accordion used on the service pages and the help centre. Plain text answers,
 * because the same array feeds `faqSchema()` — Google will not show an answer
 * in a rich result if the answer is only an image or hidden markup.
 */
export default function FaqAccordion({
  items,
  id,
}: {
  items: FaqEntry[];
  id?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div id={id} className="scroll-mt-28 divide-y divide-line border-y border-line">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="group flex w-full items-start justify-between gap-4 py-5 text-left"
            >
              <span className="rd-h3 flex-1 text-base text-ink transition-colors group-hover:text-blue">
                {item.question}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="mt-0.5 flex-shrink-0 text-muted"
              >
                <IoIosArrowDown className="text-lg" aria-hidden="true" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="rd-body max-w-3xl pb-6 pr-8 text-sm text-muted">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
