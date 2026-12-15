
import express from 'express';
import dotenv from 'dotenv';
import cookieParser from "cookie-parser";
import cors from 'cors';
import connectDB from './config/db.js';
import userRoutes from "./routes/userRoute.js";
import messageRoutes from "./routes/messageRoute.js";

dotenv.config();
const app = express();

connectDB();

const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());

app.use("/user", userRoutes);
app.use('/message', messageRoutes);

app.get('/', (req, res) => {
  res.send('ChatApp backend is running');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}...`);
});