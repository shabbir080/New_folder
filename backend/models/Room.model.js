import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    hotel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hotel",
      required: true,
    },
    roomNumber: {
      type: String,
      required: true,
      unique: true,
    },
    type: {
      type: String,
      required: true, // e.g., Deluxe, Standard, Suite
    },
    capacity: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    amenities: {
      type: [String],
      default: [],
    },
    isBooked: {
      type: Boolean,
      default: false,
    },
    image: {
      type: String, // Cloudinary URL
      required: false,
    }
  },
  { timestamps: true }
);

export const Room = mongoose.model("Room", roomSchema);
