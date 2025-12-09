import React, { useState } from "react";
import api from "../api";

export default function CreateHotel() {
  const [form, setForm] = useState({
    name: "",
    location: "",
    pricePerNight: "",
    description: "",
    amenities: "",
    images: "",
  });
  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const imagesArray = form.images
        ? form.images.split(",").map((x) => x.trim())
        : [];
      const payload = {
        ...form,
        images: imagesArray,
        pricePerNight: Number(form.pricePerNight),
        amenities: form.amenities
          ? form.amenities.split(",").map((a) => a.trim())
          : [],
      };
      const res = await api.post("/hotels/create", payload);
      setMsg("Hotel created successfully 🎉");
      setForm({
        name: "",
        location: "",
        pricePerNight: "",
        description: "",
        amenities: "",
        images: "",
      });
    } catch (err) {
      setMsg(err.response?.data?.error || err.message || "Error ❌");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 mt-10 animate-fadeIn">
      <h3 className="text-2xl font-bold text-primary-700 mb-6 text-center">
        Create Hotel
      </h3>

      {msg && (
        <div className="mb-4 text-center text-sm font-medium text-white bg-gradient-to-r from-green-400 to-blue-500 px-4 py-2 rounded animate-pulse">
          {msg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {["name", "location", "pricePerNight"].map((field) => (
          <input
            key={field}
            name={field}
            value={form[field]}
            onChange={handleChange}
            placeholder={field === "pricePerNight" ? "Price per night" : field.charAt(0).toUpperCase() + field.slice(1)}
            className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 outline-none"
          />
        ))}

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-300 outline-none"
        />

        <input
          name="amenities"
          value={form.amenities}
          onChange={handleChange}
          placeholder="Amenities (comma separated)"
          className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-300 outline-none"
        />

        <input
          name="images"
          value={form.images}
          onChange={handleChange}
          placeholder="Image URLs (comma separated)"
          className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-pink-500 focus:ring-2 focus:ring-pink-200 transition-all duration-300 outline-none"
        />

        <div className="flex gap-4 justify-center mt-4">
          <button
            type="submit"
            className="px-6 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-lg transform hover:scale-105 hover:shadow-2xl transition duration-300"
          >
            Create
          </button>

          <button
            type="button"
            onClick={() =>
              setForm({
                name: "",
                location: "",
                pricePerNight: "",
                description: "",
                amenities: "",
                images: "",
              })
            }
            className="px-6 py-2 rounded-xl border-2 border-purple-400 text-purple-600 font-semibold transform hover:scale-105 hover:bg-purple-50 transition duration-300"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
