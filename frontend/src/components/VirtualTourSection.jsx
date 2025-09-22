import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Play, MapPin, Users, Calendar, Maximize2, Volume2, VolumeX } from 'lucide-react';
import { mockData, mock360Tours } from '../mock';

const TourViewer = ({ isActive, monasteryId, onClose }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [tourData, setTourData] = useState(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (isActive) {
      mock360Tours.loadTour(monasteryId).then(data => {
        setTourData(data);
        setIsLoading(false);
      });
    }
  }, [isActive, monasteryId]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
      <div className="relative w-full max-w-6xl aspect-video bg-gray-900 rounded-2xl overflow-hidden">
        {/* Close Button */}
        <Button
          onClick={onClose}
          variant="ghost"
          size="sm"
          className="absolute top-4 right-4 z-10 bg-black/50 text-white hover:bg-black/70 rounded-full"
        >
          ✕
        </Button>

        {/* Controls */}
        <div className="absolute bottom-4 left-4 right-4 z-10 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMuted(!isMuted)}
              className="bg-black/50 text-white hover:bg-black/70 rounded-full"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </Button>
            <span className="text-white text-sm">Ambient monastery sounds</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="bg-black/50 text-white hover:bg-black/70 rounded-full"
          >
            <Maximize2 className="w-4 h-4 mr-2" />
            Fullscreen
          </Button>
        </div>

        {/* Tour Content */}
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-white text-lg">Loading 360° Experience...</p>
            </div>
          </div>
        ) : (
          <div className="relative h-full">
            {/* Demo panorama display */}
            <div 
              className="w-full h-full bg-cover bg-center relative"
              style={{ backgroundImage: `url('${tourData.panoramaUrl}')` }}
            >
              {/* Interactive Hotspots */}
              <div className="absolute top-1/2 left-1/4 w-8 h-8 bg-amber-500 rounded-full animate-pulse cursor-pointer flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              <div className="absolute top-1/3 right-1/3 w-8 h-8 bg-orange-500 rounded-full animate-pulse cursor-pointer flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              <div className="absolute bottom-1/3 left-1/2 w-8 h-8 bg-red-500 rounded-full animate-pulse cursor-pointer flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              
              {/* Info overlay */}
              <div className="absolute top-4 left-4 bg-black/70 text-white p-4 rounded-lg backdrop-blur-sm">
                <h3 className="font-semibold mb-1">Virtual Tour Active</h3>
                <p className="text-sm opacity-80">Click hotspots to explore • Drag to look around</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const MonasteryCard = ({ monastery, onStartTour }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card 
      className="group relative overflow-hidden bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 transition-all duration-500 hover:scale-105 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onStartTour(monastery.id)}
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={monastery.image}
          alt={monastery.name}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        
        {/* Play button overlay */}
        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/50">
            <Play className="w-8 h-8 text-white ml-1" />
          </div>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
            {monastery.name}
          </h3>
          <span className="text-sm text-amber-400 font-semibold bg-amber-400/20 px-2 py-1 rounded-full">
            {monastery.established}
          </span>
        </div>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-300">
            <MapPin className="w-4 h-4 mr-2 text-amber-400" />
            <span className="text-sm">{monastery.location}</span>
          </div>
          <div className="flex items-center text-gray-300">
            <Users className="w-4 h-4 mr-2 text-amber-400" />
            <span className="text-sm">{monastery.visitors}</span>
          </div>
        </div>

        <p className="text-gray-300 text-sm mb-4 line-clamp-2">
          {monastery.significance}
        </p>

        <div className="flex justify-between items-center">
          <span className="text-xs text-amber-300 bg-amber-300/20 px-2 py-1 rounded-full">
            {monastery.artifacts} Artifacts
          </span>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-amber-300 hover:text-white hover:bg-amber-500/20"
          >
            <Play className="w-4 h-4 mr-1" />
            Start Tour
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export const VirtualTourSection = () => {
  const [activeTour, setActiveTour] = useState(null);

  return (
    <section className="py-20 px-4 relative overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f59e0b' fill-opacity='0.4'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm10 0c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Play className="w-4 h-4" />
            IMMERSIVE EXPERIENCES
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-amber-200 via-orange-300 to-red-300 bg-clip-text text-transparent">
            360° Virtual Tours
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Step inside sacred spaces from anywhere in the world. Experience the spiritual ambiance, 
            architectural beauty, and cultural richness of Sikkim's most revered monasteries.
          </p>
        </div>

        {/* Featured Tours Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {mockData.featuredMonasteries.map((monastery) => (
            <MonasteryCard
              key={monastery.id}
              monastery={monastery}
              onStartTour={setActiveTour}
            />
          ))}
        </div>

        {/* Features Row */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Maximize2 className="w-8 h-8 text-amber-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">High Definition</h3>
            <p className="text-gray-300">4K resolution panoramic captures with crystal clear detail</p>
          </div>

          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Volume2 className="w-8 h-8 text-orange-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Spatial Audio</h3>
            <p className="text-gray-300">Immersive soundscapes with traditional chants and prayers</p>
          </div>

          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-red-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Interactive Hotspots</h3>
            <p className="text-gray-300">Clickable points revealing hidden stories and artifacts</p>
          </div>
        </div>
      </div>

      {/* Tour Viewer Modal */}
      <TourViewer
        isActive={activeTour !== null}
        monasteryId={activeTour}
        onClose={() => setActiveTour(null)}
      />
    </section>
  );
};

export default VirtualTourSection;