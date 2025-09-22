// Mock data for Monastery360 platform
export const mockData = {
  // Hero section stats
  heroStats: [
    { number: "200+", label: "Monasteries Digitized", icon: "temple" },
    { number: "40%", label: "GDP Contribution", icon: "trendingUp" },
    { number: "1.5M", label: "Annual Tourists", icon: "users" },
    { number: "50+", label: "Preserved Artifacts", icon: "archive" }
  ],

  // Featured monasteries for 360° tours
  featuredMonasteries: [
    {
      id: 1,
      name: "Rumtek Monastery",
      location: "East Sikkim",
      established: "1740",
      significance: "Seat of the Gyalwa Karmapa",
      image: "https://images.unsplash.com/photo-1634308670152-17f7f1aa4e79",
      tourUrl: "#virtual-tour-1",
      artifacts: 15,
      visitors: "25,000/year"
    },
    {
      id: 2,
      name: "Enchey Monastery", 
      location: "Gangtok",
      established: "1909",
      significance: "Protector deity Mahakala",
      image: "https://images.unsplash.com/photo-1687074106203-f3dad46d9eb6",
      tourUrl: "#virtual-tour-2",
      artifacts: 12,
      visitors: "18,000/year"
    },
    {
      id: 3,
      name: "Phodong Monastery",
      location: "North Sikkim", 
      establishment: "1721",
      significance: "First monastery in North Sikkim",
      image: "https://images.unsplash.com/photo-1543341724-c6f823532cac",
      tourUrl: "#virtual-tour-3",
      artifacts: 20,
      visitors: "12,000/year"
    }
  ],

  // Digital artifacts
  digitalArtifacts: [
    {
      id: 1,
      name: "Ancient Tibetan Manuscript",
      monastery: "Rumtek",
      century: "15th Century",
      condition: "Restored via AI",
      image: "https://images.pexels.com/photos/33915724/pexels-photo-33915724.jpeg",
      downloads: 450
    },
    {
      id: 2,
      name: "Sacred Thangka Painting",
      monastery: "Enchey",
      century: "18th Century", 
      condition: "Digitally Preserved",
      image: "https://images.unsplash.com/photo-1741415990912-80db05801bce",
      downloads: 320
    },
    {
      id: 3,
      name: "Prayer Wheel Collection",
      monastery: "Phodong",
      century: "17th Century",
      condition: "3D Scanned",
      image: "https://images.unsplash.com/photo-1738482223848-008ac3110276",
      downloads: 280
    }
  ],

  // Tourism services
  tourismServices: [
    {
      id: 1,
      service: "Local Cab Booking",
      provider: "Sikkim Transport Co-op",
      price: "₹2,500/day",
      rating: 4.8,
      bookings: 150
    },
    {
      id: 2,
      service: "Monastery Guided Tours",
      provider: "Heritage Walk Sikkim",
      price: "₹800/person",
      rating: 4.9,
      bookings: 280
    },
    {
      id: 3,
      service: "Homestay Experience",
      provider: "Sikkim Village Homes",
      price: "₹1,200/night",
      rating: 4.7,
      bookings: 95
    }
  ],

  // Cultural calendar events
  culturalEvents: [
    {
      id: 1,
      name: "Losar Festival",
      date: "February 12-14, 2025",
      monastery: "All Major Monasteries",
      description: "Tibetan New Year celebration with traditional dances and prayers",
      attendees: "50,000+ expected"
    },
    {
      id: 2,
      name: "Buddha Purnima",
      date: "May 23, 2025",
      monastery: "Rumtek, Enchey, Phodong",
      description: "Birth anniversary of Lord Buddha with special ceremonies",
      attendees: "25,000+ expected"
    },
    {
      id: 3,
      name: "Drupka Teshi",
      date: "August 15, 2025",
      monastery: "Regional Monasteries",
      description: "First turning of Dharma wheel celebration",
      attendees: "15,000+ expected"
    }
  ],

  // Team members
  teamMembers: [
    {
      name: "Aryansh Dutta",
      role: "UI/UX Designer & Team Leader",
      email: "aryansh.23bai10824@vitbhopal.ac.in",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Atharva Nagane", 
      role: "ML Developer",
      specialization: "AI-powered artifact restoration",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Yeshu Agarwal",
      role: "Full-Stack Developer", 
      specialization: "360° tour integration",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Manas Awasthi",
      role: "Full-Stack Developer",
      specialization: "Interactive mapping systems",
      avatar: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Vaibhav Kumar",
      role: "Backend Developer", 
      specialization: "API architecture & databases",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Aditi Raj",
      role: "Frontend Developer",
      specialization: "Responsive design & UX",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5e9?w=150&h=150&fit=crop&crop=face"
    }
  ],

  // Performance metrics
  platformMetrics: {
    economicImpact: {
      projected: "₹15 crore",
      current: "₹8.5 crore",
      growth: "25-30%"
    },
    userEngagement: {
      monthlyUsers: 45000,
      avgSessionTime: "12.5 minutes",
      tourCompletions: "78%"
    },
    preservation: {
      artifactsDigitized: 50,
      monastriesScanned: 45,
      hoursOfContent: 120
    }
  }
};

// Mock API responses for 360° tours
export const mock360Tours = {
  loadTour: (monasteryId) => {
    return new Promise((resolve) => {
      setTimeout(() => resolve({
        panoramaUrl: `https://pannellum.org/images/alma.jpg`, // Demo panorama
        hotspots: [
          { pitch: 0, yaw: 0, type: "info", text: "Main Prayer Hall" },
          { pitch: -10, yaw: 90, type: "info", text: "Ancient Artifacts" },
          { pitch: 5, yaw: -90, type: "info", text: "Mountain View" }
        ]
      }), 1000);
    });
  }
};

// Mock booking API
export const mockBookingAPI = {
  submitBooking: (bookingData) => {
    return new Promise((resolve) => {
      setTimeout(() => resolve({
        success: true,
        bookingId: `MST${Date.now()}`,
        message: "Booking confirmed! Check your email for details."
      }), 1500);
    });
  }
};