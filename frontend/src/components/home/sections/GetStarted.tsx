import React from "react";
import { ArrowRightIcon } from "lucide-react";

const GetStarted = () => {
  return (
    <section id="get-started" className="w-full bg-[#7e7b46] px-4 py-30">
      <div className="mx-auto max-w-6xl text-white">
        <div className="flex flex-col items-center gap-14">
          <h1 className="text-3xl font-semibold">Get started today.</h1>

          <div className="lg:max-w-md text-center">
            <p className="text-lg md:text-xl leading-relaxed">
              Ready to take the first step towards a happier, healthier you?
            </p>
            <p className="text-lg md:text-xl leading-relaxed">
              Contact me to book your first session. I look forward to starting this therapeutic
              journey with you.
            </p>
          </div>

          <button className="mt-2 flex items-center gap-2 border border-white px-8 py-4 uppercase hover:bg-white hover:text-[#7e7b46] transition-colors duration-1000 ease-in-out">
            Get in Touch <ArrowRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default GetStarted;
