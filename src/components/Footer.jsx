// src/components/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-pink-600 text-white py-6 text-center">
      <p>© {new Date().getFullYear()} Cake n Bake. All rights reserved.</p>
      <p className="mt-2">Follow us on Instagram, Facebook, and Twitter!</p>
    </footer>
  );
};

export default Footer;
