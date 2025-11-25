// src/components/MenuCard.jsx
import React from "react";

const MenuCard = ({ name, price, image }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transform transition">
      <img src={image} alt={name} className="w-full h-48 object-cover"/>
      <div className="p-4">
        <h4 className="text-xl font-semibold text-pink-600">{name}</h4>
        <p className="text-gray-700 mt-2">{price}</p>
      </div>
    </div>
  );
};

export default MenuCard;
