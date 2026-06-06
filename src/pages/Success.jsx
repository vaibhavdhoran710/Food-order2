import React, { useEffect, useState } from "react";
import { PropagateLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";

const Success = () => {
   const [loading, setLoading] = useState(true);
   const navigate = useNavigate();

   useEffect(() => {
      const timer = setTimeout(() => {
         setLoading(false);
      }, 3000);

      return () => clearTimeout(timer);
   }, []);

   return (
      <div className="flex flex-col items-center justify-center h-screen">
         {loading ? (
            <PropagateLoader color="#ffb703" size={15} />
         ) : (
            <div className="text-center p-6 bg-white rounded-lg shadow-lg max-w-md mx-4">
               <h1 className="mb-4 text-2xl font-bold text-yellow">
                  Order Successful! 🎉
               </h1>
               <p className="mb-6 text-gray-700">
                  Your order has been placed successfully
               </p>
               <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button
                     onClick={() => navigate("/")}
                     className="px-6 py-2 font-semibold text-white bg-yellow rounded-md hover:bg-yellow-600 transition-colors"
                  >
                     Go to Home
                  </button>
                  <button
                     onClick={() => navigate("/menu")}
                     className="px-6 py-2 font-semibold text-black bg-white border border-black rounded-md hover:bg-gray-100 transition-colors"
                  >
                     Go to Menu
                  </button>
               </div>
            </div>
         )}
      </div>
   );
};

export default Success;