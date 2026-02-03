import React from "react";
import { professionalBackgroundData } from "@/types/Assignment.type";

const ProfessionalBackground = () => {
  return (
    <div className="space-y-10">
      <div className="text-center animate-text">
        <div className="inline-flex items-center justify-center mb-6">
              <div className="w-12 h-0.5 bg-pink-600"></div>
              <div className="w-3 h-3 bg-pink-600 rounded-full mx-3"></div>
              <div className="w-12 h-0.5 bg-pink-600"></div>
            </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-dark">
          My Professional Background
        </h2>
        <div className="mt-4 text-primary text-sm uppercase tracking-widest font-medium">
          Credentials & Expertise
        </div>
      </div>
      <div className="space-y-3">
        {professionalBackgroundData.map((section, index) => (
          <div
            key={section.title}
            className="animate-text group"
            style={{ animationDelay: `${index * 120}ms` }}
          >
            <div className="flex items-center mb-3">
              <div className="w-8 h-8 glass-button rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300">
                <span className="text-white text-sm font-bold">
                  {section.title.charAt(0)}
                </span>
              </div>
              <h3 className="text-lg md:text-xl font-medium text-gray-800 uppercase tracking-wide">
                {section.title.slice(1,)}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2   px-6 py-4  ">
              {section.items.map((item, i) => (
                <React.Fragment key={i}>
                  <span
                    className="text-dark text-base md:text-lg glass-input p-2 font-medium hover:text-primary transition-colors duration-300"
                  >
                    {item}
                  </span>
                  {i < section.items.length - 1 && (
                    <span className="text-accent text-base md:text-lg hover:text-primary transition-colors duration-300">•</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="text-center animate-text" style={{animationDelay: '600ms'}}>
        <div className="inline-flex items-center justify-center">
          <div className="w-8 h-0.5 bg-gradient-to-r from-primary to-secondary"></div>
          <div className="w-2 h-2 bg-gradient-to-r from-primary to-secondary rounded-full mx-2"></div>
          <div className="w-8 h-0.5 bg-gradient-to-r from-primary to-secondary"></div>
        </div>
      </div>

    </div>
  );
};

export default ProfessionalBackground;
