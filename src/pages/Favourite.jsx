import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { FaHeartCircleXmark } from "react-icons/fa6";
import { removeFavorite } from "../redux/slices/favouriteSlice";

const Favorites = () => {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorite.favorites);

  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center my-6">
          <h2 className="text-3xl font-bold text-yellow-500">My Favorite Recipes</h2>
        </div>

        {favorites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((recipe) => (
              <div
                key={recipe.id}
                className="bg-white rounded-2xl shadow-lg p-6 flex flex-col transition-transform transform hover:scale-105 hover:shadow-2xl"
              >
                <h3 className="text-2xl font-bold text-center mb-3 truncate text-gray-800">
                  {recipe.title}
                </h3>

                <div className="flex-grow my-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-700">Ingredients</h4>
                    <ul className="list-disc list-inside text-sm text-gray-600 max-h-24 overflow-y-auto">
                      {recipe.ingredients.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2 mt-4">
                    <h4 className="font-semibold text-gray-700">Steps</h4>
                    <ol className="list-decimal list-inside text-sm text-gray-600 max-h-24 overflow-y-auto">
                      {recipe.steps.map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="mt-auto flex justify-center pt-4 border-t border-gray-100">
                  <button
                    className="text-red-500 text-2xl transition-transform transform hover:scale-110 flex items-center gap-1"
                    onClick={() => dispatch(removeFavorite(recipe.id))}
                  >
                    <FaHeartCircleXmark /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center mt-20">
            <img
              src="https://i.pinimg.com/originals/68/d8/7c/68d87c8acc715b3d16e1b817566b41ea.gif"
              alt="Empty Favorites"
              width={300}
              className="mb-3"
            />
            <h4 className="fw-bold text-gray-500 text-xl">No Favorite Recipes Yet!</h4>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
