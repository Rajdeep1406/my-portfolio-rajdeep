const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 bg-foreground text-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/70">
            © {currentYear} Rajdeep Kumar. All rights reserved.
          </p>
          <p className="text-sm text-background/70">
            Built with <span className="text-primary">React</span> &{" "}
            <span className="text-primary">Django</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
