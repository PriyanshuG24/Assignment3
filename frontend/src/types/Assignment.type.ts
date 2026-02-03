export type specialization = {
    id: number;
    title: string;
    content: string;
}

const items: specialization[] = [
    {
        id: 1,
        title: "Anxiety & Panic",
        content:
            "Ongoing worry and constant mental pressure can leave you feeling tense and exhausted. I help adults build practical tools to calm anxiety, feel more grounded, and regain a sense of control."
    },
    {
        id: 2,
        title: "Trauma & Regulation",
        content:
            "Past experiences can continue to affect how safe and steady you feel day to day. Therapy is paced with care, focusing on nervous system regulation, stabilization, and restoring a sense of safety.",
    },
    {
        id: 3,
        title: "Burnout & Stress",
        content:
            "Chronic stress and high demands can slowly disconnect you from yourself. Therapy offers space to slow down, reduce pressure, and develop more sustainable ways of living and working.",
    },
    {
        id: 4,
        title: "Perfectionism & Pressure",
        content: "Holding yourself to constantly high standards can make rest feel impossible. I help clients approach perfectionism with compassion and build a healthier relationship with themselves."
    }
];
interface ProfessionalBackgroundItem {
    title: string;
    items: string[];
}

const professionalBackgroundData: ProfessionalBackgroundItem[] = [
    {
        title: "Education",
        items: ["Doctor of Psychology (PsyD)", "Clinical Psychology"],
    },
    {
        title: "Licensure",
        items: ["Licensed Clinical Psychologist", "State of California"],
    },
    {
        title: "Certifications & Training",
        items: [
            "EMDR Therapy",
            "Cognitive Behavioral Therapy ",
            "Mindfulness-Based Practices",
            "Body-Oriented Techniques",
        ],
    },
    {
        title: "Areas of Specialization",
        items: [
            "Anxiety and panic",
            "Trauma",
            "Perfectionism ",
            "Burnout and chronic stress",
        ],
    },
];
export { items, professionalBackgroundData }
