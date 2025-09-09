import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-12">
      
      <div className="bg-yellow-400 text-gray-900 py-10 text-center">
        <h2 className="text-3xl font-bold mb-4">Why Cook With TastyTrail?</h2>
        <p className="max-w-2xl mx-auto mb-6">
          Discover and save your favorite recipes. Get inspired, plan your meals, and enjoy delicious dishes every day!
        </p>
        <Link 
          to="/recipies" 
          className="bg-gray-900 text-yellow-400 font-bold px-6 py-3 rounded-full shadow-lg hover:bg-gray-800 transition"
        >
          Explore Recipes
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div>
          <h3 className="font-semibold text-lg mb-2">Quick Links</h3>
          <ul>
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/recipes" className="hover:underline">Recipes</Link></li>
            <li><Link to="/about" className="hover:underline">About</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-2">Categories</h3>
          <ul>
            <li><Link to="/recipes?category=breakfast" className="hover:underline">Breakfast</Link></li>
            <li><Link to="/recipes?category=desserts" className="hover:underline">Desserts</Link></li>
            <li><Link to="/recipes?category=snacks" className="hover:underline">Snacks</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-2">Follow Us</h3>
          <div className="flex space-x-4 mt-2">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-yellow-400"><FaFacebook size={24} /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-yellow-400"><FaTwitter size={24} /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-yellow-400"><FaInstagram size={24} /></a>
          </div>
        </div>

      </div>

      <div className="bg-gray-800 text-gray-400 py-4 text-center text-sm">
        &copy; 2025 TastyTrail. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
