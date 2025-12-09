// backend/models/Hotel.js
import mongoose from "mongoose";

const hotelSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  address: { type: String, default: "" },
  city: { type: String, default: "" },
  country: { type: String, default: "" },
  stars: { type: Number, min: 0, max: 5, default: 0 },
  images: [{ type: String }], // file paths or URLs
  amenities: [{ type: String }],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // admin who created
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const Hotel = mongoose.model("Hotel", hotelSchema);
