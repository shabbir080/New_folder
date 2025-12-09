import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser"
import helmet from "helmet"
import {connectDB} from "./config/db.js"

import authRoutes from "./routes/auth.routes.js"
import hotelRoutes from "./routes/hotel.routes.js"
import roomRoutes  from "./routes/room.routes.js"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// connect to mongo
connectDB();

// middlewares
app.use(helmet());
app.use(cookieParser());
app.use(cors({
  origin: ["http://localhost:5173"],  
  credentials: true,                  
}));
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/hotels", hotelRoutes);

// default route
app.get("/", (req, res) => res.send("API running..."));

// start server
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
