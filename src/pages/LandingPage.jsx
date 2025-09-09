import React from 'react';
import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <div className="bg-gray-50">

      <div
        className="relative h-110 flex items-center justify-center text-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://cdn.pixabay.com/photo/2017/03/10/13/57/cooking-2132874_1280.jpg')" }}
      >
        <div className="bg-black bg-opacity-50 p-8 rounded">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Welcome to TastyTrail</h1>
          <p className="text-lg md:text-2xl text-white mb-6">Discover & Save Your Favorite Recipes</p>
          <Link to="/recipies" className="bg-yellow-400 text-white font-bold px-6 py-3 rounded-full shadow-lg hover:bg-yellow-500 transition">
            Start Cooking
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">Featured Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center">
            <img src="https://cdn-icons-png.flaticon.com/512/1046/1046822.png" alt="Breakfast" className="mx-auto w-20 h-20 mb-4"/>
            <h3 className="text-xl font-semibold mb-2">Breakfast</h3>
            <p className="text-gray-500 mb-2">Delicious morning recipes to kickstart your day</p>
            <Link to="/recipies" className="text-yellow-500 font-bold hover:underline">View Recipes</Link>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center">
            <img src="https://cdn-icons-png.flaticon.com/512/1046/1046861.png" alt="Desserts" className="mx-auto w-20 h-20 mb-4"/>
            <h3 className="text-xl font-semibold mb-2">Desserts</h3>
            <p className="text-gray-500 mb-2">Sweet treats to satisfy your cravings</p>
            <Link to="/recipies" className="text-yellow-500 font-bold hover:underline">View Recipes</Link>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center">
            <img src="https://cdn-icons-png.flaticon.com/512/1046/1046857.png" alt="Snacks" className="mx-auto w-20 h-20 mb-4"/>
            <h3 className="text-xl font-semibold mb-2">Snacks</h3>
            <p className="text-gray-500 mb-2">Tasty bites for anytime hunger</p>
            <Link to="/recipies" className="text-yellow-500 font-bold hover:underline">View Recipes</Link>
          </div>

        </div>
      </div>

     

      
    </div>
  );
}

export default LandingPage;
