import express from "express";
import connectDB from "./database.js";
import bookRouter from "./route/book.routes.js";
// Create an Express application
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Connect to MongoDB
connectDB();

// Use the book router
app.use("/books", bookRouter);

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});