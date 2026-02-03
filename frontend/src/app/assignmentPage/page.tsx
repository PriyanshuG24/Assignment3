'use client'
import Image from "next/image";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { items } from "@/types/Assignment.type";
import Card from "@/components/assignmentHome/Card";
import ProfessionalBackground from "@/components/assignmentHome/ProfessionalBackground";
import { useState } from "react";
const page = () => {
    useScrollAnimation();
    const [openAccordion, setOpenAccordion] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setOpenAccordion(openAccordion === index ? null : index);
    };

  return (
    <div>
      <section id='main' className="flex items-center px-4 py-8 my-4 glass">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="flex justify-center md:justify-start order-2 md:order-1">
              <div className="relative w-[280px] md:w-[400px] lg:w-[500px] aspect-[3/4] overflow-hidden rounded-3xl glass-card animate-image">
                <Image
                  src="/Assignment/Dr. Maya Reynolds.png"
                  alt="Dr. Maya Reynolds"
                  fill
                  className="object-cover object-center"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/20 via-transparent to-transparent pointer-events-none"></div>
              </div>
            </div>
            <div className="flex flex-col items-center text-center md:items-start md:text-left order-1 md:order-2 space-y-6">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-dark leading-tight animate-text">
                  Maya Reynolds
                  <span className="block text-3xl md:text-4xl lg:text-5xl text-primary mt-2">Therapy</span>
                </h1>
                
                <p className="text-xl md:text-2xl lg:text-3xl text-dark font-medium animate-text">
                  Find steadiness in a fast world
                </p>
              </div>
              <p className="text-lg md:text-xl lg:text-2xl text-secondary leading-relaxed max-w-2xl animate-text">
                Therapy for anxiety, trauma, and burnout in Santa Monica & across California
              </p>
              <button className="glass-button px-8 py-4 text-lg md:text-xl font-semibold animate-button animate-text group">
                Book a Consultation
                <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>
              <div className="space-y-4 pt-8 border-t border-pink-400 animate-text">
                <div className="text-dark">
                  <h3 className="font-semibold text-lg md:text-xl">Dr. Maya Reynolds, PsyD</h3>
                  <p className="text-secondary">Licensed Clinical Psychologist (Fictional Therapist)</p>
                </div>
                
                <div className="text-dark">
                  <h4 className="font-semibold text-lg md:text-xl mb-2">Office</h4>
                  <p className="text-secondary flex items-center">
                    <span className="mr-2">📍</span>
                    Santa Monica, CA
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
      <section id="get-in-touch" className=" flex items-center px-4 py-8 glass">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col justify-center space-y-6 order-2 lg:order-1">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark leading-tight animate-text">
                Live a more <span className="text-primary">grounded, fulfilling life.</span>
              </h2>
              <div className="space-y-4 text-lg md:text-xl lg:text-2xl text-dark leading-relaxed animate-text">
                <p>
                  Life can feel overwhelming—especially when you're balancing a demanding career, relationships, and your own well-being.
                </p>
                <p>
                  You don't have to navigate anxiety, stress, or burnout alone. I offer a calm, supportive space to help you slow down, feel more regulated, and move forward with clarity.
                </p>
              </div>
              <button className="glass-button px-8 py-4 text-lg md:text-xl font-semibold animate-button animate-text group self-start">
                Get in Touch
                <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>

            </div>
            <div className="flex justify-center lg:justify-end order-1 lg:order-2">
              <div className="relative w-full max-w-md lg:max-w-lg aspect-[4/3] lg:aspect-[3/4] overflow-hidden rounded-3xl glass-card animate-image">
                <Image
                  src="/Assignment/GetInTouch.jpg"
                  alt="Therapy session conversation"
                  fill
                  className="object-cover object-center"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/20 via-transparent to-transparent pointer-events-none"></div>
              </div>
            </div>

          </div>
        </div>
      </section>
      <section id='my-speciality' className=" px-4 py-8 glass  my-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6 animate-text">
              Areas of Specialization
            </h2>
            <p className="text-xl md:text-2xl text-dark max-w-3xl mx-auto animate-text">
              Expert therapeutic support for life's most challenging experiences
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card items={items} />
          </div>
          <div className="text-center mt-16">
            <div className="glass-card p-8 max-w-2xl mx-auto animate-text" style={{animationDelay: '400ms'}}>
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4">
                Ready to begin your healing journey?
              </h3>
              <p className="text-lg text-dark mb-6">
                Take the first step toward a more balanced and fulfilling life.
              </p>
              <button className="glass-button px-8 py-4 text-lg font-semibold animate-button">
                Schedule a Consultation
              </button>
            </div>
          </div>

        </div>
      </section>
      <section id='work-with-me' className=" flex items-center px-4 py-8 glass my-4">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            
            <div className="flex justify-center lg:justify-start order-1 lg:order-1">
              <div className="relative w-full max-w-md lg:max-w-lg aspect-[4/3] lg:aspect-[3/4] overflow-hidden rounded-3xl glass-card animate-image">
                <Image
                  src="/Assignment/WorkWithMe.png"
                  alt="Work with me therapy session"
                  fill
                  className="object-cover object-center"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/20 via-transparent to-transparent pointer-events-none"></div>
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-6 order-2 lg:order-2">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark leading-tight animate-text">
                You don't have to navigate this alone.
              </h2>

              <div className="space-y-4 text-lg md:text-xl lg:text-2xl text-dark leading-relaxed animate-text">
                <p>
                  Feeling overwhelmed, anxious, or exhausted? Therapy provides a supportive space to slow down and reset.
                </p>
                
                <p className="font-semibold text-dark">
                  Many of the adults I work with experience:
                </p>
                
                <ul className="space-y-2 text-dark pl-8">
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Constant worry or overthinking</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Feeling "on edge" or emotionally drained</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Burnout from prolonged stress or pressure</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>Difficulty resting, sleeping, or switching off</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span>A sense of disconnection from themselves</span>
                  </li>
                </ul>
                
                <p className="text-dark leading-tight font-medium">
                  Together, we'll work at a steady pace using evidence-based approaches to help you feel grounded and supported daily.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>
      <section id="faq" className="flex items-center px-4 py-8 glass my-4">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="flex justify-center lg:justify-start order-1 lg:order-1">
              <div className="relative w-full max-w-md lg:max-w-lg aspect-[4/3] lg:aspect-[3/4] overflow-hidden rounded-3xl glass-card animate-image">
                <Image
                  src="/Assignment/FAQ.png"
                  alt="FAQ therapy session"
                  fill
                  className="object-cover object-center"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/20 via-transparent to-transparent pointer-events-none"></div>
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-6 order-2 lg:order-2">

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark leading-tight animate-text">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4 text-lg md:text-xl lg:text-2xl text-dark leading-relaxed animate-text">
                <div className="glass-card rounded-2xl border border-secondary/30 hover:border-primary/50 transition-all duration-300 overflow-hidden">
                  <button
                    onClick={() => toggleAccordion(0)}
                    className="w-full p-6 text-left flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <h3 className="font-semibold text-primary text-xl md:text-2xl">
                      Do you offer in-person and online therapy?
                    </h3>
                    <span className={`text-primary transition-transform duration-300 ${openAccordion === 0 ? 'rotate-180' : ''}`}>
                      ▼
                    </span>
                  </button>
                  <div className={`transition-all duration-700 ease-in-out ${openAccordion === 0 ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                    <p className="px-6 pb-6 text-dark leading-relaxed">
                      Yes. I provide in-person sessions in Santa Monica and secure telehealth across California.
                    </p>
                  </div>
                </div>
                <div className="glass-card rounded-2xl border border-secondary/30 hover:border-primary/50 transition-all duration-300 overflow-hidden">
                  <button
                    onClick={() => toggleAccordion(1)}
                    className="w-full p-6 text-left flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <h3 className="font-semibold text-primary text-xl md:text-2xl">
                      What issues do you commonly work with?
                    </h3>
                    <span className={`text-primary transition-transform duration-300 ${openAccordion === 1 ? 'rotate-180' : ''}`}>
                      ▼
                    </span>
                  </button>
                  <div className={`transition-all duration-700 ease-in-out ${openAccordion === 1 ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                    <p className="px-6 pb-6 text-dark leading-relaxed">
                      I support adults with anxiety, trauma, burnout, chronic stress, and perfectionism-related concerns.
                    </p>
                  </div>
                </div>
                <div className="glass-card rounded-2xl border border-secondary/30 hover:border-primary/50 transition-all duration-300 overflow-hidden">
                  <button
                    onClick={() => toggleAccordion(2)}
                    className="w-full p-6 text-left flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <h3 className="font-semibold text-primary text-xl md:text-2xl">
                      What is your approach to therapy?
                    </h3>
                    <span className={`text-primary transition-transform duration-300 ${openAccordion === 2 ? 'rotate-180' : ''}`}>
                      ▼
                    </span>
                  </button>
                  <div className={`transition-all duration-700 ease-in-out ${openAccordion === 2 ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                    <p className="px-6 pb-6 text-dark leading-relaxed">
                      My approach is warm, collaborative, trauma-informed, and grounded in evidence-based, body-aware practices.
                    </p>
                  </div>
                </div>

              </div>
              <button className="glass-button px-8 py-4 text-lg md:text-xl font-semibold animate-button animate-text group self-start">
                Have More Questions?
                <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>

            </div>

          </div>
        </div>
      </section>
      <section id='my-prof-bg' className="px-4 py-8 glass my-4">
        <div className="max-w-7xl mx-auto">
          <ProfessionalBackground />
        </div>
      </section>
      <section id="get-started" className="px-4 py-16 glass my-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-text">
            <div className="inline-flex items-center justify-center w-16 h-16 glass-button rounded-full mb-4">
              <span className="text-white text-2xl">✨</span>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark leading-tight mb-8 animate-text">
            Ready to <span className="text-primary">begin?</span>
          </h2>

          <div className="space-y-6 text-lg md:text-xl lg:text-2xl text-dark leading-relaxed mb-12 animate-text">
            <p>
              Starting therapy can feel like a <span className="font-semibold text-primary">big step</span>.
            </p>
            <p>
              If you're feeling <span className="underline decoration-purple-300 decoration-2">overwhelmed</span>, 
              <span className="underline decoration-purple-300 decoration-2">anxious</span>, or 
              <span className="underline decoration-purple-300 decoration-2"> burned out</span>, 
              support is available.
            </p>
            <p className="font-medium">
              I offer a thoughtful, steady approach to help you feel more 
              <span className="text-primary font-semibold"> grounded</span> and 
              <span className="text-primary font-semibold"> supported</span>.
            </p>
          </div>

          <button className="glass-button px-10 py-5 text-xl md:text-2xl font-semibold animate-button animate-text group">
            Get Started
            <span className="inline-block ml-3 transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </button>
          <p className="mt-8 text-sm md:text-base text-secondary animate-text" style={{animationDelay: '400ms'}}>
            No pressure. Just support when you're ready.
          </p>
        </div>
      </section>
      <section id="contact" className="px-4 py-16 glass my-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 animate-text">
            <div className="inline-flex items-center justify-center mb-6">
              <div className="w-12 h-0.5 bg-pink-600"></div>
              <div className="w-3 h-3 bg-pink-600 rounded-full mx-3"></div>
              <div className="w-12 h-0.5 bg-pink-600"></div>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark leading-tight mb-4">
              Get in Touch
            </h2>
            <p className="text-xl md:text-2xl text-secondary">
              Taking the first step toward support
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8 animate-text">
              <div className="glass-card p-8 rounded-2xl border border-purple-200/30">
                <h3 className="text-2xl font-semibold text-primary mb-6">
                  Maya Reynolds Therapy
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10  rounded-lg flex items-center justify-center flex-shrink-0">
                      <span>👤</span>
                    </div>
                    <div>
                      <p className="font-medium text-dark">Dr. Maya Reynolds, PsyD</p>
                      <p className="text-secondary">Licensed Clinical Psychologist</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10  rounded-lg flex items-center justify-center flex-shrink-0">
                      <span >📍</span>
                    </div>
                    <div>
                      <p className="font-medium text-dark">Santa Monica, California</p>
                      <p className="text-secondary">123th Street 45 W, Santa Monica, CA 90401</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10  rounded-lg flex items-center justify-center flex-shrink-0">
                      <span >💻</span>
                    </div>
                    <div>
                      <p className="font-medium text-dark">Session Options</p>
                      <p className="text-secondary">In-person & secure telehealth</p>
                      <p className="text-secondary text-sm">Available for clients throughout California</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span >🎯</span>
                    </div>
                    <div>
                      <p className="font-medium text-dark">Areas of Support</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="px-3 py-1 bg-purple-soft/50 rounded-full text-sm text-dark">Anxiety</span>
                        <span className="px-3 py-1 bg-purple-soft/50 rounded-full text-sm text-dark">Trauma</span>
                        <span className="px-3 py-1 bg-purple-soft/50 rounded-full text-sm text-dark">Burnout</span>
                        <span className="px-3 py-1 bg-purple-soft/50 rounded-full text-sm text-dark">Stress</span>
                        <span className="px-3 py-1 bg-purple-soft/50 rounded-full text-sm text-dark">Perfectionism</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="glass-card p-6 rounded-2xl border border-purple-200/30">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10  rounded-lg flex items-center justify-center">
                    <span >🏠</span>
                  </div>
                  <h4 className="text-lg font-semibold text-primary">Office Environment</h4>
                </div>
                <p className="text-dark">
                  A quiet, private, and calming space designed to help you feel grounded and supported during your sessions.
                </p>
              </div>
            </div>
            <div className="animate-text" style={{animationDelay: '200ms'}}>
              <div className="glass-card p-8 rounded-2xl border border-purple-200/30">
                <h3 className="text-2xl font-semibold text-primary mb-6">
                  Schedule a Consultation
                </h3>
                
                <p className="text-dark mb-8">
                  Taking the first step is simple. Fill out the form below, and I'll get back to you within 24-48 hours.
                </p>

                <form className="space-y-6">
                  <div>
                    <label className="block text-dark font-medium mb-2">Full Name *</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-xl border border-purple-200/50 bg-white/50 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-dark font-medium mb-2">Email Address *</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 rounded-xl border border-purple-200/50 bg-white/50 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-dark font-medium mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 rounded-xl border border-purple-200/50 bg-white/50 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div>
                    <label className="block text-dark font-medium mb-2">What brings you to therapy? *</label>
                    <textarea 
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-purple-200/50 bg-white/50 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all resize-none"
                      placeholder="Share a bit about what you're hoping to work on..."
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-dark font-medium mb-2">Preferred Session Type</label>
                    <div className="grid grid-cols-2 gap-4">
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input type="radio" name="session-type" className="text-primary" />
                        <span className="text-dark">In-person</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input type="radio" name="session-type" className="text-primary" />
                        <span className="text-dark">Telehealth</span>
                      </label>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full glass-button px-8 py-4 text-lg font-semibold animate-button group"
                  >
                    Send Message
                    <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </button>
                </form>

                <p className="text-sm text-secondary mt-6 text-center">
                  Your information is kept confidential and secure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="office" className="px-4 py-16 glass my-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 animate-text">
            <div className="inline-flex items-center justify-center mb-6">
              <div className="w-12 h-0.5 bg-pink-600"></div>
              <div className="w-3 h-3 bg-pink-600 rounded-full mx-3"></div>
              <div className="w-12 h-0.5 bg-pink-600"></div>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark leading-tight mb-4">
              My Office
            </h2>
            <p className="text-xl md:text-2xl text-secondary">
              A calm, grounding space for your healing journey
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 mb-12">
            <div className="relative aspect-[2/1]  overflow-hidden rounded-3xl glass-card animate-image">
              <Image
                src="/Assignment/office1.jpeg"
                alt="Therapy office interior with natural light"
                fill
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/20 via-transparent to-transparent pointer-events-none"></div>
            </div>
            <div className="relative aspect-[2/1]  overflow-hidden rounded-3xl glass-card animate-image" style={{animationDelay: '200ms'}}>
              <Image
                src="/Assignment/office2.jpeg"
                alt="Comfortable therapy seating area"
                fill
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/20 via-transparent to-transparent pointer-events-none"></div>
            </div>
          </div>
          <div className="max-w-4xl mx-auto text-center animate-text" style={{animationDelay: '400ms'}}>
            <div className="glass-card p-8 rounded-2xl border border-secondary/30">
              <h3 className="text-2xl md:text-3xl font-semibold text-primary mb-6">
                Santa Monica Healing Space
              </h3>
              
              <div className="space-y-4 text-lg md:text-xl text-dark leading-relaxed">
                <p>
                  My Santa Monica office is a <span className="font-semibold text-primary">quiet, private space</span> designed to feel calm and grounding. Natural light, comfortable seating, and a simple environment help clients feel at ease.
                </p>
                
                <p className="font-medium">
                  In-person sessions are available in Santa Monica, with <span className="text-primary font-semibold">secure telehealth</span> offered across California.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 glass-button rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">☀️</span>
                  </div>
                  <h4 className="font-semibold text-dark mb-2">Natural Light</h4>
                  <p className="text-secondary text-sm">Bright, airy space for comfort</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 glass-button rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl">🪑</span>
                  </div>
                  <h4 className="font-semibold text-dark mb-2">Comfortable Seating</h4>
                  <p className="text-secondary text-sm">Relaxed environment for sessions</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 glass-button  rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-white text-2xl">🔒</span>
                  </div>
                  <h4 className="font-semibold text-dark mb-2">Private & Secure</h4>
                  <p className="text-secondary text-sm">Confidential space for healing</p>
                </div>
              </div>
              <div className="mt-8">
                <button className="glass-button px-8 py-4 text-lg font-semibold animate-button group">
                  Visit the Office
                  <span className="inline-block ml-2 transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="footer" className="glass bg-dark/95 text-white px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col justify-start items-start md:flex-row md:justify-between md:items-center gap-8 mb-8">
            <div className="space-y-4 md:w-[25%]">
              <h3 className="text-xl font-semibold text-dark">Maya Reynolds Therapy</h3>
              <p className="text-secondary leading-relaxed">
                Providing compassionate, evidence-based therapy for adults in Santa Monica and throughout California.
              </p>
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 glass-button rounded-lg flex items-center justify-center">
                  <span className="text-secondary text-md">📍</span>
                </div>
                <span className="text-secondary">Santa Monica, CA</span>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-dark">Quick Links</h4>
              <ul className="space-y-2 text-secondary">
                <li>
                  <a href="#main" >
                    Home
                  </a>
                </li>
                <li>
                  <a href="#my-speciality" >
                    Specializations
                  </a>
                </li>
                <li>
                  <a href="#faq" >
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#contact" >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-4 ">
              <h4 className="text-lg font-semibold text-dark">Legal & Resources</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-secondary ">
                    Privacy & Cookies Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-secondary ">
                    Good Faith Estimate
                  </a>
                </li>
                <li>
                  <a href="#" className="text-secondary ">
                    Website Terms & Conditions
                  </a>
                </li>
                <li>
                  <a href="#" className="text-secondary ">
                    Disclaimer
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-purple-400/30 mb-8"></div>
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-dark">
                All Rights Reserved 2026 Solace Therapy, LLC
              </p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-dark text-sm">
                Website Template Credits: 
                <a 
                  href="https://gobloomcreative.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-dark  ml-1"
                >
                  Go Bloom Creative
                </a>
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-purple-400/30">
            <p className="text-dark text-sm text-center leading-relaxed">
              <strong>Disclaimer:</strong> This website is for informational purposes only and does not constitute a therapeutic relationship. 
              If you are experiencing a mental health emergency, please call 911 or go to your nearest emergency room.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default page