import {Hotel} from "../models/Hotel.model.js";
import cloudinary from "../lib/cloudinary.config.js";

export const getAllHotels = async (req, res) =>{
    try {
        const hotels = await Hotel.find({}).sort({createdAt: -1});
        res.json({success: true,
            count: hotels.length,
             hotels});
    } catch (error) {
        console.log("Error in the getHotel controller", error.message);
        res.status(500).json({error: "Server Error"});
    }
}

export const getHotelById = async (req, res) => {
    try {
        const hotel = await Hotel.findById(req.params.id);
        if(!hotel){
            return res.status(404).json({error: "Hotel not found"});
        }
        res.json({success: true, hotel});
        
    } catch (error) {
        console.log("Error in the get Hotel by Id controller", error.message);
        res.status(500).json({error: "Server Error"});
    }
}

export const createHotel = async (req, res) => {
  try {
    const { name, location, pricePerNight, description, images, amenities } =
      req.body;

    if (!name || !location || !pricePerNight || !description) {
      return res
        .status(400)
        .json({ error: "Please fill all required fields." });
    }

    let uploadedImages = [];

    // Upload all base64 images to cloudinary
    if (images && images.length > 0) {
      for (const img of images) {
        const result = await cloudinary.uploader.upload(img, {
          folder: "hotels",
        });
        uploadedImages.push(result.secure_url);
      }
    }

    const hotel = await Hotel.create({
      name,
      location,
      pricePerNight,
      description,
      amenities: amenities || [],
      images: uploadedImages,
    });

    res.json({
      success: true,
      hotel,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateHotel = async (req, res) => {
    const { name, location, pricePerNight, description, images, amenities } = req.body;
    
    try {
        const hotel = await Hotel.findById(req.params.id);
        if(!hotel){
            return res.status(404).json({error: "Hotel not found"});
        }
        const imagesUrls = hotel.images;
        if(images && images.length > 0){
           const uplloadedImages = await cloudinary.uploader.upload(images, {
                folder: "hotels",
           });
           imagesUrls.push(uplloadedImages.secure_url);
        }

        hotel.name = name || hotel.name;
        hotel.location = location || hotel.location;
        hotel.pricePerNight = pricePerNight || hotel.pricePerNight;
        hotel.description = description || hotel.description;
        hotel.amenities = amenities || hotel.amenities;
        hotel.images = imagesUrls;

        await hotel.save();

        res.json({success: true,
      message: "Hotel updated successfully",
      hotel,});  
        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export const deleteHotel = async (req, res) => {
    try {
        const hotel = await Hotel.findById(req.params.id);
        if(!hotel){
            return res.status(404).json({error: "Hotel not found"});
        }
        if(hotel.images && hotel.images.length > 0){
            for(const imgUrl of hotel.images){
                const publicId = imgUrl.split("/").pop().split(".")[0];
                await cloudinary.uploader.destroy(`hotels/${publicId}`);
            }
        }
        await hotel.remove();
        res.json({success: true, message: "Hotel deleted successfully"});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


