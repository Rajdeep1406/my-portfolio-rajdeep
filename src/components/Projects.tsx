import { ExternalLink, Code2, Lightbulb, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "Personal Expense Tracker",
    subtitle: "Full Stack Application (2025)",
    tech: ["Django REST", "JWT Auth", "React", "PostgreSQL"],
    problem:
      "Managing personal finances requires a secure, accessible tool to track income and expenses in real-time.",
    highlights: [
      "Built a robust backend with Django REST Framework",
      "Implemented secure JWT Authentication",
      "Real-time data validation & categorization",
      "Responsive frontend for seamless user interaction",
    ],
    learned:
      "Mastered API-first design, secure session management, and full-stack integration patterns.",
  },
  {
    title: "DevBlog Platform",
    subtitle: "Multi-User Blogging System (2025)",
    tech: ["Django", "MVT Architecture", "Bootstrap", "PostgreSQL"],
    problem:
      "Need for a community platform where developers can share technical articles with rich interaction features.",
    highlights: [
      "Utilized Django's MVT architecture for clean logic",
      "Integrated nested commenting system",
      "Optimized static file handling & performance",
      "Mobile-first design using Bootstrap",
    ],
    learned:
      "Deepened knowledge of relational database modeling (PostgreSQL) and Django's template engine.",
  },
  {
    title: "Automated File Organizer",
    subtitle: "Python Automation Utility (2024)",
    tech: ["Python", "OS Library", "File I/O", "Automation"],
    problem:
      "Manual file organization in download folders is time-consuming and prone to clutter.",
    highlights: [
      "Developed logic to detect file extensions automatically",
      "Categorizes files into specific directories (Images, Docs, etc.)",
      "Reduces manual sorting time significantly",
      "Clean, efficient Python scripting",
    ],
    learned:
      "Enhanced Python scripting skills and understanding of OS-level file system operations.",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
            <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
              A selection of projects demonstrating my expertise in **Python**, **Django**, and **Full Stack Development**.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="project-card bg-card rounded-2xl border border-border overflow-hidden flex flex-col hover:shadow-lg transition-all duration-300"
              >
                {/* Card Header */}
                <div className="p-6 pb-4 border-b border-border bg-primary/5">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-xs font-medium text-primary uppercase tracking-wide">
                      Project {index + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-foreground mb-1">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm font-medium">
                    {project.subtitle}
                  </p>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col">
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tech.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="text-xs font-medium bg-secondary text-secondary-foreground"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Problem */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold text-foreground">
                        The Challenge
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.problem}
                    </p>
                  </div>

                  {/* Highlights */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Wrench className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold text-foreground">
                        Key Implementation
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="text-sm text-muted-foreground flex items-start gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Learned */}
                  <div className="mt-auto pt-4 border-t border-border bg-muted/20 -mx-6 -mb-6 p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Code2 className="w-4 h-4 text-primary" />
                      <span className="text-sm font-semibold text-foreground">
                        Takeaway
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground italic">
                      "{project.learned}"
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;