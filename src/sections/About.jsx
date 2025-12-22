import { useRef } from "react";
import Card from "../components/Card";
import { Globe } from "../components/globe";
import CopyEmailButton from "../components/CopyEmailButton";
import { Frameworks } from "../components/Frameworks";
import { certifications } from "../constants";

const About = () => {
  const grid2Container = useRef();
  return (
    <section className="c-space section-spacing" id="about">
      <h2 className="text-heading">About Me</h2>
      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
        {/* Grid 1 */}
        <div className="grid-default-color grid-1 relative flex items-center justify-center px-4 py-8 md:py-12">
          {/* Background Image */}
          <img
            src="assets/coding-pov.png"
            alt="Background Illustration"
            className="absolute inset-0 w-full h-full object-cover opacity-90"
          />

          {/* Dark overlay (optional for text readability) */}
          <div className="absolute inset-0 bg-black/30"></div>

          {/* Text Content */}
          <div className="relative z-10 max-w-3xl text-center md:text-left">
            <p className="headtext text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white break-words">
              Hi, I'm Prajwal Prasad
            </p>
            <p className="subtext mt-4 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed text-gray-100">
              Salesforce Developer with 5+ years building Apex, LWC, Flow, and multi-cloud integrations for enterprise CRM systems. Improved automation reliability and data throughput, reduced processing time by 20–40%, and delivered API-first architectures and CI/CD pipelines supporting 50K+ program providers and high-volume state clients. 6× Salesforce Certified professional specializing in Lightning Web Components, Platform Events, and scalable Salesforce solutions.
            </p>
          </div>
        </div>

        {/* Grid 2 */}
        <div className="grid-default-color grid-2">
          <div className="flex flex-col w-full p-4 sm:p-6">
            <p className="text-2xl sm:text-3xl lg:text-4xl text-gold mb-2 sm:mb-4">Skills</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-10 gap-y-4 justify-items-center">
              <div className="w-24 sm:w-28 lg:w-32 h-10 sm:h-12 flex items-center justify-center 
                      text-sm sm:text-base lg:text-lg text-center rounded-full ring ring-gold/50 
                      font-extralight bg-black/80 border border-gold/30 text-gold tracking-wide">
                Apex
              </div>
              <div className=" w-24 sm:w-28 lg:w-32 h-10 sm:h-12 flex items-center justify-center 
                      text-sm sm:text-base lg:text-lg text-center rounded-full ring ring-gold/50 
                      font-extralight bg-black/80 border border-gold/30 text-gold tracking-wide">
                LWC
              </div>
              <div className=" w-24 sm:w-28 lg:w-32 h-10 sm:h-12 flex items-center justify-center 
                      text-sm sm:text-base lg:text-lg text-center rounded-full ring ring-gold/50 
                      font-extralight bg-black/80 border border-gold/30 text-gold tracking-wide">
                Flow
              </div>
              <div className=" w-24 sm:w-28 lg:w-32 h-10 sm:h-12 flex items-center justify-center 
                      text-sm sm:text-base lg:text-lg text-center rounded-full ring ring-gold/50 
                      font-extralight bg-black/80 border border-gold/30 text-gold tracking-wide">
                SOQL
              </div>
              <div className=" w-24 sm:w-28 lg:w-32 h-10 sm:h-12 flex items-center justify-center 
                      text-sm sm:text-base lg:text-lg text-center rounded-full ring ring-gold/50 
                      font-extralight bg-black/80 border border-gold/30 text-gold tracking-wide">
                REST API
              </div>
              <div className=" w-24 sm:w-28 lg:w-32 h-10 sm:h-12 flex items-center justify-center 
                      text-sm sm:text-base lg:text-lg text-center rounded-full ring ring-gold/50 
                      font-extralight bg-black/80 border border-gold/30 text-gold tracking-wide">
                Gearset
              </div>
              <div className="w-24 sm:w-28 lg:w-32 h-10 sm:h-12 flex items-center justify-center 
                      text-sm sm:text-base lg:text-lg text-center rounded-full ring ring-gold/50 
                      font-extralight bg-black/80 border border-gold/30 text-gold tracking-wide">
                SFDX
              </div>
              <div className="w-24 sm:w-28 lg:w-32 h-10 sm:h-12 flex items-center justify-center 
                      text-sm sm:text-base lg:text-lg text-center rounded-full ring ring-gold/50 
                      font-extralight bg-black/80 border border-gold/30 text-gold tracking-wide">
                Platform Events
              </div>
            </div>
          </div>
        </div>
        {/* Grid 3 */}
        <div className="grid-black-color grid-3">
          <div className="z-10 w-[50%]">
            <p className="headtext">Time Zone</p>
            <p className="subtext">
              I'm based in Austin, TX, and open to remote work worldwide
            </p>
          </div>
          <figure className="absolute left-[30%] top-[10%]">
            <Globe />
          </figure>
        </div>
        {/* Grid 4 */}
        <div className="grid-special-color grid-4">
          <div className="flex flex-col items-center justify-center gap-4 size-full">
            <p className="text-center !text-black headtext">
              Do you want to start a project together?
            </p>
            <CopyEmailButton />
          </div>
        </div>
        {/* Grid 5 */}
        <div className="grid-default-color grid-5">
          <div className="z-10 w-[50%]">
            <p className="headtext">Tech Stack</p>
            <p className="subtext">
              I specialize in a variety of languages, frameworks, and tools that
              allow me to build robust and scalable applications
            </p>
          </div>
          <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
            <Frameworks />
          </div>
        </div>
        {/* Grid 6 - Certifications */}
        <div className="grid-default-color grid-6 mb-4 sm:mb-6">
          <div className="flex flex-col w-full h-full p-4 sm:p-5 md:p-6">
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-gold mb-3 sm:mb-4 font-bold">
              Certifications
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-center gap-2.5 sm:gap-3 p-3 sm:p-4 rounded-lg bg-black/60 border border-gold/30 hover:border-gold/60 hover:bg-black/80 transition-all duration-200 group"
                >
                  <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-shadow">
                    <span className="text-white text-sm sm:text-base font-bold">SF</span>
                  </div>
                  <p className="text-sm sm:text-base md:text-lg text-white font-medium leading-tight flex-1">
                    {cert.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
