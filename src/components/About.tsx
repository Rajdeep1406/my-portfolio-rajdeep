import { MapPin, Mail, Briefcase, User, GraduationCap } from "lucide-react";

const infoCards = [
  {
    icon: MapPin,
    label: "Location",
    value: "Greater Noida, UP",
  },
  {
    icon: Mail,
    label: "Email",
    value: "rajdeepk5413@gmail.com",
  },
  {
    icon: GraduationCap,
    label: "Education",
    value: "B.Tech CSE (NIET)",
  },
  {
    icon: Briefcase,
    label: "Status",
    value: "Open to Work",
  },
];

const skills = [
  { name: "Python & Django", description: "Backend logic & APIs" },
  { name: "REST Framework", description: "JWT Auth & Serialization" },
  { name: "Database Design", description: "PostgreSQL & SQLite" },
  { name: "Full Stack", description: "Integration with Frontend" },
];

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left Column - Bio */}
            <div className="space-y-8">
              <p className="text-muted-foreground text-lg leading-relaxed">
                I am a Computer Science undergraduate at **Noida Institute of Engineering and Technology**. 
                <br /><br />
                My core expertise lies in **Python** and **Django**, where I build secure, scalable backend systems. I am passionate about bridging the gap between complex backend logic and user-friendly frontends. Currently, I am expanding my skills in **FastAPI** and modern UI frameworks to become a complete Full Stack Developer.
              </p>

              {/* Info Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {infoCards.map((card) => (
                  <div
                    key={card.label}
                    className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border hover:border-primary/30 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <card.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{card.label}</p>
                      <p className="font-medium text-foreground text-sm">{card.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Core Competencies */}
            <div className="space-y-6">
              <h3 className="text-xl font-display font-semibold text-foreground mb-6">
                Technical Focus
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="skill-card p-6 rounded-2xl border-2 border-primary/20 bg-card hover:border-primary/40 text-center transition-all hover:-translate-y-1"
                  >
                    <h4 className="font-display font-semibold text-primary text-lg mb-2">
                      {skill.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;