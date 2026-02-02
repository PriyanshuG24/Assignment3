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
    <div className="w-full h-[560px] bg-[#e5e0da] border border-black flex flex-col">
      <div className="p-6 flex-1 animate-text">
        <h3 className="text-xl font-semibold mb-16">{title}</h3>
        <p className="leading-relaxed">{description}</p>
      </div>

      <div className="relative mx-auto mb-4 aspect-square w-[90%] max-w-[280px] rounded-full overflow-hidden animate-image mt-2"> 
        <Image src={`/${imgPath}`} alt={title} fill className="object-cover" /> 
       </div>
    </div>
  );
};

export default Card;