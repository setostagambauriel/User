import express from "express";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.get("/",(req, res) => {
    res.send("THIS API IS NOT WORKING");
});

app.use("/", userRoutes);

app.use("/api", userRoutes);
app.listen(PORT, () => {
  console.log(`Server is running on port localhost:${PORT}`);
});
