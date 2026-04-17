import { FlaskConical } from "lucide-react";

const Footer = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-foreground py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="gradient-primary rounded-lg p-2">
                <FlaskConical className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-primary-foreground">PRAVI</span>
            </div>
            <p className="text-sm text-primary-foreground/50 leading-relaxed">
              Pioneering biotechnology solutions for a healthier, more sustainable future.
            </p>
          </div>

          {[
            { title: "Quick Links", links: [{ label: "Home", id: "home" }, { label: "About", id: "about" }, { label: "Products", id: "products" }, { label: "Research", id: "research" }] },
            { title: "Company", links: [{ label: "Quality", id: "quality" }, { label: "Contact", id: "contact" }, { label: "Careers", id: "contact" }, { label: "Sustainability", id: "about" }] },
            { title: "Products", links: [{ label: "Enzymes", id: "products" }, { label: "Probiotics", id: "products" }, { label: "Nutraceuticals", id: "products" }, { label: "Research Chemicals", id: "products" }] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-primary-foreground mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollTo(link.id)}
                      className="text-sm text-primary-foreground/50 hover:text-secondary transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/40">
            © {new Date().getFullYear()} Pravi Biotechnologies. All rights reserved.
          </p>
          <div className="flex gap-4">
            {["LinkedIn", "Twitter", "Facebook"].map((s) => (
              <a key={s} href="#" className="text-xs text-primary-foreground/40 hover:text-secondary transition-colors">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
