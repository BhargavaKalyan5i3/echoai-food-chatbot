import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const RESTAURANTS = [
  {
    id: 1,
    name: "The Bangalore Cafe",
    rating: 4.5,
    ratingCount: 1240,
    cuisines: ["Cafe", "Italian", "Continental"],
    costForTwo: 1200,
    deliveryTime: "30-35 min",
    address: "Indiranagar, Bangalore",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop",
    offer: "50% off up to ₹100",
    isPromoted: false,
    isVeg: false,
    distance: "1.2 km"
  },
  {
    id: 2,
    name: "Sattvam Pure Veg",
    rating: 4.3,
    ratingCount: 876,
    cuisines: ["North Indian", "South Indian", "Gujarati"],
    costForTwo: 600,
    deliveryTime: "20-25 min",
    address: "Jayanagar, Bangalore",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop",
    offer: "20% off",
    isPromoted: true,
    isVeg: true,
    distance: "0.8 km"
  },
  {
    id: 4,
    name: "Sushi Paradise",
    rating: 4.7,
    ratingCount: 1890,
    cuisines: ["Japanese", "Sushi", "Asian"],
    costForTwo: 1800,
    deliveryTime: "40-45 min",
    address: "MG Road, Bangalore",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop",
    offer: "Buy 1 Get 1",
    isPromoted: false,
    isVeg: false,
    distance: "3.1 km"
  },
  {
    id: 5,
    name: "Anna's Kitchen",
    rating: 4.4,
    ratingCount: 1567,
    cuisines: ["South Indian", "Kerala", "Seafood"],
    costForTwo: 500,
    deliveryTime: "25-30 min",
    address: "BTM Layout, Bangalore",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    offer: "15% off",
    isPromoted: false,
    isVeg: false,
    distance: "1.8 km"
  },
  {
    id: 6,
    name: "The Green Bowl",
    rating: 4.2,
    ratingCount: 654,
    cuisines: ["Healthy", "Salads", "Smoothies"],
    costForTwo: 450,
    deliveryTime: "20-25 min",
    address: "HSR Layout, Bangalore",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    offer: "Free smoothie on first order",
    isPromoted: true,
    isVeg: true,
    distance: "1.5 km"
  },
  {
    id: 7,
    name: "Pizza Express",
    rating: 4.1,
    ratingCount: 2340,
    cuisines: ["Pizza", "Italian", "Fast Food"],
    costForTwo: 700,
    deliveryTime: "30-35 min",
    address: "Whitefield, Bangalore",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
    offer: "2 large pizzas at ₹999",
    isPromoted: false,
    isVeg: false,
    distance: "4.2 km"
  },
  {
    id: 8,
    name: "Dragon Wok",
    rating: 4.3,
    ratingCount: 1123,
    cuisines: ["Chinese", "Thai", "Oriental"],
    costForTwo: 650,
    deliveryTime: "30-35 min",
    address: "Marathahalli, Bangalore",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=300&fit=crop",
    offer: "25% off on orders above ₹500",
    isPromoted: false,
    isVeg: false,
    distance: "3.5 km"
  },
  {
    id: 9,
    name: "Melt House - Burgers",
    rating: 4.5,
    ratingCount: 1890,
    cuisines: ["Burgers", "American", "Fast Food"],
    costForTwo: 550,
    deliveryTime: "25-30 min",
    address: "JP Nagar, Bangalore",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    offer: "Combo offer at ₹349",
    isPromoted: false,
    isVeg: false,
    distance: "2.0 km"
  },
  {
    id: 10,
    name: "Dessert Heaven",
    rating: 4.8,
    ratingCount: 3045,
    cuisines: ["Desserts", "Bakery", "Ice Cream"],
    costForTwo: 400,
    deliveryTime: "20-25 min",
    address: "Saket, Bangalore",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop",
    offer: "Buy 2 pastries get 1 free",
    isPromoted: false,
    isVeg: true,
    distance: "1.0 km"
  },
  {
    id: 11,
    name: "Coastal Crab",
    rating: 4.4,
    ratingCount: 987,
    cuisines: ["Seafood", "Mangalorean", "Coastal"],
    costForTwo: 1500,
    deliveryTime: "40-45 min",
    address: "Malleshwaram, Bangalore",
    image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=400&h=300&fit=crop",
    offer: "20% off on seafood platters",
    isPromoted: true,
    isVeg: false,
    distance: "2.8 km"
  },
  {
    id: 12,
    name: "Tandoori Flame",
    rating: 4.2,
    ratingCount: 1456,
    cuisines: ["North Indian", "Punjabi", "Tandoor"],
    costForTwo: 750,
    deliveryTime: "30-35 min",
    address: "Rajajinagar, Bangalore",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop",
    offer: "Family dinner at ₹999",
    isPromoted: false,
    isVeg: false,
    distance: "3.0 km"
  }
]

