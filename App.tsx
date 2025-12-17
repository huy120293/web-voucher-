import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import FeaturedCategories from './components/FeaturedCategories';
import ShopeeSection from './components/ShopeeSection';
import CoffeeSection from './components/CoffeeSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex flex-col items-center w-full">
        <Hero />
        <CategoryFilter />
        <FeaturedCategories />
        <CoffeeSection />
        <ShopeeSection />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
