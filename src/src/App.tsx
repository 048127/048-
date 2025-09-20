import { useState, useEffect } from 'react';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Instagram, Youtube, Music, Play, Menu, X } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const menuItems = [
    { id: 'about', label: 'About' },
    { id: 'news', label: 'News' },
    { id: 'videos', label: 'Videos' },
    { id: 'music', label: 'Music' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: '048RORO' }
  ];

  // Handle scroll to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = menuItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(menuItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Artist photos - using Unsplash images
  const artistPhoto1 = "https://images.unsplash.com/photo-1702221422298-f7eacc39b639?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBzdHlsZSUyMHVyYmFuJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzU4MzQ3MjE2fDA&ixlib=rb-4.1.0&q=80&w=1080";
  const artistPhoto2 = "https://images.unsplash.com/photo-1630168816061-571b739a68d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXAlMjBob3AlMjBhcnRpc3QlMjBwb3J0cmFpdCUyMHVyYmFufGVufDF8fHx8MTc1ODM0NzIxM3ww&ixlib=rb-4.1.0&q=80&w=1080";
  const artistPhoto3 = "https://images.unsplash.com/photo-1543132220-92cfd9fc2a13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBzdHVkaW8lMjBwb3J0cmFpdCUyMG1hbGV8ZW58MXx8fHwxNzU4MzQ3MjE5fDA&ixlib=rb-4.1.0&q=80&w=1080";

  // Music releases data
  const musicReleases = [
    { 
      title: "048 RORO - До зари", 
      link: "https://artists.landr.com/057829215801",
      cover: "https://linkstorage.linkfire.com/medialinks/images/2f1c5641-0be3-4a87-a378-679d957986db/artwork-440x440.jpg"
    },
    { 
      title: "048 RORO, LOGAS - Jesus", 
      link: "https://artists.landr.com/056870937151",
      cover: "https://linkstorage.linkfire.com/medialinks/images/77383b49-38d6-42f5-b7de-c2bd505441ee/artwork-440x440.jpg"
    },
    { 
      title: "048 RORO - Alpha", 
      link: "https://artists.landr.com/055905684220",
      cover: "https://linkstorage.linkfire.com/medialinks/images/40524e0f-e03d-462b-872b-7adefe30f753/artwork-440x440.jpg"
    },
    { 
      title: "048 RORO - Улетим", 
      link: "https://artists.landr.com/064837207803",
      cover: "https://linkstorage.linkfire.com/medialinks/images/a2be0bd5-ad53-431c-af2f-6ec874b351a8/artwork-440x440.jpg"
    },
    { 
      title: "048 RORO - Mirage 2", 
      link: "https://artists.landr.com/064837207797",
      cover: "https://linkstorage.linkfire.com/medialinks/images/38fff728-47d4-453c-8a97-7bcafd589526/artwork-440x440.jpg"
    },
    { 
      title: "048 RORO - Mirage", 
      link: "https://artists.landr.com/064837076959",
      cover: "https://linkstorage.linkfire.com/medialinks/images/4e102b09-d11e-43ad-b630-0a4d5805a7ce/artwork-440x440.jpg"
    }
  ];

  // Video data
  const videoData = [
    { title: "048 RORO - До зари", url: "https://www.youtube.com/watch?v=nT0O4Sy1qz8", embedId: "nT0O4Sy1qz8" },
    { title: "048 RORO LOGAS - JESUS", url: "https://www.youtube.com/watch?v=FOK5ArWe9m8", embedId: "FOK5ArWe9m8" },
    { title: "048 RORO - Улетим", url: "https://www.youtube.com/watch?v=z973lMCywCo", embedId: "z973lMCywCo" },
    { title: "048 RORO х LOGAS - Молодые мамы", url: "https://www.youtube.com/watch?v=eRDXhOI_U0E", embedId: "eRDXhOI_U0E" }
  ];

  // Gallery data
  const galleryData = [
    { src: artistPhoto1, alt: "048RORO - Street Style", title: "Street Style", subtitle: "Urban vibes" },
    { src: artistPhoto2, alt: "048RORO - Studio Portrait", title: "Studio Portrait", subtitle: "Professional shoot" },
    { src: artistPhoto3, alt: "048RORO - Casual Style", title: "Casual Style", subtitle: "Everyday moments" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 bg-card/95 backdrop-blur-sm border-b border-border z-50">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="font-bold text-xl text-white">048RORO</div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {menuItems.map((item) => (
                <button 
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition-colors duration-200 ${
                    activeSection === item.id ? 'text-white' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-border">
              <div className="flex flex-col space-y-4 pt-4">
                {menuItems.map((item) => (
                  <button 
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left py-2 transition-colors duration-200 ${
                      activeSection === item.id ? 'text-white' : 'text-gray-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero & About Section */}
      <section id="about" className="pt-20 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[70vh]">
            <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
              <div className="space-y-4">
                <div className="flex justify-center lg:justify-start">
                  <Badge variant="outline" className="text-gray-300 border-gray-300">
                    Ukrainian Rap Artist
                  </Badge>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white tracking-tight">
                  048RORO
                </h1>
                <p className="text-lg sm:text-xl text-white leading-relaxed">
                  Authentic Ukrainian hip-hop with a modern edge. Representing the new wave of Eastern European rap culture.
                </p>
                <div className="pt-2 lg:pt-4">
                  <p className="text-sm sm:text-base text-white leading-relaxed">
                    048 RORO is an independent hip-hop artist from Odesa, whose work is infused with his unique life experience. His artistic journey began after seven years of training in the legendary Shaolin Temple, where he mastered martial arts. Today, he successfully combines his deep background and musical talent, creating relevant tracks that organically intertwine American and European trends. 048 RORO represents a powerful fusion of strength, aesthetics, and an unconventional approach to hip-hop.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative z-10">
                <img
                  src={artistPhoto2}
                  alt="048RORO Portrait"
                  className="w-full max-w-sm sm:max-w-md mx-auto rounded-2xl shadow-2xl"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl transform rotate-3 scale-105 -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Release Section */}
      <section id="news" className="py-16 lg:py-20 px-4 sm:px-6 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 text-center lg:text-left order-2 lg:order-1">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">Latest Release</h2>
              <p className="text-lg sm:text-xl text-white leading-relaxed">
                "До зари" is now available on all streaming platforms. Experience the newest track that combines powerful lyrics with authentic Ukrainian hip-hop sound.
              </p>
              <p className="text-sm sm:text-base text-white leading-relaxed">
                Don't miss out on the latest musical journey - stream now and discover the evolution of 048RORO's unique artistic vision.
              </p>
              <div className="flex justify-center lg:justify-start pt-2">
                <Button 
                  size="lg" 
                  className="bg-white text-black hover:bg-gray-200 transition-colors duration-200 w-full sm:w-auto"
                  onClick={() => window.open('https://artists.landr.com/057829215801', '_blank')}
                >
                  <Music className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  Listen Now
                </Button>
              </div>
            </div>
            <div className="relative flex justify-center order-1 lg:order-2">
              <div className="group cursor-pointer" onClick={() => window.open('https://artists.landr.com/057829215801', '_blank')}>
                <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="aspect-square relative w-full max-w-sm mx-auto">
                    <img
                      src="https://linkstorage.linkfire.com/medialinks/images/2f1c5641-0be3-4a87-a378-679d957986db/artwork-440x440.jpg"
                      alt="048 RORO - До зари cover art"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white ml-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section id="videos" className="py-16 lg:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Latest Videos</h2>
            <p className="text-lg sm:text-xl text-white">Music videos and behind the scenes content</p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
            {videoData.map((video, index) => (
              <Card key={index} className="group hover:shadow-md transition-shadow border-border bg-card">
                <CardContent className="p-3 sm:p-4">
                  <div className="space-y-3 sm:space-y-4">
                    <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-900">
                      <iframe
                        src={`https://www.youtube.com/embed/${video.embedId}?loading=lazy`}
                        title={video.title}
                        className="w-full h-full"
                        frameBorder="0"
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      ></iframe>
                    </div>
                    <div className="flex justify-between items-center gap-2">
                      <h4 className="font-semibold text-white text-xs sm:text-sm flex-1 truncate">{video.title}</h4>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className="flex-shrink-0 p-2"
                        onClick={() => window.open(video.url, '_blank')}
                      >
                        <Youtube className="w-3 h-3 sm:w-4 sm:h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="flex justify-center mt-8 lg:mt-12">
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-black transition-colors duration-200 w-full sm:w-auto"
              onClick={() => window.open('https://www.youtube.com/@048RORO', '_blank')}
            >
              <Youtube className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              View All Videos on YouTube
            </Button>
          </div>
        </div>
      </section>

      {/* Music Section */}
      <section id="music" className="py-16 lg:py-20 px-4 sm:px-6 bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Latest Releases</h2>
            <p className="text-lg sm:text-xl text-white">Discover the newest tracks and albums</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {musicReleases.map((release, index) => (
              <div key={index} className="group cursor-pointer mx-auto w-full max-w-sm" onClick={() => window.open(release.link, '_blank')}>
                <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="aspect-square relative">
                    <img
                      src={release.cover}
                      alt={`${release.title} cover art`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent">
                      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white">
                        <h3 className="font-semibold text-sm sm:text-lg truncate">{release.title}</h3>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white ml-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-16 lg:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Gallery</h2>
            <p className="text-lg sm:text-xl text-white">Behind the scenes and performance shots</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {galleryData.map((photo, index) => (
              <div key={index} className="relative group overflow-hidden rounded-2xl shadow-lg mx-auto w-full max-w-sm">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-64 sm:h-80 object-cover transition-transform group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="font-semibold text-sm sm:text-base">{photo.title}</p>
                    <p className="text-xs sm:text-sm opacity-90">{photo.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 lg:py-20 px-4 sm:px-6 bg-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Stay Connected</h2>
          <p className="text-lg sm:text-xl text-white mb-8 lg:mb-12 leading-relaxed">
            Follow 048RORO on social media for the latest updates, new releases, and exclusive content. Join the community and be part of the journey!
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white text-white hover:bg-white hover:text-black transition-colors duration-200 w-full sm:w-auto"
              onClick={() => window.open('https://www.instagram.com/048roro', '_blank')}
            >
              <Instagram className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              Follow on Instagram
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-white text-white hover:bg-white hover:text-black transition-colors duration-200 w-full sm:w-auto"
              onClick={() => window.open('https://www.youtube.com/@048RORO', '_blank')}
            >
              <Youtube className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              Subscribe on YouTube
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 lg:py-8 px-4 sm:px-6 border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-white text-sm sm:text-base">© 2024 048RORO. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}