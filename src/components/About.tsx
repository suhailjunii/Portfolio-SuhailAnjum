import { Monitor, Palette, Target, Zap, Video, Camera, Edit, Megaphone } from 'lucide-react';

const About = () => {
  const skills = [
    { icon: Video, name: 'Video Editing', description: 'Professional video editing with Adobe Premiere Pro' },
    { icon: Camera, name: 'Motion Graphics', description: 'Creating stunning animations with After Effects' },
    { icon: Edit, name: 'Content Creation', description: 'Engaging content for social media platforms' },
    { icon: Megaphone, name: 'Social Strategy', description: 'Strategic social media management and growth' },
    { icon: Monitor, name: 'Brand Design', description: 'Visual identity and brand development' },
    { icon: Palette, name: 'Color Grading', description: 'Professional color correction and grading' },
    { icon: Target, name: 'Campaign Management', description: 'End-to-end campaign planning and execution' },
    { icon: Zap, name: 'Fast Turnaround', description: 'Quick delivery without compromising quality' },
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-lg text-foreground/80 leading-relaxed">
            I'm a passionate video editor and social media strategist with over 5 years of experience 
            helping brands tell their stories through compelling visual content. From concept to execution, 
            I bring creative visions to life with precision and flair.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {skills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <div
                key={skill.name}
                className="skill-circle group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-center">
                  <IconComponent className="h-8 w-8 mx-auto mb-2 group-hover:text-background transition-colors" />
                  <span className="text-sm font-medium group-hover:text-background transition-colors">
                    {skill.name}
                  </span>
                </div>
                
                {/* Tooltip */}
                <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="bg-card border border-border rounded-lg px-3 py-2 text-sm whitespace-nowrap shadow-lg">
                    {skill.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <h3 className="text-2xl font-bold mb-6 gradient-text">My Journey</h3>
            <div className="space-y-4 text-foreground/80">
              <p>
                Started my journey in 2019, I've worked with over 50+ brands across various industries, 
                from startups to Fortune 500 companies. My expertise spans across multiple platforms 
                including YouTube, Instagram, TikTok, and LinkedIn.
              </p>
              <p>
                I believe in the power of storytelling through visuals. Every project is an opportunity 
                to create something meaningful that resonates with the audience and drives real results.
              </p>
            </div>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-2xl font-bold mb-6 gradient-text">Tools I Use</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                'Adobe Premiere Pro',
                'After Effects',
                'Photoshop',
                'Illustrator',
                'DaVinci Resolve',
                'Cinema 4D',
                'Figma',
                'Canva Pro'
              ].map((tool) => (
                <div key={tool} className="bg-card border border-border rounded-lg p-3 text-center hover:glow transition-all cursor-pointer">
                  <span className="text-sm font-medium">{tool}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;