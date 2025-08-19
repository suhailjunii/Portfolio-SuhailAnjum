import { Instagram, Twitter, Linkedin, Youtube, Mail, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#services', label: 'Services' },
    { href: '#contact', label: 'Contact' },
  ];

  const services = [
    'Video Editing',
    'Motion Graphics',
    'Social Media Content',
    'Brand Strategy',
    'Content Planning',
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-bold gradient-text mb-4">
              Suhail Juni
            </div>
            <p className="text-foreground/70 mb-6 max-w-md">
              Creating compelling visual stories that captivate audiences and drive engagement. 
              Your vision, brought to life through expert video editing and social media strategy.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="p-3 bg-muted rounded-xl hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110"
                    aria-label={social.label}
                  >
                    <IconComponent className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-foreground/70">{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="bg-muted/50 rounded-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-bold mb-1">Stay Updated</h3>
              <p className="text-sm text-foreground/70">
                Get notified about my latest work and industry insights
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-2 flex-1 md:w-64">
                <Mail className="h-4 w-4 text-foreground/50" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-transparent border-none outline-none flex-1 text-sm"
                />
              </div>
              <Button size="sm" className="glow">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border">
          <p className="text-sm text-foreground/70 mb-4 md:mb-0">
            © {currentYear} Suhail Juni. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-foreground/70 hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-foreground/70 hover:text-primary transition-colors">
              Terms of Service
            </a>
            <Button
              variant="outline"
              size="sm"
              onClick={scrollToTop}
              className="hover:glow"
            >
              <ArrowUp className="h-4 w-4 mr-1" />
              Top
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;