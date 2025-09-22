# Monastery360 - API Contracts & Integration Guide

## Overview

This document outlines the API contracts for integrating the Monastery360 frontend with the backend services. The frontend currently uses mock data and needs to be connected to a real database.

## Current Mock Data Structure

### 1. Hero Statistics (`mockData.heroStats`)

```javascript
// Mock data in mock.js
heroStats: [
  { number: "200+", label: "Monasteries Digitized", icon: "temple" },
  { number: "40%", label: "GDP Contribution", icon: "trendingUp" },
  { number: "1.5M", label: "Annual Tourists", icon: "users" },
  { number: "50+", label: "Preserved Artifacts", icon: "archive" },
];
```

**Backend Integration:** Create `/api/stats` endpoint to return real-time statistics

### 2. Featured Monasteries (`mockData.featuredMonasteries`)

```javascript
// Mock structure
{
  id: 1,
  name: "Rumtek Monastery",
  location: "East Sikkim",
  established: "1740",
  significance: "Seat of the Gyalwa Karmapa",
  image: "https://...",
  tourUrl: "#virtual-tour-1",
  artifacts: 15,
  visitors: "25,000/year"
}
```

**Backend Integration:** Create `/api/monasteries` endpoint with pagination

### 3. Digital Artifacts (`mockData.digitalArtifacts`)

```javascript
// Mock structure
{
  id: 1,
  name: "Ancient Tibetan Manuscript",
  monastery: "Rumtek",
  century: "15th Century",
  condition: "Restored via AI",
  image: "https://...",
  downloads: 450
}
```

**Backend Integration:** Create `/api/artifacts` endpoint with search and filtering

### 4. Tourism Services (`mockData.tourismServices`)

```javascript
// Mock structure
{
  id: 1,
  service: "Local Cab Booking",
  provider: "Sikkim Transport Co-op",
  price: "₹2,500/day",
  rating: 4.8,
  bookings: 150
}
```

**Backend Integration:** Create `/api/services` endpoint for booking services

## Required API Endpoints

### Core Endpoints

1. **GET `/api/stats`** - Platform statistics
2. **GET `/api/monasteries`** - List of monasteries with pagination
3. **GET `/api/monasteries/:id`** - Individual monastery details
4. **GET `/api/artifacts`** - Digital artifacts with search/filter
5. **GET `/api/services`** - Tourism services
6. **POST `/api/booking`** - Service booking submission
7. **POST `/api/newsletter`** - Newsletter subscription

### Virtual Tour Integration

- **GET `/api/tours/:monasteryId`** - 360° tour data
- Mock function: `mock360Tours.loadTour(monasteryId)`
- Returns: `{ panoramaUrl, hotspots[] }`

### Search & Filter

- **GET `/api/artifacts?search=query&category=filter`**
- Currently handled by: `SearchBar` component state

## Database Schema Suggestions

### Monasteries Collection

```javascript
{
  _id: ObjectId,
  name: String,
  location: String,
  established: String,
  significance: String,
  image: String,
  coordinates: { lat: Number, lng: Number },
  artifacts: Number,
  visitors: String,
  tourData: {
    panoramaUrl: String,
    hotspots: Array
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Artifacts Collection

```javascript
{
  _id: ObjectId,
  name: String,
  monastery: String,
  century: String,
  condition: String,
  image: String,
  downloads: Number,
  category: String,
  tags: Array,
  createdAt: Date
}
```

### Platform Stats Collection

```javascript
{
  _id: ObjectId,
  monasteriesCount: Number,
  gdpContribution: String,
  annualTourists: String,
  artifactsCount: Number,
  lastUpdated: Date
}
```

## Frontend Components to Update

### Remove Mock Imports

1. Remove `import { mockData, mock360Tours } from '../mock'` from all components
2. Replace with actual API calls using axios

### API Integration Points

#### HeroSection.jsx

- Replace `mockData.heroStats` with API call to `/api/stats`
- Update `StatCounter` component to use real data

#### VirtualTourSection.jsx

- Replace `mockData.featuredMonasteries` with API call to `/api/monasteries`
- Replace `mock360Tours.loadTour()` with API call to `/api/tours/:id`

#### InteractiveMapSection.jsx

- Replace `mockData.featuredMonasteries` with API call to `/api/monasteries`
- Add real coordinates for map positioning

#### DigitalArchiveSection.jsx

- Replace `mockData.digitalArtifacts` with API call to `/api/artifacts`
- Implement real search functionality

#### FooterSection.jsx

- Connect newsletter form to `/api/newsletter`

## Third-Party Integrations

### Pannellum.js for 360° Tours

- Integration needed for real 360° panoramic tours
- Replace demo panorama URLs with actual monastery tour data
- Implement hotspot functionality with real monastery information

### Map Integration (Future)

- Consider integrating Mapbox or Google Maps for real interactive mapping
- Replace static map image with dynamic map tiles

## Environment Variables Needed

```env
# Backend
MONGODB_URI=<existing>
CLOUDINARY_URL=<for image storage>
PANNELLUM_API_KEY=<if using Pannellum services>

# Frontend
REACT_APP_BACKEND_URL=<existing>
REACT_APP_MAP_API_KEY=<for mapping services>
```

## Testing Strategy

1. Test each API endpoint individually using Postman/curl
2. Verify data transformation from MongoDB to frontend format
3. Test search and pagination functionality
4. Validate 360° tour integration
5. Confirm all interactive elements work with real data

## Performance Considerations

- Implement image lazy loading for monastery and artifact images
- Add caching for frequently accessed monastery data
- Optimize search queries with proper indexing
- Consider CDN for static assets and tour panoramas

## Security Considerations

- Validate all user inputs for search and newsletter signup
- Implement rate limiting for API endpoints
- Secure file upload endpoints if adding admin functionality
- Add proper CORS configuration for frontend access

This contracts document serves as the bridge between the current frontend implementation with mock data and the backend integration requirements.
