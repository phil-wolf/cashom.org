
import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-8">
          {/* Logo */}
          <div className="flex items-center justify-center">
            <img src="/lovable-uploads/cdfc5b29-a363-40f3-a90f-3e4e147f1d88.png" alt="CashoM Cannabis Hospitality and Training logo" width={512} height={512} className="h-16 w-auto" />
          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-center space-x-6">
            <a href="#" aria-label="CashoM on Instagram" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="#" aria-label="CashoM on Facebook" className="text-muted-foreground hover:text-primary transition-colors">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="#" aria-label="CashoM on Twitter" className="text-muted-foreground hover:text-primary transition-colors">
              <Twitter className="w-6 h-6" />
            </a>
            <a href="#" aria-label="CashoM on LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <Link to="/scholarships" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Scholarships
            </Link>
            <Link to="/reciprocity" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Reciprocity
            </Link>
          </nav>

          {/* Copyright */}
          <div className="pt-8 border-t border-border">
            <p className="text-muted-foreground text-sm">
              © 2024 CashoM. All rights reserved. Cannabis education for mindful consumption.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
