"use client"
import Image from "next/image"
import { ArrowRightIcon ,Plus} from "lucide-react"
import Card from "../components/home/layout/Card"
import { useState } from "react";
import { ItemId, FAQId } from "@/types/Home.types";
import { items, faqs } from "@/types/Home.types";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";


const page = () => {
  const [openId, setOpenId] = useState<ItemId | null>(null);
  const [openId2, setOpenId2] = useState<FAQId | null>(null);
  const toggle = (id: ItemId) => {
    setOpenId((prev) => (prev === id ? null : id));
  };
  const toggle2 = (id: FAQId) => {
    setOpenId2((prev) => (prev === id ? null : id));
  };
  
  useScrollAnimation();
  return (
    <div className="min-h-screen">
      <section id="main-page" className="w-full">
      <div className="mx-auto w-full">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="flex justify-center md:justify-start">
            <div className="max-w-[240px] md:max-w-[600px] w-full md:ml-10 mb-10 lg:mb-0">
              <div className="relative aspect-[4/6] w-full overflow-hidden rounded-t-full rounded-b-none animate-image">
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

          <div className="flex flex-col items-center text-center md:items-start md:text-left md:pr-12 pb-24 md:pb-20">
            <h1 className="font-bold leading-[1.05] text-[clamp(2.25rem,6vw,4.5rem)]">
              <span className="block animate-text">Live your life</span>
              <span className="block animate-text">in full bloom</span>
            </h1>

            <p className="mt-5 text-xl animate-text">
              Therapy for Adults in Minneapolis, MN.
            </p>

            <button className="mt-8 inline-flex items-center gap-2 border border-black px-8 py-4 uppercase hover:bg-[#223614] hover:text-white animate-button animate-text">
              Connect to me <ArrowRightIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="grid lg:grid-cols-2 lg:items-stretch">
          <div className="order-1 lg:order-2 w-full">
            <div className="relative w-full h-[300px] lg:h-full overflow-hidden animate-image">
                <Image
                  src="/MainPage.jpg"
                  alt="girl"
                  fill
                  className="object-cover"
                  priority
                />
            </div>
          </div>
          <div className="order-2 lg:order-1 w-full bg-[#e5e0da] flex flex-col justify-center items-start">
            <div className="lg:px-20 px-10 lg:py-40 py-20 ">
              <h2 className="text-4xl lg:text-6xl font-medium leading-tight lg:mt-20 animate-text">
                Live a fulfilling life.
              </h2>

              <p className="mt-4 text-xl lg:text-2xl font-medium animate-text">
                Life can be challenging—especially when you're trying to balance your personal and professional life.
              </p>

              <p className="mt-4 text-xl md:text-2xl font-medium animate-text">
                It's easy to feel like you're alone in facing these challenges, but I want you to know that I'm here to help.
              </p>
            </div>

            <button className="mt-12 w-full flex items-center justify-center gap-2 border-t border-black font-semibold px-8 py-6 uppercase hover:bg-[#223614] hover:text-white animate-button animate-text">
              GET in Touch<ArrowRightIcon className="h-5 w-5" />
            </button>
          </div>

        </div>
      </div>
      </section>
      <section id="my-spec" className="w-full px-4 py-16">
        <div className="mx-auto ">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-medium animate-text">My Specialties</h1>
          </div>
          <div className="grid px-10  gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((specialty) => (
              <Card
                key={specialty.id}
                title={specialty.title}
                description={specialty.content}
                imgPath={specialty.imgPath}
              />
            ))}
          </div>
        </div>
      </section>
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
              <div className="px-10 ">
                <h1 className="text-4xl font-medium leading-tight mt-20 animate-text">
                You don’t have to do this all alone.
              </h1>
  
              <h3 className="mt-4 text-2xl font-medium animate-text">
                If you are facing any of these, there’s hope:
              </h3>
  
              <ul className="mt-4 space-y-4 pl-18 list-disc text-xl animate-text">
                <li>Persistent feelings of sadness or hopelessness</li>
                <li>Trouble focusing or making decisions</li>
                <li>Difficulty maintaining relationships</li>
                <li>Feeling constantly exhausted or unmotivated</li>
                <li>A pervasive sense of being overwhelmed</li>
              </ul>
  
              <h3 className="mt-6 text-xl leading-relaxed animate-text">
                With empathy and guidance, we&apos;ll work together to navigate the
                challenges life throws your way.
              </h3>
              </div>
  
              <button className="mt-12 w-full flex items-center justify-center gap-2 border-t border-black font-semibold px-8 py-4 uppercase hover:bg-[#223614] hover:text-white animate-button animate-text">
                  Work with me <ArrowRightIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>
      <section id="lets-chat" className="w-full bg-[#e5e0da] px-4 py-20">
        <div className="mx-auto w-full max-w-6xl">
          <div className="flex flex-col-reverse gap-12 md:grid md:grid-cols-2 md:items-center ">
            
          <div className="ml-5 w-fit mx-auto flex flex-col items-start ">
              <p className="text-4xl font-medium leading-relaxed animate-text">
                  Hi, I’m Lilac.
              </p>
              <p className="mt-5 max-w-xl leading-relaxed text-xl animate-text">
                  I'm committed to providing a safe and supportive environment where
                  we can explore your thoughts, feelings, and behaviors. With empathy
                  and guidance, we'll work together to navigate the challenges life
                  throws your way.
              </p>
  
              <button className="mt-12 mx-auto flex items-center justify-center gap-2 border border-black px-8 py-4 uppercase hover:bg-[#223614] hover:text-white animate-text animate-button">
                  Let's Chat <ArrowRightIcon className="h-5 w-5" />
              </button>
          </div>
  
  
  
            <div className="w-full flex  items-center justify-center md:justify-end ">
              <div className="relative w-full max-w-sm mr-12">
                
                <div className="relative mx-auto flex items-center justify-center aspect-[4/6] w-[54%] md:w-[94%] overflow-hidden rounded-t-full rounded-b-none animate-image">
                  <Image
                    src="/daiga-ellaby-Ct6LBZHaOSc-unsplash.jpg"
                    alt="Lilac therapy space"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
  
                <div className="absolute md:-bottom-8 md:-right-10 -bottom-8 right-16 h-28 w-28 overflow-hidden rounded-full border border-black/10 bg-white md:h-50 md:w-50 animate-image">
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
      <section id="faq" className="w-full  px-4 py-20">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div className="w-full flex justify-center md:justify-end mr-20">
            <div className="w-[25%] md:w-[50%] max-w-md overflow-hidden rounded-t-full rounded-b-none">
              <div className="relative aspect-[4/6] w-full animate-image">
                <Image
                  src="/myxa69-APKZU4NJcgs-unsplash.jpg"
                  alt="FAQ section image"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="w-full px-10 ">
            <h2 className="text-5xl font-medium animate-text">FAQs</h2>

            <div className="mt-8 border-t border-black/15">
              {faqs.map((item) => {
                const isOpen = openId2 === item.id;

                return (
                  <div key={item.id} className="border-b border-black/15">
                    <button
                      type="button"
                      onClick={() => toggle2(item.id)}
                      className="w-full py-2 text-left  animate-text"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-8">
                        <div className={`plus-icon h-12 w-12 ${isOpen ? 'open' : ''} text-gray-900 flex-shrink-0`}></div>
                        <span className="text-4xl font-medium animate-text">
                          {item.q}
                        </span>
                      </div>
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-200 ${
                        isOpen ? "max-h-40 pb-6" : "max-h-0"
                      }`}
                    >
                      <p className="pl-9 leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      </section>
      <section id="my-pro-bg" className="w-full bg-[#e5e0da] px-4 py-20">
            <div className="mx-auto w-full sm:max-w-xl px-10">
              <h1 className="text-4xl font-semibold text-center">My Professional Background</h1>
      
              <div className="mt-10 border-t border-black/20">
                {items.map((item) => {
                  const isOpen = openId === item.id;
      
                  return (
                    <div key={item.id} className="border-b border-black/20 ease-in-out duration-600">
                      <button
                        type="button"
                        onClick={() => toggle(item.id)}
                        className="w-full py-6 flex items-center justify-between text-left animate-text"
                        aria-expanded={isOpen}
                      >
                        <span className="text-xl font-medium">{item.title}</span>

                        <div className={`plus-icon h-6 w-6 ${isOpen ? 'open' : ''}`}></div>
                      </button>
      
                      <div
                        className={`overflow-hidden transition-all duration-600 ${
                          isOpen ? "max-h-40 pb-6" : "max-h-0"
                        }`}
                      >
                        <p className="max-w-3xl mx-20 text-base leading-relaxed text-black/80">
                          {item.content}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
      </section>
      <section id="get-started" className="w-full bg-[#7e7b46] px-4 py-30">
            <div className="mx-auto max-w-6xl text-white">
              <div className="flex flex-col items-center gap-14">
                <h1 className="text-3xl font-semibold animate-text">Get started today.</h1>
      
                <div className="lg:max-w-md text-center animate-text">
                  <p className="text-lg md:text-xl leading-relaxed">
                    Ready to take the first step towards a happier, healthier you?
                  </p>
                  <p className="text-lg md:text-xl leading-relaxed">
                    Contact me to book your first session. I look forward to starting this therapeutic
                    journey with you.
                  </p>
                </div>
      
                <button className="mt-2 flex items-center gap-2 border border-white px-8 py-4 uppercase hover:bg-white hover:text-[#7e7b46] animate-button animate-text">
                  Get in Touch <ArrowRightIcon className="h-5 w-5" />
                </button>
              </div>
            </div>
      </section>
      <section id="contact" className="w-full px-10 py-14">
      <div className="mx-auto">
        <div className="grid gap-12 md:grid-cols-[1.4fr_0.5fr_0.4fr]">
          <div className="space-y-4 animate-text">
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
          <div className="space-y-4 md:justify-self-end animate-text">
            <h3 className="text-2xl font-semibold uppercase tracking-widest">
              Hours
            </h3>
            <div className="grid  gap-x-8 text-xl">
              <p className="leading-relaxed">Monday – Friday</p>
              <p className="leading-relaxed ">10am – 6pm</p>
            </div>
          </div>
          <div className="space-y-4 md:justify-self-end md:text-right animate-text">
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
      <section id="footer" className='w-full'>
      <div className='bottom-0 left-0 p-2 right-0 flex flex-col items-center justify-center gap-4 bg-[#e5e0da] animate-text'>
        <div className='flex flex-col items-center justify-center gap-4 sm:mt-8'>
            <h1 className='text-lg underline text-center'>Privacy & Cookies Policy   Good Faith Estimate   Website Terms & Conditions   Disclaimer</h1>
            <h1 className='text-lg text-center'>Website Template Credits: <span className='underline'> Go Bloom Creative</span></h1>
        </div>
        <div className='flex flex-col items-center justify-center gap-4 sm:mt-6 mb-2'>
            <h1 className='text-lg text-center'>All Rights Reserved © 2024 Your Business Name Here, LLC.</h1>
        </div>
    </div>
      </section>
    </div>
  )
}

export default page