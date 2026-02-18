import { Mail, Linkedin, Github, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "rajdeepk5413@gmail.com",
    href: "mailto:rajdeepk5413@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/Rajdeep",
    href: "https://www.linkedin.com/in/rajdeep-kumar-196343329/",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/Rajdeep",
    href: "https://github.com/Rajdeep1406",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-20 lg:py-32 bg-primary relative overflow-hidden">
      <div className="geometric-dots absolute inset-0 opacity-10 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-4">
            Let's Connect
          </h2>
          <div className="w-20 h-1 bg-primary-foreground/30 mx-auto rounded-full mb-8" />
          <p className="text-primary-foreground/80 text-lg sm:text-xl max-w-2xl mx-auto mb-12">
            I am actively looking for **Full Stack Development** opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            {contactLinks.map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.label !== "Email" ? "_blank" : undefined}
                rel={contact.label !== "Email" ? "noopener noreferrer" : undefined}
                className="group bg-primary-foreground/10 hover:bg-primary-foreground/20 backdrop-blur-sm rounded-2xl p-6 transition-all duration-300 border border-primary-foreground/10 hover:border-primary-foreground/30 hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-xl bg-primary-foreground/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <contact.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-primary-foreground mb-1">
                  {contact.label}
                </h3>
                <p className="text-primary-foreground/70 text-sm truncate">{contact.value}</p>
              </a>
            ))}
          </div>

          <Button
            size="lg"
            variant="secondary"
            className="font-semibold gap-2 text-base px-8"
            asChild
          >
            <a href="mailto:rajdeepk5413@gmail.com">
              <Send className="w-5 h-5" />
              Say Hello
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;