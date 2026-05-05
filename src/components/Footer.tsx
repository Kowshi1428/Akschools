import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-background">
    <div className="container mx-auto section-padding">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl mb-4 text-accent">AK Kids School</h3>
          <p className="text-sm opacity-80 font-body">
            Nurturing young minds since 1995. Where every child's dream takes flight with love, learning, and laughter.
          </p>
        </div>
        <div>
          <h4 className="font-heading text-lg mb-4 text-accent">Quick Links</h4>
          <div className="space-y-2 text-sm opacity-80">
            {["/about", "/academics", "/gallery", "/contact"].map((p) => (
              <Link key={p} to={p} className="block hover:text-accent transition-colors capitalize">
                {p.slice(1)}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-heading text-lg mb-4 text-accent">Contact</h4>
          <div className="space-y-3 text-sm opacity-80">
            <p className="flex items-center gap-2"><MapPin size={16} /> 123 School Lane, Education City</p>
            <p className="flex items-center gap-2"><Phone size={16} /> +91 98765 43210</p>
            <p className="flex items-center gap-2"><Mail size={16} /> info@akkidsschool.in</p>
          </div>
        </div>
      </div>
      <div className="border-t border-background/20 mt-8 pt-6 text-center text-sm opacity-60">
        © 2025 AK Kids School. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
