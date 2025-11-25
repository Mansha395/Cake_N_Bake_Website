// src/components/MenuGrid.jsx
import React from "react";
import MenuCard from "./MenuCard";
import { menuData } from "../../menuData";

const MenuGrid = () => {
  return (
    <section className="py-16 px-6 md:px-20">
      <h3 className="text-3xl font-semibold text-pink-600 mb-8 text-center">Our Menu</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {menuData.map(item => (
          <MenuCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
};

export default MenuGrid;
