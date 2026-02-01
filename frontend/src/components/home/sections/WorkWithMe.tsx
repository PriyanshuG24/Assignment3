import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";

export default function WorkWithMe() {
  return (
    <section id="work-with-me" className="w-full ">
      <div className="mx-auto w-full ">
        <div className="grid  md:grid-cols-2 md:items-stretch">
          <div className="w-full">
            <div className="relative w-full overflow-hidden rounded-b-none h-[300px] md:h-full">
              <Image
                src="/girl.jpg"
                alt="girl"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="w-full bg-[#c2bfcb]  flex flex-col justify-center items-start ">
            <div className="px-10">
              <h1 className="text-4xl font-medium leading-tight mt-20">
              You don’t have to do this all alone.
            </h1>

            <h3 className="mt-4 text-2xl font-medium">
              If you are facing any of these, there’s hope:
            </h3>

            <ul className="mt-4 space-y-4 pl-18 list-disc text-xl">
              <li>Persistent feelings of sadness or hopelessness</li>
              <li>Trouble focusing or making decisions</li>
              <li>Difficulty maintaining relationships</li>
              <li>Feeling constantly exhausted or unmotivated</li>
              <li>A pervasive sense of being overwhelmed</li>
            </ul>

            <h3 className="mt-6 text-xl leading-relaxed">
              With empathy and guidance, we&apos;ll work together to navigate the
              challenges life throws your way.
            </h3>
            </div>

            <button className="mt-12 w-full flex items-center justify-center gap-2 border-t border-black font-semibold px-8 py-4 uppercase hover:bg-[#223614] hover:text-white transition-colors duration-1000 ease-in-out">
                Work with me <ArrowRightIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
