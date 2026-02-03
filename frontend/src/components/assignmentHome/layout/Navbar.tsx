"use client"

import React, { useState,useEffect } from 'react'
import { Menu, X, ChevronRight } from 'lucide-react'
import Image from 'next/image'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const menuItems = [
    { name: 'About', href: '#about' },
    { name: 'Specialties', href: '#specialties' },
    { name: 'Office', href: '#office' }
  ]

  useEffect(() => {
      const handleScroll = () => {
        const currentScrollY = window.scrollY;
  
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
  
        setLastScrollY(currentScrollY);
      };
  
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

  return (
    <>
      <header className={`glass sticky top-0 z-40 px-6 py-4 transition-transform duration-600 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <nav className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <Image
              src="/Assignment/Logo.png"
              alt="Solace Logo"
              width={40}
              height={40}
              className="mr-2"
            />
            <span className="text-2xl font-bold text-purple-dark uppercase">
              Solace
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-purple-dark hover:text-purple-primary transition-colors duration-200 font-medium"
              >
                {item.name}
              </a>
            ))}
            <button className="glass-button px-6 py-2">
              Get Started
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(true)}
            className="md:hidden p-2 rounded-lg glass-button"
          >
            <Menu className="w-6 h-6 text-white" />
          </button>
        </nav>
      </header>
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-glass-pattern">
          <div className="relative min-h-screen flex flex-col">
            {/* Close Button */}
            <div className="absolute top-4 right-4">
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-3 rounded-full glass-button"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>
            <div className="flex-1 flex items-center justify-center px-6">
              <div className="w-full max-w-md space-y-6">
                <div className="text-center mb-12">
                  <div className="flex items-center justify-center mb-4">
                    <Image
                      src="/Assignment/Logo.png"
                      alt="Solace Logo"
                      width={50}
                      height={50}
                      className="mr-3"
                    />
                    <h1 className="text-4xl font-bold text-purple-dark uppercase">
                      Solace
                    </h1>
                  </div>
                  <p className="text-purple-dark">
                    Navigate through sections
                  </p>
                </div>
                <nav className="space-y-4">
                  {menuItems.map((item, index) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="group flex items-center justify-between p-4 rounded-xl glass-card hover:bg-purple-light/20 transition-all duration-1000 cursor-pointer"
                      style={{
                        animationDelay: `${index * 100}ms`
                      }}
                    >
                      <span className="text-xl font-medium text-purple-dark group-hover:text-purple-primary transition-colors">
                        {item.name}
                      </span>
                      <ChevronRight className="w-5 h-5 text-purple-primary group-hover:text-purple-primary transition-all duration-1000 group-hover:translate-x-1" />
                    </a>
                  ))}
                </nav>
                <div className="pt-6">
                  <button 
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full glass-button px-8 py-4 text-lg font-semibold"
                  >
                    Get Started
                  </button>
                </div>
                <div className="text-center pt-8">
                  <p className="text-purple-secondary text-sm">
                    2026 Solace. All rights reserved.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar