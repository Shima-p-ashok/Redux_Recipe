import React from "react";
import { FaUtensils, FaLeaf, FaHeart } from "react-icons/fa";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="relative bg-yellow-50 py-24 px-6 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 text-yellow-600">
            About TastyTrail
          </h1>
          <p className="text-lg sm:text-xl text-gray-700 mb-8">
            TastyTrail is your personal culinary companion — a place to explore, save, 
            and enjoy your favorite recipes. From easy weeknight dinners to gourmet treats, 
            discover recipes that inspire you and make cooking a joyful experience.
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <span className="inline-block px-4 py-2 bg-yellow-400 text-white font-semibold rounded-full shadow">
              Explore Recipes
            </span>
            <span className="inline-block px-4 py-2 bg-green-400 text-white font-semibold rounded-full shadow">
              Save Favorites
            </span>
          </div>
        </div>
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-300 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-yellow-200 rounded-full opacity-20 animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
          Why Choose Us
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:scale-105 transition-transform">
            <FaUtensils className="text-yellow-400 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Delicious Recipes</h3>
            <p className="text-gray-600">
              Explore a wide variety of recipes from simple snacks to gourmet meals.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:scale-105 transition-transform">
            <FaLeaf className="text-green-400 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Healthy Choices</h3>
            <p className="text-gray-600">
              Keep track of ingredients and make meals that are good for you.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:scale-105 transition-transform">
            <FaHeart className="text-red-400 text-4xl mb-4 mx-auto" />
            <h3 className="text-xl font-semibold mb-2">Favorites & Sharing</h3>
            <p className="text-gray-600">
              Save your favorite recipes and share them with your friends and family.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">About the Creator</h2>
          <p className="text-gray-600 mb-6">
            MyRecipeBook is built with love for people who enjoy cooking and exploring new flavors. 
            Our goal is to make recipe discovery, saving, and sharing easy and fun.
          </p>
          <p className="text-gray-600">
            This app is a personal project to help food lovers organize their favorite recipes, try new dishes, 
            and make cooking a joyful experience.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
