import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { addRecipe, updateRecipe, deleteRecipe } from "../redux/slices/recipeSlice";
import { addFavorite, removeFavorite } from "../redux/slices/favouriteSlice";

function Recipes() {
  const dispatch = useDispatch();
  const recipes = useSelector((state) => state.recipe.recipes);
  const favorites = useSelector((state) => state.favorite.favorites);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({ title: "", ingredients: "", steps: "" });
  const [editingId, setEditingId] = useState(null);

  const openAddModal = () => {
    setEditingId(null);
    setForm({ title: "", ingredients: "", steps: "" });
    setIsModalOpen(true);
  };

  const openEditModal = (recipe) => {
    setEditingId(recipe.id);
    setForm({
      title: recipe.title,
      ingredients: recipe.ingredients.join("\n"),
      steps: recipe.steps.join("\n"),
    });
    setIsModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (!form.title || !form.ingredients || !form.steps) return;

    const recipeData = {
      id: editingId || Date.now(),
      title: form.title,
      ingredients: form.ingredients.split("\n").filter(Boolean),
      steps: form.steps.split("\n").filter(Boolean),
    };

    if (editingId) dispatch(updateRecipe(recipeData));
    else dispatch(addRecipe(recipeData));

    setForm({ title: "", ingredients: "", steps: "" });
    setEditingId(null);
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    dispatch(deleteRecipe(id));
  };

  const handleFavorite = (recipe) => {
    const isFavorited = favorites.some((fav) => fav.id === recipe.id);
    if (isFavorited) dispatch(removeFavorite(recipe.id));
    else dispatch(addFavorite(recipe));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col sm:flex-row justify-between items-center py-6 border-b border-gray-200">
          <h1 className="text-lg sm:text-xl font-semibold text-yellow-500 text-center sm:text-left mb-4 sm:mb-0">
            "Cooking is love made visible 🍳"
          </h1>
          <button
            onClick={openAddModal}
            className="flex items-center space-x-2 px-6 py-3 bg-yellow-400 hover:bg-yellow-500 transition-all text-white font-medium rounded-full shadow-lg transform hover:scale-105"
          >
            <span className="text-xl">+</span>
            <span>Add New Recipe</span>
          </button>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 py-8">
          {recipes.map((recipe) => {
            const isFavorited = favorites.some((fav) => fav.id === recipe.id);
            return (
              <div
                key={recipe.id}
                className="bg-white rounded-2xl shadow-lg p-6 flex flex-col transition-all transform hover:scale-105 hover:shadow-2xl"
              >
                <h3 className="text-2xl font-bold text-center mb-2 truncate text-gray-800">
                  {recipe.title}
                </h3>

                <div className="flex-grow my-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-700">Ingredients</h4>
                    <ul className="list-disc list-inside text-sm text-gray-600 max-h-24 overflow-hidden">
                      {recipe.ingredients.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-2 mt-4">
                    <h4 className="font-semibold text-gray-700">Steps</h4>
                    <ol className="list-decimal list-inside text-sm text-gray-600 max-h-24 overflow-hidden">
                      {recipe.steps.map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="mt-auto flex justify-between items-center pt-4 border-t border-gray-100">
                  <button
                    onClick={() => handleFavorite(recipe)}
                    className="text-red-500 text-2xl transition-transform transform hover:scale-110"
                  >
                    {isFavorited ? <FaHeart /> : <FaRegHeart />}
                  </button>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => openEditModal(recipe)}
                      className="p-2 rounded-full text-blue-500 hover:text-blue-600 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(recipe.id)}
                      className="p-2 rounded-full text-red-500 hover:text-red-600 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg p-6 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
            <h2 className="text-3xl font-bold text-center text-yellow-500 mb-6">
              {editingId ? "Edit Recipe" : "Add New Recipe"}
            </h2>
            <form className="space-y-4">
              <input
                type="text"
                name="title"
                placeholder="Recipe Title"
                value={form.title}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
              />
              <textarea
                name="ingredients"
                placeholder="Ingredients (one per line)"
                value={form.ingredients}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg h-24 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
              />
              <textarea
                name="steps"
                placeholder="Steps (one per line)"
                value={form.steps}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-lg h-24 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
              />
              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-3 border border-gray-300 rounded-full text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-6 py-3 bg-yellow-400 text-white rounded-full hover:bg-yellow-500 transition-colors"
                >
                  {editingId ? "Update Recipe" : "Add Recipe"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recipes;
