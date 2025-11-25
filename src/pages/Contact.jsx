import React, { useState } from "react";
import Footer from "../components/Footer";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting us, " + formData.name + "!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-pink-50 flex flex-col items-center justify-center py-12 px-6">
      <h1 className="text-4xl font-bold text-pink-600 mb-8">Contact Us</h1>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <label className="block mb-4">
          <span className="text-gray-700 font-semibold">Name:</span>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="form-input"
          />
        </label>
        <label className="block mb-4">
          <span className="text-gray-700 font-semibold">Email:</span>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="form-input"
          />
        </label>
        <label className="block mb-6">
          <span className="text-gray-700 font-semibold">Message:</span>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="4"
            className="form-input"
          ></textarea>
        </label>
        <button
          type="submit"
          className="btn-primary"
        >
          Send Message
        </button>
      </form>
      <Footer />
    </div>
  );
};

export default Contact;
