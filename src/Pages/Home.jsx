import React, { useState } from 'react';

// Data
import { categories, featuredProducts } from '../data/mockData';

// Components
import AnnouncementBar from '../Components/AnnouncementBar';
import Navbar from '../Navbers/Navbar';
import HeroSection from '../Components/HeroSection';
import Features from '../Components/Features';
import CategoryList from '../Components/CategoryList';
import FeaturedProducts from '../Components/FeaturedProducts';
import Newsletter from '../Components/Newsletter';
import FeaturedCollection from '../Components/FeaturedCollection';
import WorkshopFeature from '../Components/WorkshopFeature';
import SocialAccounts from '../Components/SocialAccounts';
import VideoSlider from '../Components/VideoSlider';


export default function Home() {
  const [cartCount, setCartCount] = useState(2);
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* <AnnouncementBar /> */}
      
      <main>
        <HeroSection />
        {/* <Features /> */}
        <WorkshopFeature/>
        <SocialAccounts/>
        <VideoSlider/>

       
      </main>

    </div>
  );
}