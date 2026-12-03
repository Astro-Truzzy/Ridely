"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBox,
  FaMapMarkedAlt,
  FaMotorcycle,
  FaUserShield,
  FaCreditCard,
  FaClock,
  FaSmile,
} from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import { faqs } from "../content/faq";

// Icons are presentation only — the Q&A copy lives in src/content/faq.ts so
// the same source can be reused for FAQPage structured data.
const icons = [
  <FaBox key="box" className="text-xl" style={{ color: "#175aff" }} />,
  <FaMapMarkedAlt key="map" className="text-xl" style={{ color: "#175aff" }} />,
  <FaMotorcycle key="moto" className="text-xl" style={{ color: "#175aff" }} />,
  <FaUserShield key="shield" className="text-xl" style={{ color: "#175aff" }} />,
  <FaCreditCard key="card" className="text-xl" style={{ color: "#175aff" }} />,
  <FaClock key="clock" className="text-xl" style={{ color: "#175aff" }} />,
  <FaSmile key="smile" className="text-xl" style={{ color: "#175aff" }} />,
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div
      className="w-full py-20 px-4 md:px-8"
      style={{ background: "#111118" }}
    >
      <section className="max-w-3xl mx-auto" id="FAQs">
        <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-4 text-white">
          Frequently Asked Questions
        </h2>
        <p
          className="text-center mb-12 text-lg"
          style={{ color: "#a0a0b0" }}
        >
          Everything you need to know about Ridely deliveries.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-xl overflow-hidden transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(8px)",
              }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-5 text-left gap-4"
              >
                <div className="flex gap-3 items-center text-white font-semibold text-base md:text-lg">
                  {icons[index]}
                  <span>{faq.question}</span>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="flex-shrink-0"
                >
                  <IoIosArrowDown
                    className="text-2xl"
                    style={{ color: "#175aff" }}
                  />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="px-5 pb-5 leading-relaxed"
                    style={{ color: "#a0a0b0" }}
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
