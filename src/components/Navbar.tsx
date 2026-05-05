import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/academics", label: "Academics" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur border-b border-border shadow-sm">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="AK Kids School" width={40} height={40} />
          <div>
            <span className="font-heading text-lg text-primary">AK Kids School</span>
            <p className="text-xs text-muted-foreground leading-none">Only for Us</p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-sm font-semibold transition-colors hover:text-primary ${
                location.pathname === l.to ? "text-primary" : "text-foreground"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/admission" className="rounded-full border border-primary px-5 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
            Apply
          </Link>
          <Link to="/login" className="gradient-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-bold hover:opacity-90 transition-opacity">
            Login
          </Link>
        </div>

        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-card border-b border-border px-4 pb-4 space-y-2">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-semibold text-foreground hover:text-primary"
            >
              {l.label}
            </Link>
          ))}
          <Link to="/admission" onClick={() => setOpen(false)} className="block rounded-full border border-primary px-5 py-2 text-center text-sm font-bold text-primary">
            Apply
          </Link>
          <Link to="/login" onClick={() => setOpen(false)} className="block gradient-primary text-primary-foreground text-center px-5 py-2 rounded-full text-sm font-bold">
            Login
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
