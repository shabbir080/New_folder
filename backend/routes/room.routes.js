import express from "express";
import {
  createRoom,
  checkAvailability,
  updateRoom,
  deleteRoom
} from "../controllers/room.controller.js";

const router = express.Router();

router.post("/create", createRoom);
router.get("/available/:hotelId", checkAvailability);
router.put("/update/:roomId", updateRoom);
router.delete("/delete/:roomId", deleteRoom);

export default router;

