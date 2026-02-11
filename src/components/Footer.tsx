import { Link } from "react-router-dom";
import { GraduationCap, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl mb-4">
              <GraduationCap className="h-6 w-6 text-secondary" />
              TestPro<span className="text-secondary">Academy</span>
            </Link>
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              Building job-ready software testers through practical, project-based training with industry tools.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm text-primary-foreground/60">
              <Link to="/" className="hover:text-secondary transition-colors">Home</Link>
              <Link to="/courses" className="hover:text-secondary transition-colors">Courses</Link>
              <Link to="/contact" className="hover:text-secondary transition-colors">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Contact Us</h4>
            <div className="flex flex-col gap-3 text-sm text-primary-foreground/60">
              <span className="flex items-center gap-2"><Mail className="h-4 w-4 text-secondary" /> info@testproacademy.com</span>
              <span className="flex items-center gap-2"><Phone className="h-4 w-4 text-secondary" /> +91 98765 43210</span>
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-secondary" /> Pune, India</span>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center text-xs text-primary-foreground/40">
          © {new Date().getFullYear()} TestPro Academy. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
