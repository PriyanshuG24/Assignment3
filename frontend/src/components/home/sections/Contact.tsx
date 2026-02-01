import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="w-full px-10 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_0.5fr_0.4fr]">
          <div className="space-y-4">
            <h3 className="text-3xl font-semibold uppercase tracking-widest">
              Lilac Template
            </h3>
            <div className="grid gap-6 text-xl  ">
              <div className="space-y-1">
                <p className="leading-relaxed">123 Example Road</p>
                <p className="leading-relaxed">Minneapolis, MN</p>
              </div>
              <div className="space-y-1 ">
                <a
                  href="mailto:email@example.com"
                  className="block underline"
                >
                  email@example.com
                </a>
                <a
                  href="tel:+15555555555"
                  className="block underline"
                >
                  (555) 555-5555
                </a>
              </div>
            </div>
          </div>
          <div className="space-y-4 md:justify-self-end ">
            <h3 className="text-2xl font-semibold uppercase tracking-widest">
              Hours
            </h3>
            <div className="grid  gap-x-8 text-xl">
              <p className="leading-relaxed">Monday – Friday</p>
              <p className="leading-relaxed ">10am – 6pm</p>
            </div>
          </div>
          <div className="space-y-4 md:justify-self-end md:text-right">
            <h3 className="text-2xl font-semibold uppercase tracking-widest">
              Find
            </h3>

            <nav className="flex flex-col gap-2 text-xl underline">
              <a href="#home" >
                Home
              </a>
              <a href="#contact" >
                Contact
              </a>
              <a href="#blog" >
                Blog
              </a>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