const CUISINE_CATEGORIES = [
  { name: "Biryani", emoji: "🍛", color: "#FFF3E0" },
  { name: "Burgers", emoji: "🍔", color: "#FFEBEE" },
  { name: "Pizza", emoji: "🍕", color: "#E8F5E9" },
  { name: "Chinese", emoji: "🥟", color: "#FFF8E1" },
  { name: "South Indian", emoji: "🥞", color: "#E3F2FD" },
  { name: "Desserts", emoji: "🍰", color: "#FCE4EC" },
  { name: "Beverages", emoji: "🥤", color: "#E0F7FA" },
  { name: "North Indian", emoji: "🍛", color: "#FBE9E7" }
]

const COLLECTIONS = [
  {
    title: "Trending This Week",
    description: "Most popular restaurants in your area",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop",
    places: 28
  },
  {
    title: "Perfect for Dates",
    description: "Romantic dining experiences",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
    places: 22
  },
  {
    title: "Cafes & Bakeries",
    description: "Cozy spots for coffee & desserts",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop",
    places: 34
  }
]

function StarRating({ rating }) {
  const color = rating >= 4.5 ? '#238636' : rating >= 4.0 ? '#1E8E3E' : rating >= 3.5 ? '#9C27B0' : '#E23744'
  return (
    <span className="restaurant-rating" style={{ backgroundColor: color }}>
      <span>★</span> {rating}
    </span>
  )
}

function VegBadge() {
  return (
    <svg className="veg-badge" width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="1" y="1" width="12" height="12" rx="2" stroke="#0F8A65" strokeWidth="1.5"/>
      <circle cx="7" cy="7" r="3" fill="#0F8A65"/>
    </svg>
  )
}

