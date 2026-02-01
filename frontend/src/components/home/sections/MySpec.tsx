"use client";

import Image from "next/image";

const Card = ({
  title,
  description,
  imgPath,
}: {
  title: string;
  description: string;
  imgPath: string;
}) => {
  return (
    <div className="w-full h-[400px] bg-[#e5e0da] border border-black flex flex-col">
      <div className="p-6 flex-1">
        <h3 className="text-xl font-semibold mb-3">{title}</h3>
        <p className="leading-relaxed">{description}</p>
      </div>

      <div className="relative mx-auto mb-4 h-42 w-42 rounded-full overflow-hidden"> 
        <Image src={`/${imgPath}`} alt={title} fill className="object-cover" /> 
       </div>
    </div>
  );
};

const MySpec = () => {
  const mySpecilaties = [
    {
      id: "1",
      title: "Self-Esteem",
      description:
        "Building a strong sense of self-worth is key to living a fulfilled life. Let's work together to bolster your self-esteem.",
      imgPath: "grid1.jpg",
    },
    {
      id: "2",
      title: "Relationships",
      description:
        "Navigating relationships can be complex. I'm here to guide you through these complexities to help you form healthier connections.",
      imgPath: "grid2.jpg",
    },
    {
      id: "3",
      title: "Burnout",
      description:
        "Feeling overwhelmed by your career is more common than you think. Together, we'll identify strategies to manage and prevent burnout.",
      imgPath: "grid3.jpg",
    },
  ];

  return (
    <section id="my-spec" className="w-full px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-medium">My Specialties</h1>
        </div>
        <div className="grid px-4  gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {mySpecilaties.map((specialty) => (
            <Card
              key={specialty.id}
              title={specialty.title}
              description={specialty.description}
              imgPath={specialty.imgPath}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MySpec;
