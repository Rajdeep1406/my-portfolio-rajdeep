import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
// Ensure you have a profile photo at this path or update the import
import profilePhoto from "@/assets/profile-photo.jpg"; 

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-hero-start to-hero-end pt-20 overflow-hidden"
    >
      {/* Geometric decorations */}
      <div className="geometric-circle w-32 h-32 top-24 right-[40%] opacity-30" />
      <div className="geometric-circle w-48 h-48 bottom-32 right-[20%] opacity-20" />
      <div className="geometric-dots absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <p className="text-primary-foreground/70 uppercase tracking-[0.3em] text-sm font-medium mb-4">
              Hello, I am
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-primary-foreground mb-4 leading-tight">
              Rajdeep Kumar
            </h1>
            <p className="text-xl sm:text-2xl text-primary-foreground/90 font-medium mb-6">
              Full Stack Developer | Python & Django
            </p>
            <p className="text-primary-foreground/80 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              I build end-to-end web applications using **Python** and **Django** — from secure REST APIs to responsive frontends. Passionate about scalable systems, clean architecture, and delivering user-centric solutions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                variant="secondary"
                className="font-semibold gap-2 text-base px-8"
                asChild
              >
                <a href="#projects">
                  View Projects
                  <ArrowRight className="w-5 h-5" />
                </a>
              </Button>
              <Button
                size="lg"
                className="font-semibold gap-2 text-base px-8 bg-primary text-primary-foreground hover:bg-primary/90"
                asChild
              >
                <a href="#contact">
                  <Mail className="w-5 h-5" />
                  Contact Me
                </a>
              </Button>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="relative flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary-foreground/10 rounded-full blur-xl" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary-foreground/20 profile-glow">
                <img
                  src={profilePhoto}
                  alt="Rajdeep Kumar"
                  className="w-full h-80%+ object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curved Separator */}
      <div className="hero-curve">
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C57.1,118.92,156.63,69.08,321.39,56.44Z"
            className="shape-fill"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;