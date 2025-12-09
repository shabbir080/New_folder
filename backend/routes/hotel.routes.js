import express from "express";
import {
  createHotel,
  getAllHotels,
  getHotelById,
  updateHotel,
  deleteHotel
} from "../controllers/hotel.Controller.js";

const router = express.Router();

router.post("/create", createHotel);
router.get("/all", getAllHotels);
router.get("/:id", getHotelById);
router.put("/update/:id", updateHotel);
router.delete("/delete/:id", deleteHotel);

export default router;
