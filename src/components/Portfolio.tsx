import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Play, ExternalLink, Filter } from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Work' },
    { id: 'video', label: 'Video Editing' },
    { id: 'social', label: 'Social Media' },
    { id: 'motion', label: 'Motion Graphics' },
    { id: 'branding', label: 'Branding' },
  ];

  const projects = [
    {
      id: 1,
      title: 'Brand Campaign Video',
      category: 'video',
      description: 'Complete brand story for tech startup',
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&h=400&fit=crop',
      duration: '2:30',
      stats: '1.2M views'
    },
    {
      id: 2,
      title: 'Instagram Reels Series',
      category: 'social',
      description: 'Viral social media content series',
      image: 'https://images.unsplash.com/photo-1611605698335-8b1569810432?w=600&h=400&fit=crop',
      duration: '0:15',
      stats: '500K likes'
    },
    {
      id: 3,
      title: 'Product Launch Animation',
      category: 'motion',
      description: 'Dynamic product reveal animation',
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&h=400&fit=crop',
      duration: '1:45',
      stats: '800K views'
    },
    {
      id: 4,
      title: 'Corporate Identity Package',
      category: 'branding',
      description: 'Complete visual identity system',
      image: 'https://images.unsplash.com/photo-1542744095-291d1f67b221?w=600&h=400&fit=crop',
      duration: '3:00',
      stats: 'Award Winner'
    },
    {
      id: 5,
      title: 'YouTube Channel Trailer',
      category: 'video',
      description: 'Engaging channel introduction video',
      image: 'https://images.unsplash.com/photo-1586717791821-3de9e2c46dbb?w=600&h=400&fit=crop',
      duration: '1:20',
      stats: '2.1M views'
    },
    {
      id: 6,
      title: 'TikTok Viral Campaign',
      category: 'social',
      description: 'Trend-setting social media campaign',
      image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=600&h=400&fit=crop',
      duration: '0:30',
      stats: '5.2M views'
    },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            A showcase of my latest video editing and social media projects that have driven real results for clients
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeFilter === category.id ? "default" : "outline"}
              onClick={() => setActiveFilter(category.id)}
              className={`${activeFilter === category.id ? 'glow' : 'hover:glow'} transition-all`}
            >
              <Filter className="mr-2 h-4 w-4" />
              {category.label}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group bg-card border border-border rounded-xl overflow-hidden hover:glow transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex gap-4">
                    <Button size="sm" className="glow">
                      <Play className="mr-2 h-4 w-4" />
                      Preview
                    </Button>
                    <Button size="sm" variant="outline" className="glass">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Duration Badge */}
                <div className="absolute top-3 right-3 bg-background/90 text-foreground px-2 py-1 rounded text-sm font-medium">
                  {project.duration}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:gradient-text transition-all">
                  {project.title}
                </h3>
                <p className="text-foreground/70 mb-4">{project.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-primary font-medium">{project.stats}</span>
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="glow">
            View Full Portfolio
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;