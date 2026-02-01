import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";

const MainPage = () => {
  return (
    <section id="main-page" className="w-full">
      <div className="mx-auto w-full">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="flex justify-center md:justify-start">
            <div className="max-w-[240px] md:max-w-[350px] w-full m-10 mb-20">
              <div className="relative aspect-[4/6] w-full overflow-hidden rounded-t-full rounded-b-none">
                <Image
                  src="/last.jpg"
                  alt="Hero image"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center text-center md:items-start md:text-left mb-30">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Live your life <br />
              in full bloom
            </h1>

            <p className="mt-5 text-xl">
              Therapy for Adults in Minneapolis, MN.
            </p>

            <button className="mt-8 inline-flex items-center gap-2 border border-black px-8 py-4 uppercase hover:bg-[#223614] hover:text-white transition-colors duration-1000 ease-in-out">
              Connect to me <ArrowRightIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="grid md:grid-cols-2 md:items-stretch">
          <div className="order-1 md:order-2 w-full">
            <div className="relative w-full h-[300px] md:h-full overflow-hidden">
              <Image
                src="/MainPage.jpg"
                alt="girl"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
          <div className="order-2 md:order-1 w-full bg-[#e5e0da] flex flex-col justify-center items-start">
            <div className="px-10 py-20 ">
              <h2 className="text-4xl font-medium leading-tight md:mt-20">
                Live a fulfilling life.
              </h2>

              <p className="mt-4 text-xl font-medium">
                Life can be challenging—especially when you're trying to balance your personal and professional life.
              </p>

              <p className="mt-4 text-xl font-medium">
                It's easy to feel like you're alone in facing these challenges, but I want you to know that I'm here to help.
              </p>
            </div>

            <button className="mt-12 w-full flex items-center justify-center gap-2 border-t border-black font-semibold px-8 py-4 uppercase hover:bg-[#223614] hover:text-white transition-colors duration-300 ease-in-out">
              Work with me <ArrowRightIcon className="h-5 w-5" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MainPage;
