import { Video, Smartphone, Palette, TrendingUp, Clock, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Services = () => {
  const services = [
    {
      icon: Video,
      title: 'Video Editing',
      description: 'Professional video editing for YouTube, commercials, and promotional content with cinematic quality.',
      features: ['Color Grading', 'Audio Enhancement', 'Motion Graphics', 'Multi-camera Editing'],
      price: 'From $150',
      popular: false
    },
    {
      icon: Smartphone,
      title: 'Social Media Content',
      description: 'Engaging short-form content for Instagram Reels, TikTok, and YouTube Shorts that drives engagement.',
      features: ['Trending Formats', 'Brand Consistency', 'Viral Optimization', 'Cross-platform Adaptation'],
      price: 'From $75',
      popular: true
    },
    {
      icon: Palette,
      title: 'Motion Graphics',
      description: 'Eye-catching animations, logo reveals, and graphic elements that bring your brand to life.',
      features: ['Logo Animation', 'Infographics', 'Transitions', 'Brand Elements'],
      price: 'From $200',
      popular: false
    },
    {
      icon: TrendingUp,
      title: 'Social Media Strategy',
      description: 'Complete social media management including content planning, posting, and growth strategies.',
      features: ['Content Calendar', 'Growth Strategy', 'Analytics', 'Community Management'],
      price: 'From $300/month',
      popular: false
    }
  ];

  const achievements = [
    { icon: Clock, number: '500+', label: 'Projects Completed' },
    { icon: Star, number: '50+', label: 'Happy Clients' },
    { icon: TrendingUp, number: '10M+', label: 'Total Views Generated' },
    { icon: Video, number: '5+', label: 'Years Experience' },
  ];

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Services</span>
          </h2>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            From concept to completion, I offer comprehensive video and social media services 
            that help your brand stand out in the digital landscape
          </p>
        </div>

        {/* Achievements */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <div
                key={achievement.label}
                className="text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-card border border-border rounded-xl p-6 hover:glow transition-all">
                  <IconComponent className="h-8 w-8 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold gradient-text mb-2">{achievement.number}</div>
                  <div className="text-sm text-foreground/70">{achievement.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.title}
                className={`relative bg-card border rounded-xl p-8 hover:glow transition-all duration-300 animate-slide-up ${
                  service.popular ? 'border-primary' : 'border-border'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {service.popular && (
                  <div className="absolute -top-3 left-6 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                )}

                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                    <p className="text-foreground/70">{service.description}</p>
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground/80">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold gradient-text">{service.price}</div>
                  <Button variant={service.popular ? "default" : "outline"} className="glow">
                    Get Started
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <p className="text-foreground/70 mb-6">
            Need a custom package? Let's discuss your specific requirements.
          </p>
          <Button size="lg" className="glow">
            Schedule a Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;