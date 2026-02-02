export type FAQId = "insurance" | "rates" | "openings";
export type ItemId = "education" | "licensure" | "certifications";

const items: {
    id: ItemId;
    title: string;
    content: string;
    imgPath: string;
}[] = [
        {
            id: "education",
            title: "Education",
            content:
                "M.A. in Clinical Psychology (Example University). Focused training in anxiety, trauma-informed care, and evidence-based therapy approaches.",
            imgPath: "grid1.jpg",
        },
        {
            id: "licensure",
            title: "Licensure",
            content:
                "Licensed Professional Counselor (LPC) — State of Minnesota. Available for in-person and virtual sessions based on client needs.",
            imgPath: "grid2.jpg",
        },
        {
            id: "certifications",
            title: "Certifications",
            content:
                "Certified in CBT foundations and mindfulness-based techniques. Ongoing continuing education to stay current with best practices.",
            imgPath: "grid3.jpg",
        },
    ];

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

export { faqs, items };
