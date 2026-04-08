import { Leaf, MapPin, MessageCircle } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer id="contact" className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-nutri-green flex items-center justify-center">
                <Leaf className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="font-heading font-bold text-lg">
                  NutriNest
                </span>
                <p className="text-[10px] text-background/60 font-body leading-none">
                  Premium Dry Fruits
                </p>
              </div>
            </div>
            <p className="text-sm text-background/70 font-body leading-relaxed max-w-xs mb-6">
              Bringing you the finest farm-fresh dry fruits at wholesale prices.
              Direct sourcing, zero compromises on quality.
            </p>
            <a
              href="https://wa.me/917404254941"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-500 hover:bg-green-600 text-white text-sm font-semibold font-body transition-colors"
              data-ocid="footer.whatsapp.button"
            >
              <SiWhatsapp className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wide text-background/50 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "#home" },
                { label: "Shop", href: "#shop" },
                { label: "About Us", href: "#about" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-background/70 hover:text-background transition-colors font-body"
                    data-ocid="footer.nav.link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wide text-background/50 mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://wa.me/917404254941"
                  className="flex items-center gap-2 text-sm text-background/70 hover:text-background transition-colors font-body"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="footer.contact.whatsapp"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  +91 74042 54941
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-background/70 font-body">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                India — Direct Farm Sourcing
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-background/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-background/50 font-body">
            © {year} NutriNest. All rights reserved.
          </p>
          <p className="text-xs text-background/50 font-body">
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-background/80 transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
