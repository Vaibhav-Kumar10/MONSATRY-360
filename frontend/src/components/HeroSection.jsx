import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Play, MapPin, Calendar, Archive } from 'lucide-react';
import { mockData } from '../mock';

const StatCounter = ({ number, label, icon }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const target = parseInt(number.replace(/\D/g, ''));
      let current = 0;
      const increment = target / 50;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, 50);
      return () => clearInterval(timer);
    }
  }, [isVisible, number]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    const element = document.getElementById(`stat-${label}`);
    if (element) observer.observe(element);
    return () => observer.disconnect();
  }, [label]);

  const IconComponent = {
    temple: MapPin,
    trendingUp: Calendar,
    users: Play,
    archive: Archive
  }[icon] || MapPin;

  return (
    <div 
      id={`stat-${label}`}
      className="text-center transform transition-all duration-700 hover:scale-105"
    >
      <div className="flex items-center justify-center mb-2">
        <IconComponent className="w-6 h-6 text-amber-400 mr-2" />
        <span className="text-3xl md:text-4xl font-bold text-white">
          {isVisible ? (number.includes('+') ? `${count}+` : 
                      number.includes('M') ? `${(count/1000000).toFixed(1)}M` :
                      number.includes('%') ? `${count}%` : count) : '0'}
        </span>
      </div>
      <p className="text-amber-100 text-sm md:text-base font-medium">{label}</p>
    </div>
  );
};

export const HeroSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          transform: `translate(${mousePosition.x * -0.02}px, ${mousePosition.y * -0.02}px)`,
          backgroundImage: `url('https://images.unsplash.com/photo-1634308670152-17f7f1aa4e79')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 z-10" />
      
      {/* Floating Elements */}
      <div className="absolute inset-0 z-20">
        <div className="absolute top-20 left-10 w-32 h-32 bg-amber-500/10 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-orange-500/10 rounded-full blur-xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-red-500/10 rounded-full blur-xl animate-pulse delay-500" />
      </div>

      {/* Content */}
      <div className="relative z-30 text-center px-4 max-w-6xl mx-auto">
        {/* Main Heading */}
        <div className="mb-8 transform transition-all duration-1000 hover:scale-105">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-amber-200 via-orange-300 to-red-300 bg-clip-text text-transparent">
            Monastery360
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto mb-6 rounded-full" />
          <p className="text-xl md:text-2xl text-amber-100 font-light leading-relaxed max-w-4xl mx-auto">
            Discover Sikkim's Sacred Heritage Through Immersive Virtual Tours
          </p>
          <p className="text-base md:text-lg text-amber-200/80 mt-4 max-w-3xl mx-auto">
            Experience 200+ monasteries in stunning 360° detail. Preserve culture, empower communities, transform tourism.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white border-0 px-8 py-4 text-lg font-semibold rounded-full shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-amber-500/25"
          >
            <Play className="w-5 h-5 mr-2" />
            Start Virtual Tour
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="border-2 border-amber-400 text-amber-200 hover:bg-amber-400 hover:text-black px-8 py-4 text-lg font-semibold rounded-full backdrop-blur-sm bg-white/10 transition-all duration-300 hover:scale-105"
          >
            <MapPin className="w-5 h-5 mr-2" />
            Explore Map
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {mockData.heroStats.map((stat, index) => (
            <StatCounter
              key={index}
              number={stat.number}
              label={stat.label}
              icon={stat.icon}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-1 h-16 bg-gradient-to-b from-transparent via-amber-400 to-transparent rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;