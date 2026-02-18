import { Code, Server, Layout, Database, Terminal } from "lucide-react";

const skillCategories = [
  {
    title: "Backend Development",
    icon: Server,
    skills: ["Django", "Django REST Framework", "FastAPI", "Python"],
  },
  {
    title: "Frontend Development",
    icon: Layout,
    skills: ["HTML5 & CSS3", "Bootstrap", "JavaScript", "React (Learning)"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["PostgreSQL", "SQLite", "SQL Fundamentals"],
  },
  {
    title: "Tools & DevOps",
    icon: Terminal,
    skills: ["Git & GitHub", "Docker (Basics)", "Postman", "Linux"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
              Technical Skills
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
            <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
              A comprehensive toolkit focused on building robust, scalable web applications.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="skill-card bg-card rounded-2xl border border-border p-6 hover:shadow-md transition-shadow"
              >
                {/* Category Header */}
                <div className="flex flex-col items-center text-center mb-6">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
                    <category.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-display font-bold text-foreground">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <ul className="space-y-3">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center justify-center gap-2 text-muted-foreground text-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                      <span className="font-medium">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;