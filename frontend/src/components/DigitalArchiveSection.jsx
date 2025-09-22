import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Download, Search, Filter, Archive, Calendar, Eye, BookOpen } from 'lucide-react';
import { mockData } from '../mock';

const ArtifactCard = ({ artifact }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card 
      className="group relative overflow-hidden bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 transition-all duration-500 hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={artifact.image}
          alt={artifact.name}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        
        {/* Condition badge */}
        <div className="absolute top-3 right-3">
          <span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full border border-green-400/30">
            {artifact.condition}
          </span>
        </div>

        {/* Hover overlay with actions */}
        <div className={`absolute inset-0 flex items-center justify-center gap-2 transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <Button
            size="sm"
            variant="ghost"
            className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 rounded-full"
          >
            <Eye className="w-4 h-4 mr-1" />
            View
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 rounded-full"
          >
            <Download className="w-4 h-4 mr-1" />
            Download
          </Button>
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
          {artifact.name}
        </h3>
        
        <div className="space-y-2 mb-3">
          <div className="flex items-center text-gray-300 text-sm">
            <Archive className="w-3 h-3 mr-2 text-amber-400" />
            <span>{artifact.monastery}</span>
          </div>
          <div className="flex items-center text-gray-300 text-sm">
            <Calendar className="w-3 h-3 mr-2 text-amber-400" />
            <span>{artifact.century}</span>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-xs text-blue-300 bg-blue-300/20 px-2 py-1 rounded-full">
            {artifact.downloads} downloads
          </span>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-amber-300 hover:text-white hover:bg-amber-500/20"
          >
            <Download className="w-3 h-3 mr-1" />
            Download
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const SearchBar = ({ searchTerm, setSearchTerm, selectedFilter, setSelectedFilter }) => (
  <div className="flex flex-col md:flex-row gap-4 mb-8">
    <div className="relative flex-1">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
      <input
        type="text"
        placeholder="Search artifacts, manuscripts, or monasteries..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
      />
    </div>
    
    <div className="flex gap-2">
      <select
        value={selectedFilter}
        onChange={(e) => setSelectedFilter(e.target.value)}
        className="px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
      >
        <option value="all" className="bg-gray-800">All Categories</option>
        <option value="manuscripts" className="bg-gray-800">Manuscripts</option>
        <option value="paintings" className="bg-gray-800">Paintings</option>
        <option value="sculptures" className="bg-gray-800">Sculptures</option>
        <option value="artifacts" className="bg-gray-800">Artifacts</option>
      </select>
      
      <Button
        variant="outline"
        className="border-white/20 text-white hover:bg-white/10 rounded-full px-6"
      >
        <Filter className="w-4 h-4 mr-2" />
        Filter
      </Button>
    </div>
  </div>
);

export const DigitalArchiveSection = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-black via-gray-900 to-gray-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23d97706' fill-opacity='0.3'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Archive className="w-4 h-4" />
            DIGITAL PRESERVATION
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-200 via-amber-300 to-orange-300 bg-clip-text text-transparent">
            Sacred Digital Archive
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Explore a meticulously curated collection of digitally preserved manuscripts, 
            ancient artworks, and sacred artifacts from Sikkim's monastic heritage.
          </p>
        </div>

        {/* Search and Filter */}
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedFilter={selectedFilter}
          setSelectedFilter={setSelectedFilter}
        />

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="text-3xl font-bold text-amber-400 mb-1">50+</div>
            <p className="text-gray-300 text-sm">Artifacts Digitized</p>
          </div>
          <div className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="text-3xl font-bold text-purple-400 mb-1">15</div>
            <p className="text-gray-300 text-sm">Monasteries Covered</p>
          </div>
          <div className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="text-3xl font-bold text-blue-400 mb-1">1.2K</div>
            <p className="text-gray-300 text-sm">Total Downloads</p>
          </div>
          <div className="text-center p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
            <div className="text-3xl font-bold text-green-400 mb-1">4K</div>
            <p className="text-gray-300 text-sm">HD Resolution</p>
          </div>
        </div>

        {/* Artifacts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {mockData.digitalArtifacts.map((artifact) => (
            <ArtifactCard key={artifact.id} artifact={artifact} />
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Button 
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-amber-600 hover:from-purple-700 hover:to-amber-700 text-white border-0 px-8 py-4 text-lg font-semibold rounded-full shadow-2xl transform transition-all duration-300 hover:scale-105 mr-4"
          >
            <BookOpen className="w-5 h-5 mr-2" />
            Browse Full Archive
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="border-2 border-amber-400 text-amber-200 hover:bg-amber-400 hover:text-black px-8 py-4 text-lg font-semibold rounded-full backdrop-blur-sm bg-white/10 transition-all duration-300 hover:scale-105"
          >
            <Download className="w-5 h-5 mr-2" />
            Bulk Download
          </Button>
        </div>

        {/* Preservation Process */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-amber-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">AI-Powered Scanning</h3>
            <p className="text-gray-300">High-resolution 3D scanning with machine learning enhancement</p>
          </div>

          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Archive className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Digital Restoration</h3>
            <p className="text-gray-300">AI algorithms restore faded colors and damaged sections</p>
          </div>

          <div className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Global Access</h3>
            <p className="text-gray-300">IPFS storage ensures permanent, decentralized preservation</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitalArchiveSection;