"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";

type FAQId = "insurance" | "rates" | "openings";

const faqs: { id: FAQId; q: string; a: string }[] = [
  {
    id: "insurance",
    q: "Do you take insurance?",
    a: "Answer comes here.",
  },
  {
    id: "rates",
    q: "What are your rates?",
    a: "Answer comes here.",
  },
  {
    id: "openings",
    q: "Do you have any openings?",
    a: "Answer comes here.",
  },
];

const FAQ = () => {
  const [openId, setOpenId] = useState<FAQId | null>(null);

  const toggle = (id: FAQId) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="w-full  px-4 py-20">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div className="w-full flex justify-center md:justify-end mr-20">
            <div className="w-[25%] md:w-[50%] max-w-md overflow-hidden rounded-t-full rounded-b-none">
              <div className="relative aspect-[4/6] w-full">
                <Image
                  src="/myxa69-APKZU4NJcgs-unsplash.jpg"
                  alt="FAQ section image"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="w-full px-10 ">
            <h2 className="text-5xl font-medium">FAQs</h2>

            <div className="mt-8 border-t border-black/15">
              {faqs.map((item) => {
                const isOpen = openId === item.id;

                return (
                  <div key={item.id} className="border-b border-black/15">
                    <button
                      type="button"
                      onClick={() => toggle(item.id)}
                      className="w-full py-2 text-left"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-start gap-4">
                        <Plus
                          className={`mt-1 h-12 w-12 transition-transform duration-200 ${
                            isOpen ? "rotate-45 text-gray-500" : "text-gray-500"
                          }`}
                        />
                        <span className="text-4xl font-medium">
                          {item.q}
                        </span>
                      </div>
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-200 ${
                        isOpen ? "max-h-40 pb-6" : "max-h-0"
                      }`}
                    >
                      <p className="pl-9 leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
