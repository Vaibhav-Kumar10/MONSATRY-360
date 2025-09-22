import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { MapPin, Navigation, Compass, Mountain, Clock, Star } from 'lucide-react';
import { mockData } from '../mock';

const MapMarker = ({ monastery, isSelected, onClick, position }) => (
  <div
    className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
      isSelected ? 'scale-125 z-10' : 'scale-100 hover:scale-110'
    }`}
    style={{ left: `${position.x}%`, top: `${position.y}%` }}
    onClick={() => onClick(monastery)}
  >
    <div className={`relative ${isSelected ? 'animate-pulse' : ''}`}>
      <div className={`w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center ${
        isSelected ? 'bg-amber-500' : 'bg-red-500 hover:bg-red-600'
      }`}>
        <Mountain className="w-4 h-4 text-white" />
      </div>
      {isSelected && (
        <div className="absolute -top-2 -left-2 w-12 h-12 rounded-full border-2 border-amber-400 animate-ping opacity-50" />
      )}
    </div>
  </div>
);

const MonasteryDetails = ({ monastery, onClose }) => {
  if (!monastery) return null;

  return (
    <Card className="absolute top-4 left-4 w-80 bg-white/10 backdrop-blur-md border-white/20 z-20">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-white">{monastery.name}</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-300 hover:text-white"
          >
            ✕
          </Button>
        </div>

        <img
          src={monastery.image}
          alt={monastery.name}
          className="w-full h-32 object-cover rounded-lg mb-4"
        />

        <div className="space-y-3">
          <div className="flex items-center text-gray-300">
            <MapPin className="w-4 h-4 mr-2 text-amber-400" />
            <span className="text-sm">{monastery.location}</span>
          </div>

          <div className="flex items-center text-gray-300">
            <Clock className="w-4 h-4 mr-2 text-amber-400" />
            <span className="text-sm">Established {monastery.established}</span>
          </div>

          <div className="flex items-center text-gray-300">
            <Star className="w-4 h-4 mr-2 text-amber-400" />
            <span className="text-sm">{monastery.visitors}</span>
          </div>
        </div>

        <p className="text-gray-300 text-sm mt-3 mb-4">
          {monastery.significance}
        </p>

        <div className="flex gap-2">
          <Button 
            size="sm" 
            className="bg-amber-600 hover:bg-amber-700 text-white flex-1"
          >
            Virtual Tour
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            className="border-amber-400 text-amber-300 hover:bg-amber-400 hover:text-black flex-1"
          >
            Get Directions
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const MapControls = ({ onZoomIn, onZoomOut, onCenter, viewMode, setViewMode }) => (
  <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
    <div className="bg-white/10 backdrop-blur-md rounded-lg p-2 border border-white/20">
      <Button
        variant="ghost"
        size="sm"
        onClick={onZoomIn}
        className="text-white hover:bg-white/20 mb-1 w-full"
      >
        +
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={onZoomOut}
        className="text-white hover:bg-white/20 w-full"
      >
        -
      </Button>
    </div>

    <div className="bg-white/10 backdrop-blur-md rounded-lg p-2 border border-white/20">
      <Button
        variant="ghost"
        size="sm"
        onClick={onCenter}
        className="text-white hover:bg-white/20 w-full"
      >
        <Navigation className="w-4 h-4" />
      </Button>
    </div>

    <div className="bg-white/10 backdrop-blur-md rounded-lg p-2 border border-white/20">
      <select
        value={viewMode}
        onChange={(e) => setViewMode(e.target.value)}
        className="bg-transparent text-white text-xs border-none outline-none"
      >
        <option value="satellite">Satellite</option>
        <option value="terrain">Terrain</option>
        <option value="hybrid">Hybrid</option>
      </select>
    </div>
  </div>
);

export const InteractiveMapSection = () => {
  const [selectedMonastery, setSelectedMonastery] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [viewMode, setViewMode] = useState('satellite');
  const [mapCenter, setMapCenter] = useState({ x: 50, y: 50 });

  // Mock positions for monasteries on the map
  const monasteryPositions = {
    1: { x: 45, y: 35 }, // Rumtek
    2: { x: 55, y: 45 }, // Enchey  
    3: { x: 40, y: 25 }  // Phodong
  };

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.2, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.5));
  const handleCenter = () => setMapCenter({ x: 50, y: 50 });

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-gray-800 via-gray-900 to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-green-500/20 rounded-full blur-xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Compass className="w-4 h-4" />
            EXPLORE SIKKIM
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-200 via-green-300 to-amber-300 bg-clip-text text-transparent">
            Interactive Heritage Map
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Navigate through Sikkim's sacred landscape. Discover monasteries, plan your journey, 
            and uncover hidden gems nestled in the Himalayas.
          </p>
        </div>

        {/* Map Container */}
        <div className="relative">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden">
            <div 
              className="relative h-96 md:h-[500px] bg-cover bg-center transition-transform duration-300"
              style={{ 
                backgroundImage: `url('https://images.unsplash.com/photo-1738482223848-008ac3110276')`,
                transform: `scale(${zoom})`,
                transformOrigin: `${mapCenter.x}% ${mapCenter.y}%`
              }}
            >
              {/* Map Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

              {/* Monastery Markers */}
              {mockData.featuredMonasteries.map((monastery) => (
                <MapMarker
                  key={monastery.id}
                  monastery={monastery}
                  position={monasteryPositions[monastery.id]}
                  isSelected={selectedMonastery?.id === monastery.id}
                  onClick={setSelectedMonastery}
                />
              ))}

              {/* Map Controls */}
              <MapControls
                onZoomIn={handleZoomIn}
                onZoomOut={handleZoomOut}
                onCenter={handleCenter}
                viewMode={viewMode}
                setViewMode={setViewMode}
              />

              {/* Legend */}
              <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-md rounded-lg p-3 border border-white/20">
                <div className="flex items-center gap-2 text-white text-sm">
                  <div className="w-4 h-4 bg-red-500 rounded-full" />
                  <span>Monasteries</span>
                </div>
                <div className="flex items-center gap-2 text-white text-sm mt-1">
                  <div className="w-4 h-4 bg-amber-500 rounded-full" />
                  <span>Selected</span>
                </div>
              </div>
            </div>

            {/* Monastery Details Panel */}
            <MonasteryDetails
              monastery={selectedMonastery}
              onClose={() => setSelectedMonastery(null)}
            />
          </div>
        </div>

        {/* Map Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">GPS Precision</h3>
            <p className="text-gray-300">Accurate monastery locations with real-time navigation</p>
          </div>

          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mountain className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Terrain Details</h3>
            <p className="text-gray-300">Topographic information and hiking trail suggestions</p>
          </div>

          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Compass className="w-8 h-8 text-amber-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Offline Access</h3>
            <p className="text-gray-300">Download maps for use in remote mountain areas</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveMapSection;