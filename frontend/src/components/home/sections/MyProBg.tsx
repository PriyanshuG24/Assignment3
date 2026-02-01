"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";

type ItemId = "education" | "licensure" | "certifications";

const items: {
  id: ItemId;
  title: string;
  content: string;
}[] = [
  {
    id: "education",
    title: "Education",
    content:
      "M.A. in Clinical Psychology (Example University). Focused training in anxiety, trauma-informed care, and evidence-based therapy approaches.",
  },
  {
    id: "licensure",
    title: "Licensure",
    content:
      "Licensed Professional Counselor (LPC) — State of Minnesota. Available for in-person and virtual sessions based on client needs.",
  },
  {
    id: "certifications",
    title: "Certifications",
    content:
      "Certified in CBT foundations and mindfulness-based techniques. Ongoing continuing education to stay current with best practices.",
  },
];

const MyProBg = () => {
  const [openId, setOpenId] = useState<ItemId | null>(null);

  const toggle = (id: ItemId) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="my-pro-bg" className="w-full bg-[#e5e0da] px-4 py-20">
      <div className="mx-auto w-full sm:max-w-xl px-10">
        <h1 className="text-4xl font-semibold text-center">My Professional Background</h1>

        <div className="mt-10 border-t border-black/20">
          {items.map((item) => {
            const isOpen = openId === item.id;

            return (
              <div key={item.id} className="border-b border-black/20 ease-in-out duration-600">
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  className="w-full py-6 flex items-center justify-between text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-xl font-medium">{item.title}</span>

                  <Plus
                    className={`h-6 w-6 transition-transform duration-600 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-600 ${
                    isOpen ? "max-h-40 pb-6" : "max-h-0"
                  }`}
                >
                  <p className="max-w-3xl mx-20 text-base leading-relaxed text-black/80">
                    {item.content}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MyProBg;
