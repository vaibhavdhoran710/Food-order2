import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FoodItems from "../components/FoodItems";
import Menulist from "../components/Menulist";

const Menu = () => {
   return (
      <>
         <Navbar />
         <Menulist/>
         <Footer />
      </>
   );
};

export default Menu;
