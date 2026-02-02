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
    <div className="w-full h-[530px] bg-[#e5e0da] border border-black flex flex-col">
      <div className="p-6 flex-1 animate-text">
        <h3 className="text-xl font-semibold mb-3">{title}</h3>
        <p className="leading-relaxed">{description}</p>
      </div>

      <div className="relative mx-auto mb-4 h-80 w-80 rounded-full overflow-hidden animate-image "> 
        <Image src={`/${imgPath}`} alt={title} fill className="object-cover" /> 
       </div>
    </div>
  );
};

export default Card;