import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Scrollbars } from "react-custom-scrollbars-2";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../redux/slices/CartSlice";
import toast from "react-hot-toast";

import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import CartItems from "../components/CartItems";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.cart);
  const dispatch = useDispatch();
  const [selectedItems, setSelectedItems] = useState([]);

  // Calculate Total Price for selected items
  const totalPrice = cartItems
    .filter(item => selectedItems.includes(item.id))
    .reduce((total, item) => total + item.qty * item.price, 0);

  const toggleItemSelection = (itemId) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId) 
        : [...prev, itemId]
    );
  };

  const handleCheckout = () => {
    if (selectedItems.length === 0) {
      toast.error("Please select at least one item to checkout");
      return;
    }
    
   
    const confirmCheckout = window.confirm(
      `Checkout ${selectedItems.length} item(s) for ₹${totalPrice}?`
    );
    
    if (confirmCheckout) {
      
      selectedItems.forEach(itemId => {
        dispatch(removeFromCart({ id: itemId }));
      });
      
      toast.success(`${selectedItems.length} item(s) checked out successfully!`);
      setSelectedItems([]);
    }
  };

  return (
    <>
      <Navbar />

      <div className="flex flex-col max-w-3xl mx-auto space-y-4 sm:p-10 sm:px-2">
        <div className="px-4 md:px-8">
          <h2 className="text-3xl font-bold">Your Cart</h2>
          <p className="mt-3 text-sm font-medium text-gray-700">
            Select items to checkout (click to select)
          </p>
        </div>

        
        <div className="cart-items-container">
          <Scrollbars style={{ height: 350 }}>
            {cartItems.length > 0 ? (
              cartItems.map((food) => (
                <div 
                  key={food.id} 
                  className={`relative cursor-pointer ${selectedItems.includes(food.id) ? 'bg-gray-50' : ''}`}
                  onClick={() => toggleItemSelection(food.id)}
                >
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(food.id)}
                    onChange={() => {}}
                    className="absolute left-2 top-2 h-5 w-5 rounded border-gray-300 text-yellow focus:ring-yellow pointer-events-none"
                  />
                  <CartItems
                    id={food.id}
                    name={food.name}
                    price={food.price}
                    img={food.img}
                    rating={food.rating}
                    qty={food.qty}
                  />
                </div>
              ))
            ) : (
              <h1 className="flex justify-center text-3xl font-bold">
                Your cart is empty!
              </h1>
            )}
          </Scrollbars>
        </div>

        <div className="px-4 md:px-8">
          <div className="space-y-1 text-right md:my-2">
            <p className="font-medium">
              Selected Items Total: 
              <span className="font-semibold ml-2">₹{totalPrice}</span>
            </p>
            <p className="text-sm text-gray-500">
              {selectedItems.length} item(s) selected
            </p>
          </div>
          <div className="flex justify-end space-x-4">
            <Link to={"/menu"}>
              <button
                type="button"
                className="px-4 py-2 text-sm font-semibold text-black border border-black rounded-md shadow-sm hover:bg-gray-50">
                Continue Shopping
              </button>
            </Link>
            {cartItems.length > 0 && (
              <button
                onClick={handleCheckout}
                disabled={selectedItems.length === 0}
                className={`px-4 py-2 text-sm font-semibold rounded-md shadow-sm ${
                  selectedItems.length === 0
                    ? 'bg-gray-300 cursor-not-allowed'
                    : 'bg-yellow hover:bg-yellow-600 text-black'
                }`}
              >
                Checkout Selected ({selectedItems.length})
              </button>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Cart;