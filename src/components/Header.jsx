import React from 'react';
import { Link } from 'react-router-dom';
import { FaUtensils, FaHeart } from 'react-icons/fa';

function Header() {
  return (
    <nav className="bg-gray-900 text-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          <Link to="/" className="flex items-center space-x-2 font-bold text-xl text-yellow-400">
            <FaUtensils size={24} />
            <span>TastyTrail</span>
          </Link>

          <div className="hidden md:flex space-x-6 items-center">
            <Link to="/" className="hover:text-yellow-400 transition">Home</Link>
            <Link to="/recipies" className="hover:text-yellow-400 transition">Recipes</Link>
            <Link to="/about" className="hover:text-yellow-400 transition">About</Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/fav" className="hover:text-red-500 transition">
              <FaHeart size={20} />
            </Link>
          </div>

        </div>
      </div>

      <div className="md:hidden bg-gray-800 px-4 pt-2 pb-4 space-y-2">
        <Link to="/" className="block py-2 px-3 hover:bg-gray-700 rounded">Home</Link>
        <Link to="/recipes" className="block py-2 px-3 hover:bg-gray-700 rounded">Recipes</Link>
        <Link to="/addrecipies" className="block py-2 px-3 hover:bg-gray-700 rounded">Add Recipes</Link>
        <div className="flex space-x-4 mt-2">
          <Link to="/fav" className="hover:text-red-500 transition"><FaHeart size={20} /></Link>
        </div>
      </div>
    </nav>
  );
}

export default Header;
