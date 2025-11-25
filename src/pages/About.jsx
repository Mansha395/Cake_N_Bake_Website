import React from "react";
import Footer from "../components/Footer";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-pink-50 px-6 py-12 text-center">
      <h1 className="text-4xl font-bold text-pink-600 mb-6">About Cake n Bake</h1>
      <p className="max-w-3xl text-gray-700 mb-6">
        At Cake n Bake, we take pride in crafting the sweetest moments with freshly baked goodies made from the finest ingredients.
        Our passion is delivering delicious treats and creating unforgettable experiences. From classic cakes to innovative pastries, 
        our bakery is your destination for heavenly delights.
      </p>
      <p className="max-w-3xl text-gray-700 mb-6">
        Our team of expert bakers brings creativity, care, and tradition into every bite. Whether you are celebrating a special occasion or just want to enjoy a lovely dessert, Cake n Bake is here to satisfy your cravings!
      </p>
      <Footer />
    </div>
  );
};

export default About;