export default function Homepage() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCuisine, setSelectedCuisine] = useState('')
  const [sortBy, setSortBy] = useState('popularity')
  const [activeFilter, setActiveFilter] = useState('delivery')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const filteredRestaurants = RESTAURANTS
    .filter(r => 
      (selectedCuisine === '' || r.cuisines.some(c => c.toLowerCase().includes(selectedCuisine.toLowerCase()))) &&
      (searchQuery === '' || 
        r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.cuisines.some(c => c.toLowerCase().includes(searchQuery.toLowerCase())) ||
        r.address.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      switch(sortBy) {
        case 'rating': return b.rating - a.rating
        case 'cost-low': return a.costForTwo - b.costForTwo
        case 'cost-high': return b.costForTwo - a.costForTwo
        case 'delivery-time': return parseInt(a.deliveryTime) - parseInt(b.deliveryTime)
        default: return b.rating * b.ratingCount - a.rating * a.ratingCount
      }
    })

  return (
    <div className="zomato-page">
      {/* Header */}
      <header className={`zomato-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
          <div className="header-left">
            <div className="logo" onClick={() => navigate('/home')}>
              <span className="logo-icon">🍽️</span>
              <span className="logo-text">ECO<span className="logo-accent">Restaurant</span></span>
            </div>
          </div>
          <div className="header-center">
            <div className="search-bar">
              <div className="location-selector">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#E23744" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span className="location-text">Bangalore</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </div>
              <div className="search-divider"></div>
              <div className="search-input-wrapper">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <input 
                  type="text" 
                  placeholder="Search for restaurant, cuisine or a dish..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
              </div>
            </div>
          </div>
          <div className="header-right">
            <button className="header-btn login-btn" onClick={() => navigate('/login')}>Log in</button>
            <button className="header-btn signup-btn" onClick={() => navigate('/signup')}>Sign up</button>
          </div>
        </div>
      </header>

      {/* Service Tabs */}
      <div className="service-tabs">
        <div className="service-tabs-container">
          <button 
            className={`service-tab ${activeFilter === 'delivery' ? 'active' : ''}`}
            onClick={() => setActiveFilter('delivery')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="1" y="3" width="15" height="13"/>
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
              <circle cx="5.5" cy="18.5" r="2.5"/>
              <circle cx="18.5" cy="18.5" r="2.5"/>
            </svg>
            <span>Delivery</span>
          </button>
          <button 
            className={`service-tab ${activeFilter === 'dining' ? 'active' : ''}`}
            onClick={() => setActiveFilter('dining')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
              <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
              <line x1="6" y1="1" x2="6" y2="4"/>
              <line x1="10" y1="1" x2="10" y2="4"/>
              <line x1="14" y1="1" x2="14" y2="4"/>
            </svg>
            <span>Dining Out</span>
          </button>
          <button 
            className={`service-tab ${activeFilter === 'nightlife' ? 'active' : ''}`}
            onClick={() => setActiveFilter('nightlife')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
            </svg>
            <span>Nightlife</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="main-content">
        {/* Hero Banner */}
        <div className="hero-banner">
          <div className="hero-content">
            <h1 className="hero-title">Best Restaurants in Bangalore</h1>
            <p className="hero-subtitle">Explore curated lists of top restaurants, cafes, pubs, and bars in Bangalore, based on trends</p>
          </div>
        </div>

        {/* Collections Section */}
        <section className="collections-section">
          <div className="section-header">
            <div>
              <h2 className="section-title">Collections</h2>
              <p className="section-subtitle">Explore curated lists of top restaurants, cafes, pubs, and bars in Bangalore</p>
            </div>
            <button className="see-all-btn">
              <span>All collections in Bangalore</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>
          <div className="collections-grid">
            {COLLECTIONS.map((collection, idx) => (
              <div key={idx} className="collection-card">
                <img src={collection.image} alt={collection.title} className="collection-image" />
                <div className="collection-overlay"></div>
                <div className="collection-info">
                  <h3 className="collection-title">{collection.title}</h3>
                  <p className="collection-desc">{collection.description}</p>
                  <span className="collection-places">{collection.places} places →</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cuisine Categories */}
        <section className="cuisine-section">
          <h2 className="section-title">Inspiration for your first order</h2>
          <div className="cuisine-grid">
            {CUISINE_CATEGORIES.map((cuisine, idx) => (
              <div 
                key={idx} 
                className={`cuisine-card ${selectedCuisine === cuisine.name ? 'active' : ''}`}
                style={{ backgroundColor: cuisine.color }}
                onClick={() => setSelectedCuisine(selectedCuisine === cuisine.name ? '' : cuisine.name)}
              >
                <span className="cuisine-emoji">{cuisine.emoji}</span>
                <span className="cuisine-name">{cuisine.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Restaurant Listings */}
        <section className="restaurant-listing-section">
          <div className="listing-header">
            <div className="listing-header-left">
              <h2 className="section-title">
                Restaurants to explore 
                {activeFilter === 'delivery' && ' (Delivery)'}
                {activeFilter === 'dining' && ' (Dining Out)'}
                {activeFilter === 'nightlife' && ' (Nightlife)'}
              </h2>
            </div>
            <div className="listing-filters">
              <button 
                className={`filter-btn ${sortBy === 'popularity' ? 'active' : ''}`}
                onClick={() => setSortBy('popularity')}
              >
                Popularity
              </button>
              <button 
                className={`filter-btn ${sortBy === 'rating' ? 'active' : ''}`}
                onClick={() => setSortBy('rating')}
              >
                Rating
              </button>
              <button 
                className={`filter-btn ${sortBy === 'cost-low' ? 'active' : ''}`}
                onClick={() => setSortBy('cost-low')}
              >
                Cost: Low to High
              </button>
              <button 
                className={`filter-btn ${sortBy === 'cost-high' ? 'active' : ''}`}
                onClick={() => setSortBy('cost-high')}
              >
                Cost: High to Low
              </button>
              <button 
                className={`filter-btn ${sortBy === 'delivery-time' ? 'active' : ''}`}
                onClick={() => setSortBy('delivery-time')}
              >
                Delivery Time
              </button>
            </div>
          </div>

          {filteredRestaurants.length === 0 && (
            <div className="no-results">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#ddd" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                <line x1="8" y1="11" x2="14" y2="11"/>
              </svg>
              <h3>No restaurants found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          )}

          <div className="restaurant-grid">
            {filteredRestaurants.map((restaurant) => (
              <div key={restaurant.id} className="restaurant-card">
                <div className="restaurant-image-wrapper">
                  <img 
                    src={restaurant.image} 
                    alt={restaurant.name}
                    className="restaurant-image"
                    loading="lazy"
                  />
                  <div className="restaurant-offer-badge">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                    {restaurant.offer}
                  </div>
                  {restaurant.isPromoted && (
                    <div className="promoted-badge">Promoted</div>
                  )}
                  {activeFilter === 'delivery' && (
                    <div className="delivery-time-badge">{restaurant.deliveryTime}</div>
                  )}
                </div>
                <div className="restaurant-card-content">
                  <div className="restaurant-card-header">
                    <h3 className="restaurant-name">{restaurant.name}</h3>
                    <StarRating rating={restaurant.rating} />
                  </div>
                  <div className="restaurant-details">
                    <div className="cuisine-tags">
                      {restaurant.isVeg && <VegBadge />}
                      {restaurant.cuisines.slice(0, 3).map((cuisine, idx) => (
                        <span key={idx} className="cuisine-tag">{cuisine}{idx < Math.min(restaurant.cuisines.length, 3) - 1 ? ',' : ''}</span>
                      ))}
                    </div>
                    <div className="cost-info">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M8 12h8"/>
                      </svg>
                      <span>₹{restaurant.costForTwo} for two</span>
                    </div>
                  </div>
                  <div className="restaurant-footer">
                    <div className="location-info">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                      <span className="location-name">{restaurant.address.split(',')[0]}</span>
                      <span className="distance-badge">{restaurant.distance}</span>
                    </div>
                    <div className="rating-count">({restaurant.ratingCount.toLocaleString()} ratings)</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="zomato-footer">
        <div className="footer-container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="logo">
                <span className="logo-icon">🍽️</span>
                <span className="logo-text">ECO<span className="logo-accent">Restaurant</span></span>
              </div>
              <p className="footer-tagline">Discover the best food & drinks in Bangalore</p>
            </div>
            <div className="footer-links">
              <div className="footer-col">
                <h4>ABOUT ECO</h4>
                <a href="#about">About Us</a>
                <a href="#culture">Culture</a>
                <a href="#blog">Blog</a>
                <a href="#careers">Careers</a>
                <a href="#contact">Contact</a>
              </div>
              <div className="footer-col">
                <h4>FOR FOODIES</h4>
                <a href="#code">Use Promo Code</a>
                <a href="#explore">Explore Cities</a>
                <a href="#map">Restaurant Map</a>
                <a href="#bookmark">Bookmarks</a>
              </div>
              <div className="footer-col">
                <h4>FOR RESTAURANTS</h4>
                <a href="#partner">Partner With Us</a>
                <a href="#apps">Apps For You</a>
                <a href="#business">Business</a>
                <a href="#insights">Insights</a>
              </div>
              <div className="footer-col">
                <h4>FOLLOW US</h4>
                <div className="social-links">
                  <a href="#instagram" className="social-link" aria-label="Instagram">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                    </svg>
                  </a>
                  <a href="#facebook" className="social-link" aria-label="Facebook">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                    </svg>
                  </a>
                  <a href="#twitter" className="social-link" aria-label="Twitter">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                    </svg>
                  </a>
                  <a href="#youtube" className="social-link" aria-label="YouTube">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
                      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
                    </svg>
                  </a>
                </div>
                <div className="app-downloads">
                  <h4>GET THE APP</h4>
                  <div className="app-badges">
                    <div className="app-badge">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="3" width="20" height="18" rx="2"/><path d="M12 8v8M8 12h8"/></svg>
                      <span>App Store</span>
                    </div>
                    <div className="app-badge">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="18" r="1"/></svg>
                      <span>Google Play</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-divider"></div>
          <div className="footer-bottom">
            <p>&copy; 2026 ECO-Restaurant. All rights reserved. Developed with ❤️ in Bangalore.</p>
            <div className="footer-bottom-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#security">Security</a>
              <a href="#sitemap">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
