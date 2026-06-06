import React, { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import FoodCard from "./FoodCard";

const Menulist = () => {
  const [foodData, setFoodData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleToast = (name) => toast.success(`Added ${name} to cart`);

  useEffect(() => {
    const fetchFoodData = async () => {
      try {
        const response = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
        
        if (!response.ok) {
          throw new Error("Failed to fetch food data");
        }
        
        const data = await response.json();
        
        // Transform the API data to match your FoodCard component's expected format
        const transformedData = data.meals.map(meal => ({
          id: meal.idMeal,
          name: meal.strMeal,
          price: Math.floor(Math.random() * 20) + 5, // Random price between 5-25 since API doesn't provide price
          desc: meal.strInstructions.substring(0, 100) + "...", // Shorten instructions
          rating: (Math.random() * 2 + 3).toFixed(1), // Random rating between 3-5
          img: meal.strMealThumb
        }));
        
        setFoodData(transformedData);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
        toast.error("Failed to load food items");
      }
    };

    fetchFoodData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64 text-red-500">
        {error}
      </div>
    );
  }

  if (!foodData || foodData.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <p>No food items available</p>
      </div>
    );
  }

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <div className="py-5">
        <span className="flex items-center justify-center lg:w-full lg:h[100vw] lg:my-14">
          <h1 className="text-2xl font-bold lg:text-5xl">
            Find the <span className="font-serif text-yellow">Best</span> food
          </h1>
        </span>
        <div className="flex flex-wrap justify-center gap-10 lg:mx-20">
          {foodData.map((food) => (
            <FoodCard
              key={food.id}
              id={food.id}
              name={food.name}
              price={food.price}
              desc={food.desc}
              rating={food.rating}
              img={food.img}
              handleToast={handleToast}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Menulist;