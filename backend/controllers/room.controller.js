import {Room} from '../models/Room.model.js';
import { Hotel } from '../models/Hotel.model.js';

export const createRoom = async (req, res) => {
    const { hotelId, roomNumber, type, pricePerNight, amenities,image } = req.body;
   try {
    const hotel = await Hotel.findById(hotelId);
    if(!hotel){
        return res.status(404).json({error: "Hotel not found"});
    }
    const uploadedImages = null;
    if(image){
        const uplloadedImages = await cloudinary.uploader.upload(image, {
             folder: "rooms",
        });
        uploadedImages = uplloadedImages.secure_url;
    }

    const room = await Room.create({
        hotel: hotelId,
        roomNumber,
        type,
        price: pricePerNight,
        amenities: amenities || [],
        image: uploadedImages,
    }); 
    res.status(201).json({
      success: true,
      room,
    });

   } catch (error) {
    res.status(500).json({ error: error.message });
   }
}

export const checkAvailability = async (req, res) => {
  try {
    const { hotelId } = req.params;

    const availableRooms = await Room.find({
      hotel: hotelId,
      isBooked: false,
    });

    res.json({
      success: true,
      count: availableRooms.length,
      rooms: availableRooms,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateRoom = async (req, res) => {
    const { roomNumber, type, pricePerNight, amenities, image } = req.body;
    const {id:roomId} = req.params;
    try {
         const room = await Room.findById(roomId);
        imageUrl = room.image;
        if(image){
            const uplloadedImages = await cloudinary.uploader.upload(image, {
                 folder: "rooms",
            });
            imageUrl = uplloadedImages.secure_url;
        }
        room.roomNumber = roomNumber || room.roomNumber;
        room.type = type || room.type;
        room.price = pricePerNight || room.price;
        room.amenities = amenities || room.amenities;
        room.image = imageUrl;
        await room.save();

        res.json({success: true,
        message: "Room updated successfully",
        room,});
       
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export const deleteRoom = async (req, res) => {
    const {id:roomId} = req.params;
    try {
        const room = await Room.findById(roomId);
        if(!room){
            return res.status(404).json({error: "Room not found"});
        }
        if(room.image){
            const imagePublicId = room.image.split("/").pop().split(".")[0];
            await cloudinary.uploader.destroy(`rooms/${imagePublicId}`);
        }
        await room.remove();
        res.json({success: true, message: "Room deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}