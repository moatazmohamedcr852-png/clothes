import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-display text-lg tracking-widest uppercase text-foreground mb-4">ATELIER</h3>
            <p className="font-body text-xs text-muted-foreground leading-relaxed">
              Thoughtfully designed essentials for the modern wardrobe. Quality materials, timeless silhouettes.
            </p>
          </div>
          <div>
            <h4 className="font-body text-xs tracking-[0.15em] uppercase text-foreground mb-4">Shop</h4>
            <ul className="space-y-2">
              {[
                { name: "Tops", link: "/?category=tops" },
                { name: "Bottoms", link: "/?category=bottoms" },
                { name: "Outerwear", link: "/?category=outerwear" },
                { name: "Accessories", link: "/?category=accessories" },
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.link} className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-body text-xs tracking-[0.15em] uppercase text-foreground mb-4">Help</h4>
            <ul className="space-y-2">
              {["Shipping & Returns", "Size Guide", "Contact Us", "FAQ"].map((item) => (
                <li key={item}>
                  <Link to="/" className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-body text-xs tracking-[0.15em] uppercase text-foreground mb-4">Newsletter</h4>
            <p className="font-body text-xs text-muted-foreground mb-3">
              Subscribe for early access and exclusive offers.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 bg-secondary text-foreground font-body text-xs px-3 py-2.5 border border-border focus:outline-none focus:border-foreground transition-colors"
              />
              <button className="bg-foreground text-background font-body text-xs tracking-[0.1em] uppercase px-4 py-2.5">
                Join
              </button>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="font-body text-[11px] text-muted-foreground tracking-wide">
            © 2026 ATELIER. All rights reserved.
          </p>
          <Link to="/admin" className="font-body text-[11px] text-muted-foreground hover:text-foreground tracking-wide transition-colors">
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
