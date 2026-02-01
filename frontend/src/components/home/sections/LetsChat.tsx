import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";

const LetsChat = () => {
  return (
    <section id="lets-chat" className="w-full bg-[#e5e0da] px-4 py-20">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col-reverse gap-12 md:grid md:grid-cols-2 md:items-center ">
          
        <div className="ml-5 w-fit mx-auto flex flex-col items-start ">
            <p className="text-4xl font-medium leading-relaxed">
                Hi, I’m Lilac.
            </p>
            <p className="mt-5 max-w-xl leading-relaxed text-xl">
                I'm committed to providing a safe and supportive environment where
                we can explore your thoughts, feelings, and behaviors. With empathy
                and guidance, we'll work together to navigate the challenges life
                throws your way.
            </p>

            <button className="mt-12 mx-auto flex items-center justify-center gap-2 border border-black px-8 py-4 uppercase hover:bg-[#223614] hover:text-white transition-colors duration-1000 ease-in-out">
                Let's Chat <ArrowRightIcon className="h-5 w-5" />
            </button>
        </div>



          <div className="w-full flex  items-center justify-center md:justify-end ">
            <div className="relative w-full max-w-sm mr-12">
              
              <div className="relative mx-auto flex items-center justify-center aspect-[4/6] w-[54%] md:w-[94%] overflow-hidden rounded-t-full rounded-b-none">
                <Image
                  src="/daiga-ellaby-Ct6LBZHaOSc-unsplash.jpg"
                  alt="Lilac therapy space"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              <div className="absolute md:-bottom-8 md:-right-10 -bottom-8 right-16 h-28 w-28 overflow-hidden rounded-full border border-black/10 bg-white md:h-50 md:w-50">
                <Image
                  src="/lilac+template+white+lilac.jpeg"
                  alt="Lilac portrait"
                  fill
                  className="object-cover"
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LetsChat;
